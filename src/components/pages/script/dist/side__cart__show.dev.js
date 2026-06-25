"use strict";

function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance"); }

function _iterableToArrayLimit(arr, i) { if (!(Symbol.iterator in Object(arr) || Object.prototype.toString.call(arr) === "[object Arguments]")) { return; } var _arr = []; var _n = true; var _d = false; var _e = undefined; try { for (var _i = arr[Symbol.iterator](), _s; !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

/* document.addEventListener("DOMContentLoaded", () => {
    // Utility function to retry finding an element
    const retryFind = (selector, retries = 500, delay = 100) => {
        return new Promise((resolve, reject) => {
            const attempt = (n) => {
                const element = document.querySelector(selector);
                if (element) {
                    resolve(element);
                } else if (n > 1) {
                    setTimeout(() => attempt(n - 1), delay);
                } else {
                    reject(new Error(`Element not found: ${selector}`));
                }
            };
            attempt(retries);
        });
    };

    function initializeSideCartToggleEvents() {
        // Use retryFind for all elements
        Promise.all([
            retryFind('#cart__svg'),
            retryFind('#side__cart'),
            retryFind('#side__cart__close'),
            retryFind('.menu-overlay')
        ])
            .then(([cartSvg, sideCart, cartClose, bodyOverlay]) => {

                const enableOverlay = () => {
                    scrollPosition = window.scrollY; // Save the current scroll position

                    requestAnimationFrame(() => {
                        bodyOverlay.classList.add('menu-overlay-active');
                        document.body.classList.add('menuOverlayActive');
                    });
                };

                const disableOverlay = () => {
                    setTimeout(() => {
                        requestAnimationFrame(() => {
                            bodyOverlay.classList.remove('menu-overlay-active');
                            document.body.classList.remove('menuOverlayActive');
                        });
                    }, 75);
                };

                cartSvg.addEventListener('click', () => {
                    if (!sideCart.classList.contains('side__cart__show')) {
                        sideCart.classList.add('side__cart__show');
                        enableOverlay();
                    }
                });

                cartClose.addEventListener('click', () => {
                    sideCart.classList.remove('side__cart__show');
                    disableOverlay();
                });

                document.addEventListener('keydown', (event) => {
                    if (event.key === 'Escape' && sideCart.classList.contains('side__cart__show')) {
                        sideCart.classList.remove('side__cart__show');
                        disableOverlay();
                    }
                });

                bodyOverlay.addEventListener('click', (e) => {
                    if (!sideCart.contains(e.target)) {
                        sideCart.classList.remove('side__cart__show');
                        disableOverlay();
                    }
                });

                console.log("SideCart toggle events initialized successfully");
            })
            .catch((error) => {
                console.error("Failed to initialize SideCart toggle events:", error);
            });
    }

    initializeSideCartToggleEvents();
});
 */
document.addEventListener("DOMContentLoaded", function () {
  // Utility function to retry finding an element
  var retryFind = function retryFind(selector) {
    var retries = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 500;
    var delay = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 100;
    return new Promise(function (resolve, reject) {
      var attempt = function attempt(n) {
        var element = document.querySelector(selector);

        if (element) {
          resolve(element);
        } else if (n > 1) {
          setTimeout(function () {
            return attempt(n - 1);
          }, delay);
        } else {
          reject(new Error("Element not found: ".concat(selector)));
        }
      };

      attempt(retries);
    });
  };

  function initializeSideCartToggleEvents() {
    Promise.all([retryFind('#cart__svg'), retryFind('#side__cart'), retryFind('#side__cart__close'), retryFind('.menu-overlay')]).then(function (_ref) {
      var _ref2 = _slicedToArray(_ref, 4),
          cartSvg = _ref2[0],
          sideCart = _ref2[1],
          cartClose = _ref2[2],
          bodyOverlay = _ref2[3];

      var scrollPosition = 0;

      var lockBody = function lockBody() {
        scrollPosition = window.scrollY; // Save the current scroll position

        var scrollBarWidth = window.innerWidth - document.documentElement.clientWidth; // Add styles to lock the body

        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.top = "-".concat(scrollPosition, "px");
        document.body.style.left = '0';
        document.body.style.width = '100%';
        document.body.style.paddingRight = "".concat(scrollBarWidth, "px"); // Account for scrollbar width
      };

      var unlockBody = function unlockBody() {
        // Remove styles without triggering reflows
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.width = '';
        document.body.style.paddingRight = ''; // Restore the saved scroll position

        window.scrollTo({
          top: scrollPosition,
          behavior: 'instant' // Use 'instant' to avoid reflows

        });
      };

      var enableOverlay = function enableOverlay() {
        lockBody();
        requestAnimationFrame(function () {
          bodyOverlay.classList.add('menu-overlay-active');
          document.body.classList.add('menuOverlayActive');
        });
      };

      var disableOverlay = function disableOverlay() {
        setTimeout(function () {
          unlockBody();
          requestAnimationFrame(function () {
            bodyOverlay.classList.remove('menu-overlay-active');
            document.body.classList.remove('menuOverlayActive');
          });
        }, 75);
      };

      cartSvg.addEventListener('click', function () {
        if (!sideCart.classList.contains('side__cart__show')) {
          sideCart.classList.add('side__cart__show');
          enableOverlay();
        }
      });
      cartClose.addEventListener('click', function () {
        sideCart.classList.remove('side__cart__show');
        disableOverlay();
      });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && sideCart.classList.contains('side__cart__show')) {
          sideCart.classList.remove('side__cart__show');
          disableOverlay();
        }
      });
      bodyOverlay.addEventListener('click', function (e) {
        if (!sideCart.contains(e.target)) {
          sideCart.classList.remove('side__cart__show');
          disableOverlay();
        }
      });
      console.log("SideCart toggle events initialized successfully");
    })["catch"](function (error) {
      console.error("Failed to initialize SideCart toggle events:", error);
    });
  }

  initializeSideCartToggleEvents();
});