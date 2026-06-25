"use strict";

// Function to fetch and parse price from a product's page
function fetchPriceFromProductPage(url) {
  var response, html, parser, doc, scriptContent, pricesMatch, rawPrices, prices, defaultButtonMatch, defaultButton;
  return regeneratorRuntime.async(function fetchPriceFromProductPage$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 3;
          return regeneratorRuntime.awrap(fetch(url));

        case 3:
          response = _context.sent;

          if (response.ok) {
            _context.next = 6;
            break;
          }

          throw new Error("HTTP error! Status: ".concat(response.status));

        case 6:
          _context.next = 8;
          return regeneratorRuntime.awrap(response.text());

        case 8:
          html = _context.sent;
          parser = new DOMParser();
          doc = parser.parseFromString(html, 'text/html'); // Extract the JavaScript content containing prices

          scriptContent = Array.from(doc.querySelectorAll('script')).map(function (script) {
            return script.textContent;
          }).find(function (content) {
            return content && content.includes('const prices');
          });

          if (scriptContent) {
            _context.next = 14;
            break;
          }

          throw new Error('Prices object not found in script content.');

        case 14:
          // Extract prices object from the script
          pricesMatch = scriptContent.match(/const\s+prices\s*=\s*({[^}]+})/);

          if (pricesMatch) {
            _context.next = 17;
            break;
          }

          throw new Error('Prices data not found in the script.');

        case 17:
          // Normalize the prices object for JSON parsing
          rawPrices = pricesMatch[1].replace(/'/g, '"') // Replace single quotes with double quotes
          .replace(/(\w+):/g, '"$1":'); // Ensure all keys are double-quoted

          prices = JSON.parse(rawPrices); // Determine the default button and its price

          defaultButtonMatch = scriptContent.match(/find\(\s*button\s*=>\s*button\.textContent\s*===\s*["']([^"']+)["']/);

          if (defaultButtonMatch) {
            _context.next = 22;
            break;
          }

          throw new Error('Default button not found in the script.');

        case 22:
          defaultButton = defaultButtonMatch[1];
          return _context.abrupt("return", prices[defaultButton] || 0);

        case 26:
          _context.prev = 26;
          _context.t0 = _context["catch"](0);
          console.error("Error parsing product page at ".concat(url, ":"), _context.t0);
          throw _context.t0;

        case 30:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 26]]);
}