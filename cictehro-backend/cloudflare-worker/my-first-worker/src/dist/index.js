"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
// Auth Token Validation
function validateToken(db, token) {
    return __awaiter(this, void 0, Promise, function () {
        var user;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!token)
                        return [2 /*return*/, false];
                    return [4 /*yield*/, db.prepare("\n    SELECT id FROM users\n    WHERE auth_token = ? AND token_expires > datetime('now')\n  ").bind(token).first()];
                case 1:
                    user = _a.sent();
                    return [2 /*return*/, !!user];
            }
        });
    });
}
// Cache Helper (Recommendation 2)
function withCache(kv, key, fetchFn, ttl) {
    if (ttl === void 0) { ttl = 60; }
    return __awaiter(this, void 0, Promise, function () {
        var cached, response, data;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, kv.get(key)];
                case 1:
                    cached = _a.sent();
                    if (cached)
                        return [2 /*return*/, new Response(cached)];
                    return [4 /*yield*/, fetchFn()];
                case 2:
                    response = _a.sent();
                    if (!response.ok) return [3 /*break*/, 5];
                    return [4 /*yield*/, response.text()];
                case 3:
                    data = _a.sent();
                    return [4 /*yield*/, kv.put(key, data, { expirationTtl: ttl })];
                case 4:
                    _a.sent();
                    _a.label = 5;
                case 5: return [2 /*return*/, response];
            }
        });
    });
}
exports["default"] = {
    fetch: function (request, env) {
        return __awaiter(this, void 0, void 0, function () {
            var authToken, url, path, productId, _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        authToken = request.headers.get('Authorization');
                        return [4 /*yield*/, validateToken(env.DB, authToken)];
                    case 1:
                        if (!(_c.sent())) {
                            return [2 /*return*/, new Response('Unauthorized', { status: 401 })];
                        }
                        url = new URL(request.url);
                        path = url.pathname;
                        // Routing
                        if (path === '/api/products' && request.method === 'GET') {
                            return [2 /*return*/, withCache(env.KV, "products-" + url.search, function () {
                                    return getProducts(env.DB, url.searchParams);
                                })];
                        }
                        if (path.startsWith('/api/products/') && request.method === 'GET') {
                            productId = path.split('/')[3];
                            return [2 /*return*/, getProductDetails(env.DB, productId)];
                        }
                        if (!(path === '/api/orders' && request.method === 'POST')) return [3 /*break*/, 3];
                        _a = createOrder;
                        _b = [env.DB];
                        return [4 /*yield*/, request.json()];
                    case 2: return [2 /*return*/, _a.apply(void 0, _b.concat([_c.sent()]))];
                    case 3: return [2 /*return*/, new Response('Not Found', { status: 404 })];
                }
            });
        });
    }
};
// --- Fixed Core Functions --- //
function getProducts(db, params) {
    return __awaiter(this, void 0, Promise, function () {
        var limit, offset, results;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    limit = parseInt(params.get('limit') || '20');
                    offset = parseInt(params.get('offset') || '0');
                    return [4 /*yield*/, db.prepare("\n\t  SELECT p.id, p.title, p.base_price, p.discount_price,\n\t\t\t s.id as seller_id, s.name as seller_name,\n\t\t\t prs.average_rating, prs.total_reviews\n\t  FROM products p\n\t  JOIN sellers s ON p.seller_id = s.id\n\t  LEFT JOIN product_review_summaries prs ON p.id = prs.product_id\n\t  LIMIT ? OFFSET ?\n\t").bind(limit.toString(), offset.toString()).all()];
                case 1:
                    results = (_a.sent()).results;
                    return [2 /*return*/, new Response(JSON.stringify(results), {
                            headers: { 'Content-Type': 'application/json' }
                        })];
            }
        });
    });
}
function getProductDetails(db, productId) {
    return __awaiter(this, void 0, Promise, function () {
        var product, _a, images, specs;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, db.prepare("\n\t  SELECT p.*, s.name as seller_name\n\t  FROM products p JOIN sellers s ON p.seller_id = s.id\n\t  WHERE p.id = ?\n\t").bind(productId).first()];
                case 1:
                    product = _b.sent();
                    if (!product)
                        return [2 /*return*/, new Response(null, { status: 404 })];
                    return [4 /*yield*/, Promise.all([
                            db.prepare('SELECT url FROM product_images WHERE product_id = ?').bind(productId).all(),
                            db.prepare('SELECT spec_name, spec_value FROM product_specifications WHERE product_id = ?').bind(productId).all()
                        ])];
                case 2:
                    _a = _b.sent(), images = _a[0], specs = _a[1];
                    return [2 /*return*/, new Response(JSON.stringify(__assign(__assign({}, product), { images: images.results, specifications: specs.results })), {
                            headers: { 'Content-Type': 'application/json' }
                        })];
            }
        });
    });
}
function createOrder(db, orderData) {
    return __awaiter(this, void 0, Promise, function () {
        return __generator(this, function (_a) {
            // ... (your existing order implementation)
            return [2 /*return*/, new Response(JSON.stringify({ success: true }), { status: 201 })];
        });
    });
}
// New Review Submission (Recommendation 3)
function submitReview(db, reviewData) {
    return __awaiter(this, void 0, void 0, function () {
        var product_id, user_id, rating;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    product_id = reviewData.product_id, user_id = reviewData.user_id, rating = reviewData.rating;
                    if (rating < 1 || rating > 5) {
                        return [2 /*return*/, new Response('Rating must be 1-5', { status: 400 })];
                    }
                    return [4 /*yield*/, db.batch([
                            // Insert review
                            db.prepare("\n      INSERT INTO product_reviews\n      (product_id, user_id, rating, title, comment, created_at)\n      VALUES (?, ?, ?, ?, ?, datetime('now'))\n    ").bind(product_id, user_id, rating, reviewData.title, reviewData.comment),
                            // Update summary
                            db.prepare("\n      INSERT INTO product_review_summaries (\n        product_id, total_reviews, average_rating,\n        last_updated\n      ) VALUES (\n        ?, 1, ?,\n        datetime('now')\n      ) ON CONFLICT(product_id) DO UPDATE SET\n        total_reviews = total_reviews + 1,\n        average_rating = (\n          (average_rating * total_reviews + ?) /\n          (total_reviews + 1)\n        ),\n        last_updated = datetime('now')\n    ").bind(product_id, rating, rating)
                        ])];
                case 1:
                    _a.sent();
                    return [2 /*return*/, new Response(null, { status: 204 })];
            }
        });
    });
}
