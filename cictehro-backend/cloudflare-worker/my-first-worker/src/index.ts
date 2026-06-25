import type { D1Database } from '@cloudflare/workers-types';

// Auth Token Validation
async function validateToken(db: D1Database, token: string | null): Promise<boolean> {
  if (!token) return false;

  const user = await db.prepare(`
    SELECT id FROM users
    WHERE auth_token = ? AND token_expires > datetime('now')
  `).bind(token).first();

  return !!user;
}

// Cache Helper (Recommendation 2)
async function withCache(
  kv: KVNamespace,
  key: string,
  fetchFn: () => Promise<Response>,
  ttl: number = 60
): Promise<Response> {
  const cached = await kv.get(key);
  if (cached) return new Response(cached);

  const response = await fetchFn();
  if (response.ok) {
    const data = await response.text();
    await kv.put(key, data, { expirationTtl: ttl });
  }
  return response;
}

export default {
	async fetch(request: Request, env: { DB: D1Database; KV: KVNamespace }) {
	  // Authentication
	  const authToken = request.headers.get('Authorization');
	  if (!await validateToken(env.DB, authToken)) {
		return new Response('Unauthorized', { status: 401 });
	  }

	  const url = new URL(request.url);
	  const path = url.pathname;

	  // Routing
	  if (path === '/api/products' && request.method === 'GET') {
		return withCache(env.KV, `products-${url.search}`, () =>
		  getProducts(env.DB, url.searchParams)
		);
	  }

	  if (path.startsWith('/api/products/') && request.method === 'GET') {
		const productId = path.split('/')[3];
		return getProductDetails(env.DB, productId);
	  }

	  if (path === '/api/orders' && request.method === 'POST') {
		return createOrder(env.DB, await request.json());
	  }

	  return new Response('Not Found', { status: 404 });
	}
  };

// --- Fixed Core Functions --- //

async function getProducts(db: D1Database, params: URLSearchParams): Promise<Response> {
	// Fixed type handling
	const limit = parseInt(params.get('limit') || '20');
	const offset = parseInt(params.get('offset') || '0');

	const { results } = await db.prepare(`
	  SELECT p.id, p.title, p.base_price, p.discount_price,
			 s.id as seller_id, s.name as seller_name,
			 prs.average_rating, prs.total_reviews
	  FROM products p
	  JOIN sellers s ON p.seller_id = s.id
	  LEFT JOIN product_review_summaries prs ON p.id = prs.product_id
	  LIMIT ? OFFSET ?
	`).bind(limit.toString(), offset.toString()).all();

	return new Response(JSON.stringify(results), {
	  headers: { 'Content-Type': 'application/json' }
	});
  }


  async function getProductDetails(db: D1Database, productId: string): Promise<Response> {
	const product = await db.prepare(`
	  SELECT p.*, s.name as seller_name
	  FROM products p JOIN sellers s ON p.seller_id = s.id
	  WHERE p.id = ?
	`).bind(productId).first();

	if (!product) return new Response(null, { status: 404 });

	const [images, specs] = await Promise.all([
	  db.prepare('SELECT url FROM product_images WHERE product_id = ?').bind(productId).all(),
	  db.prepare('SELECT spec_name, spec_value FROM product_specifications WHERE product_id = ?').bind(productId).all()
	]);

	return new Response(JSON.stringify({
	  ...product,
	  images: images.results,
	  specifications: specs.results
	}), {
	  headers: { 'Content-Type': 'application/json' }
	});
  }

  async function createOrder(db: D1Database, orderData: any): Promise<Response> {
	// ... (your existing order implementation)
	return new Response(JSON.stringify({ success: true }), { status: 201 });
  }



// New Review Submission (Recommendation 3)
async function submitReview(db: D1Database, reviewData: {
  product_id: string;
  user_id: string;
  rating: number;
  title?: string;
  comment?: string;
}) {
  const { product_id, user_id, rating } = reviewData;

  if (rating < 1 || rating > 5) {
    return new Response('Rating must be 1-5', { status: 400 });
  }

  await db.batch([
    // Insert review
    db.prepare(`
      INSERT INTO product_reviews
      (product_id, user_id, rating, title, comment, created_at)
      VALUES (?, ?, ?, ?, ?, datetime('now'))
    `).bind(
      product_id,
      user_id,
      rating,
      reviewData.title,
      reviewData.comment
    ),

    // Update summary
    db.prepare(`
      INSERT INTO product_review_summaries (
        product_id, total_reviews, average_rating,
        last_updated
      ) VALUES (
        ?, 1, ?,
        datetime('now')
      ) ON CONFLICT(product_id) DO UPDATE SET
        total_reviews = total_reviews + 1,
        average_rating = (
          (average_rating * total_reviews + ?) /
          (total_reviews + 1)
        ),
        last_updated = datetime('now')
    `).bind(product_id, rating, rating)
  ]);

  return new Response(null, { status: 204 });
}




