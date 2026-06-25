"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _default = {
  fetch: function fetch(request, env) {
    var url, path, parseBody, body, title, price, cloudinary_id, result, productId, product;
    return regeneratorRuntime.async(function fetch$(_context2) {
      while (1) {
        switch (_context2.prev = _context2.next) {
          case 0:
            url = new URL(request.url);
            path = url.pathname; // Helper to parse JSON bodies

            parseBody = function parseBody(req) {
              return regeneratorRuntime.async(function parseBody$(_context) {
                while (1) {
                  switch (_context.prev = _context.next) {
                    case 0:
                      _context.prev = 0;
                      _context.next = 3;
                      return regeneratorRuntime.awrap(req.json());

                    case 3:
                      return _context.abrupt("return", _context.sent);

                    case 6:
                      _context.prev = 6;
                      _context.t0 = _context["catch"](0);
                      return _context.abrupt("return", null);

                    case 9:
                    case "end":
                      return _context.stop();
                  }
                }
              }, null, null, [[0, 6]]);
            }; // PRODUCTS ENDPOINTS


            if (!path.startsWith('/products')) {
              _context2.next = 19;
              break;
            }

            if (!(request.method === 'POST')) {
              _context2.next = 13;
              break;
            }

            _context2.next = 7;
            return regeneratorRuntime.awrap(parseBody(request));

          case 7:
            body = _context2.sent;
            title = body.title, price = body.price, cloudinary_id = body.cloudinary_id;
            _context2.next = 11;
            return regeneratorRuntime.awrap(env.PRODUCTS_DB.prepare("INSERT INTO products (id, title, price, cloudinary_id)\n             VALUES (?, ?, ?, ?)").bind(crypto.randomUUID(), title, price, cloudinary_id).run());

          case 11:
            result = _context2.sent;
            return _context2.abrupt("return", Response.json(result));

          case 13:
            if (!(path.includes('/products/') && request.method === 'GET')) {
              _context2.next = 19;
              break;
            }

            // Get single product
            productId = path.split('/').pop();
            _context2.next = 17;
            return regeneratorRuntime.awrap(env.PRODUCTS_DB.prepare("SELECT * FROM products WHERE id = ?").bind(productId).first());

          case 17:
            product = _context2.sent;
            return _context2.abrupt("return", Response.json(product));

          case 19:
            return _context2.abrupt("return", new Response('Not Found', {
              status: 404
            }));

          case 20:
          case "end":
            return _context2.stop();
        }
      }
    });
  }
};
exports["default"] = _default;