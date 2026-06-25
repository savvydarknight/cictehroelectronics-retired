/* document.addEventListener('DOMContentLoaded', () => {
    function signOptionsToggle(retries = 500) {
        const userToggle = document.getElementById('user-circle');
        const userShowDropDown = document.getElementById('user-circle-drop-down');

        // Ensure overlay exists in DOM or create it dynamically
        const bodyOverlay = document.querySelector('.body-overlay') || (() => {
            const overlay = document.createElement('div');
            overlay.classList.add('body-overlay');
            document.body.appendChild(overlay);
            return overlay;
        })();

        if (!userToggle || !userShowDropDown) {
            if (retries > 0) {
                setTimeout(() => signOptionsToggle(retries - 1), 100); // Retry after 100ms
            } else {
                console.error("User dropdown elements not found after 500 retries.");
            }
            return;
        }

        // Functions to manage overlay
        const enableOverlay = () => {
            bodyOverlay.classList.add('active');
            document.body.classList.add('overlay-active');
        };

        const disableOverlay = () => {
            bodyOverlay.classList.remove('active');
            document.body.classList.remove('overlay-active');
        };

        // Toggle dropdown and overlay on click
        userToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isDropdownVisible = userShowDropDown.classList.toggle('user-circle-show');
            if (isDropdownVisible) {
                enableOverlay();
            } else {
                disableOverlay();
            }
        });

        // Ensure overlay stays active as long as dropdown is visible
        const observer = new MutationObserver(() => {
            const isDropdownVisible = userShowDropDown.classList.contains('user-circle-show');
            if (isDropdownVisible) {
                enableOverlay();
            } else {
                disableOverlay();
            }
        });

        // Observe changes to the dropdown's classes
        observer.observe(userShowDropDown, { attributes: true, attributeFilter: ['class'] });

        // Close dropdown and overlay when clicking outside
        window.addEventListener('click', (e) => {
            if (!userToggle.contains(e.target) && !userShowDropDown.contains(e.target)) {
                userShowDropDown.classList.remove('user-circle-show');
                disableOverlay();
            }
        });

        // Close dropdown and overlay on 'Escape' key press
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && userShowDropDown.classList.contains('user-circle-show')) {
                userShowDropDown.classList.remove('user-circle-show');
                disableOverlay();
            }
        });

        console.log("User dropdown toggle events initialized successfully");
    }

    signOptionsToggle();
});
 */
"use strict";