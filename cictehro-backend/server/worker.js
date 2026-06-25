export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        const path = url.pathname;

        
        // Helper to parse JSON bodies
        const parseBody = async (req) => {
            try {
                return await req.json();
            } catch {
                return null;
            }
        };

        // PRODUCTS ENDPOINTS
        if (path.startsWith('/products')) {
            if (request.method === 'POST') {
                // Create product
                const body = await parseBody(request);
                const { title, price, cloudinary_id } = body;

                const result = await env.PRODUCTS_DB.prepare(
                    `INSERT INTO products (id, title, price, cloudinary_id)
             VALUES (?, ?, ?, ?)`
                ).bind(
                    crypto.randomUUID(),
                    title,
                    price,
                    cloudinary_id
                ).run();

                return Response.json(result);
            }

            if (path.includes('/products/') && request.method === 'GET') {
                // Get single product
                const productId = path.split('/').pop();
                const product = await env.PRODUCTS_DB.prepare(
                    `SELECT * FROM products WHERE id = ?`
                ).bind(productId).first();

                return Response.json(product);
            }
        }

        // Add similar blocks for /users and /sellers

        return new Response('Not Found', { status: 404 });
    }
}