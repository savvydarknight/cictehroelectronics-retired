document.addEventListener('DOMContentLoaded', () => {
    console.log("Cart Page Script Loaded!");

    const cartMainContainer = document.querySelector('.cart__main');
    const cartTotalElement = document.querySelector('.cart__totals h5');
    const selectAllCheckbox = document.getElementById('select_all_box');

    // Fetch cart items from localStorage
    function fetchCartItems() {
        return JSON.parse(localStorage.getItem('shoppingCart')) || [];
    }

    // Re-render cart items
    function renderCartItems() {
        const cartItems = fetchCartItems();
        const checkedItems = JSON.parse(localStorage.getItem('checkedCartItems')) || [];


        cartMainContainer.innerHTML = '';

        if (cartItems.length === 0) {
            document.querySelector('.cart__totals').style.display = "none";
            document.querySelector('.select_all_main').style.display = "none";
            document.querySelector('.cart_details').style.display = "none";

            cartMainContainer.innerHTML = `
            <div class="cartEmpty">
                <article>
                    <span>
                      <p>Your cart is empty.</p>
                    </span>
                    <span>
                      <p>Items you add to cart will be displayed here.</p>
                    </span>
                    <span>
                      <p>Add items to get started...</p>
                    </span>
                </article>
            </div>`;
            cartTotalElement.textContent = 'Kes 0';
            return;
        }

        let totalPrice = 0;

        cartItems.forEach((item, index) => {
            totalPrice += (item.price || 0) * (item.quantity || 1);
            const isChecked = checkedItems.includes(index);

            const cartItemHTML = `
            <div class="cart_c_item" data-index="${index}">
                <div class="cart_c_item_cover">
                    <span class="check_box">
                        <input type="checkbox" class="item-checkbox" data-index="${index}" ${isChecked ? 'checked' : ''}>
                    </span>
                    <span class="img_holder">
                        <a href="${item.url || 'undefined'}"><img src="${item.image}" alt="${item.name}"></a>
                    </span>
                    <span class="second__column">
                        <div class="sc_product__name">
                            <span><a href="${item.url || 'undefined'}">${item.name}</a></span>
                            <span class="qty">
                                <h5></h5>
                                <h4>x ${item.quantity || 1}</h4>
                            </span>
                        </div>
                        <div class="dFFr">
                            <span class="sc_storage">
                                <h5>Storage:</h5>
                                <h4>${item.storage}GB</h4>
                            </span>
                            <span>
                                <div class="buzzE"></div>
                            </span>
                        </div>
                        <div class="yyyWQ">
                            <span class="sc_color">
                                <h5>Color:</h5>
                                <h4>${item.color}</h4>
                            </span>
                            <span class="c__item__price">
                                <article>
                                    <div class="c_price_no">Kes ${(item.price * item.quantity).toLocaleString()}</div>
                                </article>
                            </span>
                        </div>
                    </span>
                    <span class="c_del_n_wishlist">
                        <div class="c_d_n_w">
                            <svg viewBox="0 0 58 58" id="c_d_n_w_svg">
                                <circle cx="29" cy="7" r="7"></circle>
                                <circle cx="29" cy="51" r="7"></circle>
                                <circle cx="29" cy="29" r="7"></circle>
                            </svg>
                            <div class="c_d_n_w__options">
                                <article>
                                    <div class="del">
                                        <svg viewBox="0 0 24 24" fill="none"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g> <path fill-rule="evenodd" clip-rule="evenodd" d="M10.3094 2.25002H13.6908C13.9072 2.24988 14.0957 2.24976 14.2737 2.27819C14.977 2.39049 15.5856 2.82915 15.9146 3.46084C15.9978 3.62073 16.0573 3.79961 16.1256 4.00494L16.2373 4.33984C16.2562 4.39653 16.2616 4.41258 16.2661 4.42522C16.4413 4.90933 16.8953 5.23659 17.4099 5.24964C17.4235 5.24998 17.44 5.25004 17.5001 5.25004H20.5001C20.9143 5.25004 21.2501 5.58582 21.2501 6.00004C21.2501 6.41425 20.9143 6.75004 20.5001 6.75004H3.5C3.08579 6.75004 2.75 6.41425 2.75 6.00004C2.75 5.58582 3.08579 5.25004 3.5 5.25004H6.50008C6.56013 5.25004 6.5767 5.24998 6.59023 5.24964C7.10488 5.23659 7.55891 4.90936 7.73402 4.42524C7.73863 4.41251 7.74392 4.39681 7.76291 4.33984L7.87452 4.00496C7.94281 3.79964 8.00233 3.62073 8.08559 3.46084C8.41453 2.82915 9.02313 2.39049 9.72643 2.27819C9.90445 2.24976 10.093 2.24988 10.3094 2.25002ZM9.00815 5.25004C9.05966 5.14902 9.10531 5.04404 9.14458 4.93548C9.1565 4.90251 9.1682 4.86742 9.18322 4.82234L9.28302 4.52292C9.37419 4.24941 9.39519 4.19363 9.41601 4.15364C9.52566 3.94307 9.72853 3.79686 9.96296 3.75942C10.0075 3.75231 10.067 3.75004 10.3553 3.75004H13.6448C13.9331 3.75004 13.9927 3.75231 14.0372 3.75942C14.2716 3.79686 14.4745 3.94307 14.5842 4.15364C14.605 4.19363 14.626 4.2494 14.7171 4.52292L14.8169 4.82216L14.8556 4.9355C14.8949 5.04405 14.9405 5.14902 14.992 5.25004H9.00815Z" fill="#1C274C"></path> <path d="M5.91509 8.45015C5.88754 8.03685 5.53016 7.72415 5.11686 7.7517C4.70357 7.77925 4.39086 8.13663 4.41841 8.54993L4.88186 15.5017C4.96736 16.7844 5.03642 17.8205 5.19839 18.6336C5.36679 19.4789 5.65321 20.185 6.2448 20.7385C6.8364 21.2919 7.55995 21.5308 8.4146 21.6425C9.23662 21.7501 10.275 21.7501 11.5606 21.75H12.4395C13.7251 21.7501 14.7635 21.7501 15.5856 21.6425C16.4402 21.5308 17.1638 21.2919 17.7554 20.7385C18.347 20.185 18.6334 19.4789 18.8018 18.6336C18.9638 17.8206 19.0328 16.7844 19.1183 15.5017L19.5818 8.54993C19.6093 8.13663 19.2966 7.77925 18.8833 7.7517C18.47 7.72415 18.1126 8.03685 18.0851 8.45015L17.6251 15.3493C17.5353 16.6971 17.4713 17.6349 17.3307 18.3406C17.1943 19.025 17.004 19.3873 16.7306 19.6431C16.4572 19.8989 16.083 20.0647 15.391 20.1552C14.6776 20.2485 13.7376 20.25 12.3868 20.25H11.6134C10.2626 20.25 9.32255 20.2485 8.60915 20.1552C7.91715 20.0647 7.54299 19.8989 7.26958 19.6431C6.99617 19.3873 6.80583 19.025 6.66948 18.3406C6.52892 17.6349 6.46489 16.6971 6.37503 15.3493L5.91509 8.45015Z"></path> <path d="M9.42546 10.2538C9.83762 10.2125 10.2052 10.5133 10.2464 10.9254L10.7464 15.9254C10.7876 16.3376 10.4869 16.7051 10.0747 16.7463C9.66256 16.7875 9.29503 16.4868 9.25381 16.0747L8.75381 11.0747C8.7126 10.6625 9.01331 10.295 9.42546 10.2538Z"></path> <path d="M14.5747 10.2538C14.9869 10.295 15.2876 10.6625 15.2464 11.0747L14.7464 16.0747C14.7052 16.4868 14.3376 16.7875 13.9255 16.7463C13.5133 16.7051 13.2126 16.3376 13.2538 15.9254L13.7538 10.9254C13.795 10.5133 14.1626 10.2125 14.5747 10.2538Z"></path> </g></svg>
                                        <h5>Delete</h5>
                                    </div>
                                    <div class="wish_list">
                                    <svg viewBox="0 0 24 24" stroke-linecap="square" stroke-linejoin="miter" style="background: transparent;"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g> <path d="M12,21 L10.55,19.7051771 C5.4,15.1242507 2,12.1029973 2,8.39509537 C2,5.37384196 4.42,3 7.5,3 C9.24,3 10.91,3.79455041 12,5.05013624 C13.09,3.79455041 14.76,3 16.5,3 C19.58,3 22,5.37384196 22,8.39509537 C22,12.1029973 18.6,15.1242507 13.45,19.7149864 L12,21 Z"></path> </g></svg>
                                        <h5>Add to wishlist</h5>
                                    </div>
                                </article>
                            </div>
                        </div>
                    </span>
                </div>
            </div>`;

            cartMainContainer.insertAdjacentHTML('beforeend', cartItemHTML);
        });

        cartTotalElement.textContent = `Kes ${totalPrice.toLocaleString()}`;
        initializeDropdowns();
        attachEventListeners();
        updateSelectAllCheckbox();

    }

    // Update the "Select All" checkbox state
    function updateSelectAllCheckbox() {
        const checkboxes = document.querySelectorAll('.item-checkbox');
        const checkedItems = Array.from(checkboxes).filter(checkbox => checkbox.checked);

        if (checkboxes.length === 0) {
            selectAllCheckbox.checked = false;
            selectAllCheckbox.indeterminate = false;
            return;
        }

        const allChecked = checkedItems.length === checkboxes.length;
        const someChecked = checkedItems.length > 0 && checkedItems.length < checkboxes.length;

        // Update the "Select All" checkbox state
        selectAllCheckbox.checked = allChecked;
        selectAllCheckbox.indeterminate = someChecked;
    }

    function attachEventListeners() {
        document.querySelectorAll('.del').forEach(deleteButton => {
            deleteButton.addEventListener('click', deleteCartItem);
        });

        const checkboxes = document.querySelectorAll('.item-checkbox');
        let checkedItems = JSON.parse(localStorage.getItem('checkedCartItems')) || [];

        // Checkbox state sync with localStorage
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function () {
                const index = parseInt(this.dataset.index);
                let checkedItems = JSON.parse(localStorage.getItem('checkedCartItems')) || [];

                if (this.checked) {
                    // Add the index to checkedItems if not already present
                    if (!checkedItems.includes(index)) {
                        checkedItems.push(index);
                    }
                } else {
                    // Remove the index from checkedItems
                    checkedItems = checkedItems.filter(i => i !== index);
                }

                // Update localStorage
                localStorage.setItem('checkedCartItems', JSON.stringify(checkedItems));

                // Dynamically update "Select All" checkbox and total
                updateTotal();
                updateSelectAllCheckbox(); // Call this after every individual change
            });
        });




        // Select All Checkbox behavior
        selectAllCheckbox.addEventListener('change', function () {
            let checkedItems = [];

            if (this.checked) {
                // Check all checkboxes
                document.querySelectorAll('.item-checkbox').forEach(checkbox => {
                    checkbox.checked = true;
                    checkedItems.push(parseInt(checkbox.dataset.index));
                });
            } else {
                // Uncheck all checkboxes
                document.querySelectorAll('.item-checkbox').forEach(checkbox => {
                    checkbox.checked = false;
                });
            }

            localStorage.setItem('checkedCartItems', JSON.stringify(checkedItems));
            updateTotal();
            updateSelectAllCheckbox();
        });

        updateTotal();
        cartEditButtons();
    }

    function updateTotal() {
        setTimeout(() => {
            const subtotalElement = document.querySelector('.cart__sub__total h5');
            if (!subtotalElement) {
                console.warn('Subtotal element missing.');
                return;
            }

            const cartItems = fetchCartItems();
            const checkedItems = JSON.parse(localStorage.getItem('checkedCartItems')) || [];
            let totalPrice = 0;

            cartItems.forEach((item, index) => {
                if (checkedItems.includes(index)) {
                    totalPrice += (item.price || 0) * (item.quantity || 1);
                }
            });

            subtotalElement.innerText = `Ksh: ${totalPrice.toLocaleString()}`;
        }, 200);
    }

    let isEditMode = false; // Track whether edit mode is active

    // Modified cartEditButtons function
    function cartEditButtons() {
        const editCartIconDiv01 = document.querySelector(".editCartIconDiv01");
        const editCartIconDiv02 = document.querySelector(".editCartIconDiv02");
        const checkBoxes = document.querySelectorAll(".check_box");
        const selectAllMainSpan = document.querySelector(".select_all_main span:first-child");
        const cDelNWishlists = document.querySelectorAll(".c_del_n_wishlist");

        editCartIconDiv01.addEventListener("click", () => {
            isEditMode = true; // Activate edit mode
            applyEditModeUI(checkBoxes, selectAllMainSpan, cDelNWishlists, editCartIconDiv01, editCartIconDiv02);
        });

        editCartIconDiv02.addEventListener("click", () => {
            isEditMode = false; // Deactivate edit mode
            resetEditModeUI(checkBoxes, selectAllMainSpan, cDelNWishlists, editCartIconDiv01, editCartIconDiv02);
        });
    }

    // Helper functions for UI changes
    function applyEditModeUI(checkBoxes, selectAllMainSpan, cDelNWishlists, editCartIconDiv01, editCartIconDiv02) {
        checkBoxes.forEach(checkBox => checkBox.style.display = "none");
        if (selectAllMainSpan) selectAllMainSpan.style.visibility = "hidden";
        cDelNWishlists.forEach(cDelNWishlist => cDelNWishlist.style.display = "block");
        editCartIconDiv01.style.display = "none";
        editCartIconDiv02.style.display = "flex";
    }

    function resetEditModeUI(checkBoxes, selectAllMainSpan, cDelNWishlists, editCartIconDiv01, editCartIconDiv02) {
        checkBoxes.forEach(checkBox => checkBox.style.display = "");
        if (selectAllMainSpan) selectAllMainSpan.style.visibility = "";
        cDelNWishlists.forEach(cDelNWishlist => cDelNWishlist.style.display = "");
        editCartIconDiv01.style.display = "flex";
        editCartIconDiv02.style.display = "none";
    }

    // Update the deleteCartItem function
    function deleteCartItem(event) {
        setTimeout(() => {
            const index = parseInt(event.target.closest('.cart_c_item').dataset.index);
            let cartItems = fetchCartItems();

            // Remove the item from the cart
            cartItems.splice(index, 1);
            localStorage.setItem('shoppingCart', JSON.stringify(cartItems));

            // Update checkedItems after deletion
            let checkedItems = JSON.parse(localStorage.getItem('checkedCartItems')) || [];
            checkedItems = checkedItems.filter((itemIndex) => itemIndex !== index);

            // Re-map checkedItems to reflect new indices
            checkedItems = checkedItems.map((itemIndex) => (itemIndex > index ? itemIndex - 1 : itemIndex));
            localStorage.setItem('checkedCartItems', JSON.stringify(checkedItems));

            // Re-render the items and apply edit mode UI if active
            renderCartItems();
            if (isEditMode) {
                const checkBoxes = document.querySelectorAll(".check_box");
                const selectAllMainSpan = document.querySelector(".select_all_main span:first-child");
                const cDelNWishlists = document.querySelectorAll(".c_del_n_wishlist");
                const editCartIconDiv01 = document.querySelector(".editCartIconDiv01");
                const editCartIconDiv02 = document.querySelector(".editCartIconDiv02");
                applyEditModeUI(checkBoxes, selectAllMainSpan, cDelNWishlists, editCartIconDiv01, editCartIconDiv02);
            }
        }, 75);
    }


    function initializeDropdowns() {
        const svgs = document.querySelectorAll('.c_d_n_w svg');

        if (!svgs || svgs.length === 0) {
            console.warn('No dropdown SVGs found. Initialization skipped.');
            return;
        }

        // Function to toggle the dropdown visibility
        function toggleDropdown(svg) {
            const options = svg.closest('.c_d_n_w').querySelector('.c_d_n_w__options');
            const isVisible = options.style.display === 'block';

            // Close all dropdowns and reset SVG backgrounds
            closeAllDropdowns();

            if (!isVisible) {
                options.style.display = 'block';
                options.style.opacity = 1;
                setSvgBackground(svg);

                // Set the z-index of the cart_c_item associated with the clicked SVG
                const cartItem = svg.closest('.cart_c_item');
                if (cartItem) {
                    cartItem.style.zIndex = 100; // Set z-index to 100
                }
            } else {
                svg.style.background = 'transparent'; // Reset background if already open
            }
        }

        // Function to set the background of the SVG based on the theme
        function setSvgBackground(svg) {
            const isDarkMode = document.body.classList.contains('dark-mode');
            svg.style.background = isDarkMode ? '#333' : '#f3f3f3';
        }

        // Function to close all dropdowns
        function closeAllDropdowns() {
            document.querySelectorAll('.c_d_n_w__options').forEach((opt) => {
                opt.style.display = 'none'; // Close the dropdown
            });

            // Reset all SVG backgrounds to transparent
            document.querySelectorAll('.c_d_n_w svg').forEach((svg) => {
                svg.style.background = 'transparent';
            });

            // Reset z-index of all cart_c_items
            document.querySelectorAll('.cart_c_item').forEach((cartItem) => {
                cartItem.style.zIndex = ''; // Reset z-index
            });
        }

        // Handle clicks outside the dropdown to close it
        function handleOutsideClick(event) {
            if (!event.target.closest('.c_d_n_w__options') && !event.target.closest('.c_d_n_w')) {
                closeAllDropdowns();
            }
        }

        // Add event listeners to SVGs for opening/closing dropdowns
        svgs.forEach((svg) => {
            svg.addEventListener('click', (event) => {
                event.stopPropagation(); // Prevent the click from propagating to the document
                toggleDropdown(svg); // Toggle the dropdown visibility for this SVG
            });
        });

        // Ensure dropdown captures its own clicks and prevent propagation
        document.querySelectorAll('.c_d_n_w__options').forEach((dropdown) => {
            dropdown.addEventListener('click', (event) => {
                event.stopPropagation(); // Ensure clicks don't close the dropdown
            });
        });

        // Close dropdowns if clicked outside
        document.addEventListener('click', handleOutsideClick);

        console.log('Dropdowns initialized.');
        cartEditButtons();
    }


    renderCartItems();
    updateSelectAllCheckbox();
    attachEventListeners();

});