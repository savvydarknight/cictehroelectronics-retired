var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/index.ts
async function validateToken(db, token) {
  if (!token) return false;
  const user = await db.prepare(`
    SELECT id FROM users
    WHERE auth_token = ? AND token_expires > datetime('now')
  `).bind(token).first();
  return !!user;
}
__name(validateToken, "validateToken");
async function withCache(kv, key, fetchFn, ttl = 60) {
  const cached = await kv.get(key);
  if (cached) return new Response(cached);
  const response = await fetchFn();
  if (response.ok) {
    const data = await response.text();
    await kv.put(key, data, { expirationTtl: ttl });
  }
  return response;
}
__name(withCache, "withCache");
var src_default = {
  async fetch(request, env) {
    const authToken = request.headers.get("Authorization");
    if (!await validateToken(env.DB, authToken)) {
      return new Response("Unauthorized", { status: 401 });
    }
    const url = new URL(request.url);
    const path = url.pathname;
    if (path === "/api/products" && request.method === "GET") {
      return withCache(
        env.KV,
        `products-${url.search}`,
        () => getProducts(env.DB, url.searchParams)
      );
    }
    if (path.startsWith("/api/products/") && request.method === "GET") {
      const productId = path.split("/")[3];
      return getProductDetails(env.DB, productId);
    }
    if (path === "/api/orders" && request.method === "POST") {
      return createOrder(env.DB, await request.json());
    }
    return new Response("Not Found", { status: 404 });
  }
};
async function getProducts(db, params) {
  const limit = parseInt(params.get("limit") || "20");
  const offset = parseInt(params.get("offset") || "0");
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
    headers: { "Content-Type": "application/json" }
  });
}
__name(getProducts, "getProducts");
async function getProductDetails(db, productId) {
  const product = await db.prepare(`
	  SELECT p.*, s.name as seller_name
	  FROM products p JOIN sellers s ON p.seller_id = s.id
	  WHERE p.id = ?
	`).bind(productId).first();
  if (!product) return new Response(null, { status: 404 });
  const [images, specs] = await Promise.all([
    db.prepare("SELECT url FROM product_images WHERE product_id = ?").bind(productId).all(),
    db.prepare("SELECT spec_name, spec_value FROM product_specifications WHERE product_id = ?").bind(productId).all()
  ]);
  return new Response(JSON.stringify({
    ...product,
    images: images.results,
    specifications: specs.results
  }), {
    headers: { "Content-Type": "application/json" }
  });
}
__name(getProductDetails, "getProductDetails");
async function createOrder(db, orderData) {
  return new Response(JSON.stringify({ success: true }), { status: 201 });
}
__name(createOrder, "createOrder");

// ../../../../../../AppData/Roaming/npm/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// ../../../../../../AppData/Roaming/npm/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    return Response.json(error, {
      status: 500,
      headers: { "MF-Experimental-Error-Stack": "true" }
    });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-uwZ4KK/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = src_default;

// ../../../../../../AppData/Roaming/npm/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-uwZ4KK/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=index.js.map
