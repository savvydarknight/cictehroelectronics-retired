const RETRY_INTERVAL = 100;
const MAX_RETRIES = 100;

document.addEventListener('DOMContentLoaded', () => {

    const initializeSideMenuToggleEvents = (retries = MAX_RETRIES, delay = RETRY_INTERVAL) => {
        const categoriesMenu = document.getElementById('side__menu');
        const menuBurger = document.getElementById('menu-burger');
        const sideMenuClose = document.getElementById('side__menu__close');

        if (!categoriesMenu || !menuBurger || !sideMenuClose) {
            if (retries > 0) {
                setTimeout(() => initializeSideMenuToggleEvents(retries - 1, delay), delay);
            } else {
                console.error('Failed to initialize side menu toggle events after retries.');
            }
            return;
        }

        // Ensure transitions are defined via CSS classes
        if (!categoriesMenu.classList.contains('transition')) {
            categoriesMenu.classList.add('transition');
        }

        // Create and optimize overlay
        let overlay = document.querySelector('.menu-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'menu-overlay';
            document.body.appendChild(overlay);
        }

        const closeMenu = () => {
            requestAnimationFrame(() => {
                categoriesMenu.classList.remove('side__mini__menu');
                setTimeout(() => {
                    overlay.classList.remove('menu-overlay-active');
                }, 150);
                categoriesMenu.setAttribute('aria-hidden', 'true');
                document.body.classList.remove('no-scroll');
            });
        };

        const toggleMenu = () => {
            requestAnimationFrame(() => {
                const isMenuOpen = categoriesMenu.classList.contains('side__mini__menu');
                if (isMenuOpen) {
                    closeMenu();
                } else {
                    categoriesMenu.classList.add('side__mini__menu');
                    categoriesMenu.setAttribute('aria-hidden', 'false');
                    overlay.classList.add('menu-overlay-active');
                    document.body.classList.add('no-scroll');
                }
            });
        };

        if (!menuBurger.dataset.initialized) {
            menuBurger.dataset.initialized = true;
            menuBurger.addEventListener('click', toggleMenu);
        }

        if (!sideMenuClose.dataset.initialized) {
            sideMenuClose.dataset.initialized = true;
            sideMenuClose.addEventListener('click', closeMenu);
        }

        if (!overlay.dataset.initialized) {
            overlay.dataset.initialized = true;
            overlay.addEventListener('click', closeMenu);
        }

        if (!document.body.dataset.keydownInitialized) {
            document.body.dataset.keydownInitialized = true;
            document.addEventListener('keydown', (event) => {
                if (event.key === 'Escape' && categoriesMenu.classList.contains('side__mini__menu')) {
                    closeMenu();
                }
            });
        }
    };


    const initializeMenu = (retries = MAX_RETRIES, delay = RETRY_INTERVAL) => {
        const menuItems = document.querySelectorAll('.side__menu__details > div');
        const menuTitle = document.querySelector('.menu-title-text');
        const backBtn = document.querySelector('.menu-back-btn');

        if (menuItems.length === 0) {
            if (retries > 0) {
                setTimeout(() => initializeMenu(retries - 1, delay), delay);
            } else {
                console.error('Failed to initialize menu after retries.');
            }
            return;
        }

        let activeArticle = null;

        // Pre-cache articles and ensure they are off-screen initially
        const articles = Array.from(menuItems).map(item => {
            const article = item.querySelector('article');
            article.style.willChange = 'transform';
            return { item, article };
        });

        articles.forEach(({ item, article }) => {
            if (!item.dataset.initialized) {
                item.dataset.initialized = true;

                item.addEventListener('click', () => {
                    if (activeArticle) {
                        activeArticle.classList.remove('active');
                        activeArticle.classList.add('hidden');
                    }

                    requestAnimationFrame(() => {
                        article.classList.add('active');
                        article.classList.remove('hidden');
                    });

                    menuTitle.textContent = item.getAttribute('data-title');
                    backBtn.style.opacity = '1';

                    activeArticle = article;
                });
            }
        });

        backBtn.addEventListener('click', () => {
            if (activeArticle) {
                const parentArticle = activeArticle.closest('article');

                requestAnimationFrame(() => {
                    activeArticle.classList.remove('active');
                    activeArticle.classList.add('hidden');
                });

                if (parentArticle && parentArticle !== activeArticle) {
                    requestAnimationFrame(() => {
                        parentArticle.classList.add('active');
                        parentArticle.classList.remove('hidden');
                    });
                    menuTitle.textContent = parentArticle.closest('div')?.getAttribute('data-title') || 'Menu';
                } else {
                    menuTitle.textContent = 'Menu';
                    backBtn.style.opacity = '0';
                }
                activeArticle = parentArticle || null;
            }
        });
    };


    const initializeMenuInner = (retries = MAX_RETRIES, delay = RETRY_INTERVAL) => {
        let activeAside = null; // Track the currently active aside

        const spans = document.querySelectorAll('.article-for-inner ol span');

        if (spans.length === 0) {
            if (retries > 0) {
                setTimeout(() => initializeMenuInner(retries - 1, delay), delay);
            } else {
                console.error('Failed to initialize menu inner after retries.');
            }
            return;
        }

        spans.forEach((span) => {
            if (!span.dataset.initialized) {
                span.dataset.initialized = true;

                span.addEventListener('click', (event) => {
                    event.stopPropagation();

                    const aside = span.nextElementSibling; // Get the sibling aside

                    if (aside && aside.tagName.toLowerCase() === 'aside') {
                        if (activeAside && activeAside !== aside) {
                            // Collapse the currently active aside
                            activeAside.style.maxHeight = '0';
                            activeAside.previousElementSibling.classList.remove('active');
                            activeAside.classList.remove('expanded');
                        }

                        // Toggle the clicked span and aside
                        span.classList.toggle('active');
                        if (span.classList.contains('active')) {
                            // Expand: Dynamically set max-height
                            aside.style.maxHeight = `${aside.scrollHeight}px`;
                            aside.classList.add('expanded');
                            activeAside = aside; // Update active aside
                        } else {
                            // Collapse: Reset max-height
                            aside.style.maxHeight = '0';
                            aside.classList.remove('expanded');
                            activeAside = null;
                        }
                    }
                });
            }
        });
    };


    const setTitlesWithRetries = (retries = MAX_RETRIES, delay = RETRY_INTERVAL) => {
        const setTitles = () => {
            const listItems = document.querySelectorAll("aside.Idris li");

            if (listItems.length === 0) {
                /* console.warn("No <li> elements found inside aside.Idris. Retrying..."); */
                return false;
            }

            listItems.forEach(li => {
                li.title = li.textContent.trim();
            });

            console.log(`Titles set successfully for ${listItems.length} <li> elements.`);
            return true;
        };

        const attemptSettingTitles = (attempt) => {
            if (setTitles() || attempt >= retries) {
                if (attempt >= retries) {
                    console.error(`Failed to set titles after ${retries} attempts.`);
                }
                return;
            }
            setTimeout(() => attemptSettingTitles(attempt + 1), delay);
        };

        attemptSettingTitles(0);
    };

    const setTitleAttributesWithRetries = (retries = MAX_RETRIES, delay = RETRY_INTERVAL) => {
        const setTitles = () => {
            let success = true;

            document.querySelectorAll('.side__menu__details span').forEach(span => {
                const link = span.querySelector('a');
                if (link && link.textContent.trim()) {
                    span.title = link.textContent.trim();
                } else {
                    success = false;
                }
            });

            document.querySelectorAll('.side__menu__details ol').forEach(ol => {
                const link = ol.querySelector('a');
                if (link && link.textContent.trim()) {
                    ol.title = link.textContent.trim();
                } else {
                    success = false;
                }
            });

            if (success) {
                console.log("All titles set successfully.");
                return true;
            } else {
                console.warn("Some titles could not be set. Retrying...");
                return false;
            }
        };

        const attemptSettingTitles = (attempt) => {
            if (setTitles() || attempt >= retries) return;
            setTimeout(() => attemptSettingTitles(attempt + 1), delay);
        };

        attemptSettingTitles(0);
    };



    initializeSideMenuToggleEvents();
    initializeMenu();
    initializeMenuInner();
    setTitleAttributesWithRetries();

    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.addedNodes.length > 0) {
                initializeMenu();
                initializeMenuInner();
                setTitlesWithRetries();
            }
        });
    });

    observer.observe(document.body, { childList: true, subtree: true });
});
