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

document.addEventListener("DOMContentLoaded", () => {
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
        Promise.all([
            retryFind('#cart__svg'),
            retryFind('#side__cart'),
            retryFind('#side__cart__close'),
            retryFind('.menu-overlay')
        ])
            .then(([cartSvg, sideCart, cartClose, bodyOverlay]) => {
                let scrollPosition = 0;

                const lockBody = () => {
                    scrollPosition = window.scrollY; // Save the current scroll position
                    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;

                    // Add styles to lock the body
                    document.body.style.overflow = 'hidden';
                    document.body.style.position = 'fixed';
                    document.body.style.top = `-${scrollPosition}px`;
                    document.body.style.left = '0';
                    document.body.style.width = '100%';
                    document.body.style.paddingRight = `${scrollBarWidth}px`; // Account for scrollbar width
                };

                const unlockBody = () => {
                    // Remove styles without triggering reflows
                    document.body.style.overflow = '';
                    document.body.style.position = '';
                    document.body.style.top = '';
                    document.body.style.left = '';
                    document.body.style.width = '';
                    document.body.style.paddingRight = '';

                    // Restore the saved scroll position
                    window.scrollTo({
                        top: scrollPosition,
                        behavior: 'instant', // Use 'instant' to avoid reflows
                    });
                };


                const enableOverlay = () => {
                    lockBody();
                    requestAnimationFrame(() => {
                        bodyOverlay.classList.add('menu-overlay-active');
                        document.body.classList.add('menuOverlayActive');
                    });
                };

                const disableOverlay = () => {
                    setTimeout(() => {
                        unlockBody();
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
