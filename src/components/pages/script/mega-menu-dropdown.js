/* document.addEventListener('DOMContentLoaded', () => {

    function attemptFetchElement(selector, maxRetries = 5, delay = 500) {
        return new Promise((resolve, reject) => {
            let attempts = 0;
            const interval = setInterval(() => {
                const element = document.querySelector(selector);
                if (element) {
                    clearInterval(interval);
                    resolve(element);
                } else if (attempts >= maxRetries) {
                    clearInterval(interval);
                    reject(`Element with selector "${selector}" not found after ${maxRetries} attempts`);
                }
                attempts++;
            }, delay);
        });
    }

    Promise.all([
        attemptFetchElement('.categories-items'),
        attemptFetchElement('header'),
        attemptFetchElement('.user_circle_svg')
    ])
        .then(([categoriesItems, header, userCircle]) => {

            const bodyOverlay = document.createElement('div');
            bodyOverlay.classList.add('body-overlay');
            document.body.appendChild(bodyOverlay);

            function setOverlayPosition() {
                const headerHeight = header.offsetHeight;
                bodyOverlay.style.top = `${headerHeight}px`;
                document.documentElement.style.setProperty('--header-height', `${headerHeight}px`);
            }

            setOverlayPosition();
            window.addEventListener('resize', setOverlayPosition)

            const enableOverlay = () => {
                setTimeout(() => {
                    bodyOverlay.classList.add('active');
                    document.body.classList.add('overlay-active');
                }, 5); // 0.05s delay
            };


            const disableOverlay = () => {
                bodyOverlay.classList.remove('active');
                document.body.classList.remove('overlay-active');
            };

            categoriesItems.addEventListener('mouseenter', enableOverlay);
            categoriesItems.addEventListener('mouseleave', disableOverlay);

            userCircle.addEventListener('mouseenter', enableOverlay);
            userCircle.addEventListener('mouseleave', disableOverlay);

            document.addEventListener('click', (event) => {
                const clickedOutside = !categoriesItems.contains(event.target) && !bodyOverlay.contains(event.target);
                if (clickedOutside) {
                    disableOverlay();
                }
            });

            // Optional: Close overlay when resizing window to avoid misalignment
            window.addEventListener('resize', disableOverlay);

        })
        .catch((error) => {
            console.error("Failed to find elements:", error);
        });
});
 */

function unifiedOverlayManagement(retries = 500) {
    // Reference to body element
    const body = document.body;

    // Elements for dropdown, overlay, and categories menu
    const userToggle = document.querySelector('.user_circle_svg');
    const userShowDropDown = document.getElementById('user-circle-drop-down');
    const categoriesItems = document.querySelector('.categories-items');
    const userCircle = document.querySelector('.user_circle_svg');
    const header = document.querySelector('header');

    // Ensure overlay exists or create it dynamically
    const bodyOverlay = document.querySelector('.body-overlay') || (() => {
        const overlay = document.createElement('div');
        overlay.classList.add('body-overlay');
        body.appendChild(overlay);
        return overlay;
    })();

    // Retry logic if elements are missing
    if (!userToggle || !userShowDropDown || !categoriesItems || !userCircle || !header) {
        if (retries > 0) {
            setTimeout(() => unifiedOverlayManagement(retries - 1), 100);
        } else {
            if (retries === 0) {
                console.error("Essential elements not found. Initialization failed.");
            }
        }
        return;
    }

    // Overlay control functions
    const enableOverlay = () => {
        scrollPosition = window.scrollY; // Store the scroll position
        document.addEventListener('scroll', freezeScroll, { passive: false }); // Block scroll events
        document.addEventListener('wheel', freezeScroll, { passive: false }); // Block mouse wheel
        document.addEventListener('touchmove', freezeScroll, { passive: false }); // Block touch scrolling
        body.classList.add('menuOverlayActive');
        bodyOverlay.classList.add('active');
    };

    const disableOverlay = () => {
        if (
            !userShowDropDown.classList.contains('user-circle-show') &&
            !categoriesItems.classList.contains('clicked') &&
            !userCircle.classList.contains('clicked')
        ) {
            document.removeEventListener('scroll', freezeScroll); // Unblock scroll events
            document.removeEventListener('wheel', freezeScroll); // Unblock mouse wheel
            document.removeEventListener('touchmove', freezeScroll); // Unblock touch scrolling
            body.classList.remove('menuOverlayActive');
            bodyOverlay.classList.remove('active');
        }
    };

    let scrollPosition = window.scrollY; // Store the current scroll position

    const freezeScroll = (e) => {
        e.preventDefault(); // Prevent default scrolling behavior
        e.stopPropagation(); // Stop the event from bubbling further
        window.scrollTo(0, scrollPosition); // Ensure scrollbar stays in place
    };


    // Set overlay position relative to the header
    const setOverlayPosition = () => {
        const headerHeight = `${header.offsetHeight}px`;
        document.documentElement.style.setProperty('--header-height', headerHeight);
        bodyOverlay.style.top = headerHeight;
    };

    setOverlayPosition();
    window.addEventListener('resize', setOverlayPosition);

    // Dropdown toggle logic
    userToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isDropdownVisible = userShowDropDown.classList.toggle('user-circle-show');
        if (isDropdownVisible) {
            enableOverlay();
        } else {
            disableOverlay();
        }
    });


    // Close dropdown and overlay on outside click
    document.addEventListener('click', (e) => {
        if (
            !userToggle.contains(e.target) &&
            !userShowDropDown.contains(e.target) &&
            !categoriesItems.contains(e.target) &&
            !userCircle.contains(e.target)
        ) {
            userShowDropDown.classList.remove('user-circle-show');
            categoriesItems.classList.remove('clicked');
            userCircle.classList.remove('clicked');
            disableOverlay();
        }
    });

    // Close dropdown and overlay on 'Escape' key click
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            userShowDropDown.classList.remove('user-circle-show');
            categoriesItems.classList.remove('clicked');
            userCircle.classList.remove('clicked');
            disableOverlay();
        }
    });


    // Maintain overlay when dropdown is visible
    const observer = new MutationObserver(() => {
        if (userShowDropDown.classList.contains('user-circle-show')) {
            enableOverlay();
        } else {
            disableOverlay();
        }
    });

    observer.observe(userShowDropDown, { attributes: true, attributeFilter: ['class'] });

    // Hover-based overlay logic
    /*         categoriesItems.addEventListener('mouseenter', enableOverlay);
            categoriesItems.addEventListener('mouseleave', disableOverlay);
            userCircle.addEventListener('mouseenter', enableOverlay);
            userCircle.addEventListener('mouseleave', disableOverlay); */

    categoriesItems.addEventListener('mouseenter', enableOverlay);
    categoriesItems.addEventListener('click', enableOverlay); // Persist overlay on click
    categoriesItems.addEventListener('mouseleave', () => {
        if (!categoriesItems.classList.contains('clicked')) {
            disableOverlay();
        }
    });
    categoriesItems.addEventListener('click', () => {
        categoriesItems.classList.add('clicked'); // Mark as clicked
    });

    userCircle.addEventListener('mouseenter', enableOverlay);
    userCircle.addEventListener('click', enableOverlay); // Persist overlay on click
    userCircle.addEventListener('mouseleave', () => {
        if (!userCircle.classList.contains('clicked')) {
            disableOverlay();
        }
    });
    userCircle.addEventListener('click', () => {
        userCircle.classList.add('clicked'); // Mark as clicked
    });


    console.log("Unified overlay and dropdown management initialized successfully");
}

document.addEventListener('DOMContentLoaded', () => { unifiedOverlayManagement(); });
