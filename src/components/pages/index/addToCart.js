document.addEventListener('DOMContentLoaded', () => {
    console.log("Product Page Script Running!");

    const addToCartButton = document.querySelector('.add__to__cart');
    const incrementButton = document.querySelector('.increment');
    const decrementButton = document.querySelector('.decrement');
    const quantityInput = document.querySelector('.count');
    const toastElement = document.getElementById('added_to_cart_toast');
    const spinner = addToCartButton.querySelector('.adding_to_cart_spinner');
    const buttonText = addToCartButton.querySelector('.button-text');

    function openSideCart() {
        const cartClose = document.getElementById('side__cart__close');

        cartClose.addEventListener('click', () => {
            sideCart.classList.remove('side__cart__show');
            disableOverlay();
        });


        const bodyOverlay = document.createElement('div');
        bodyOverlay.classList.add('menu-overlay');
        document.body.appendChild(bodyOverlay);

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
            setTimeout(() => {
                bodyOverlay.classList.add('menu-overlay-active');
                document.body.classList.add('menu-overlay-active');
            }, 75); // 0.075s delay
        };

        const disableOverlay = () => {
            unlockBody();
            bodyOverlay.classList.remove('menu-overlay-active');
            document.body.classList.remove('menu-overlay-active');
        };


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

        const sideCart = document.getElementById('side__cart');
        sideCart.classList.add('side__cart__show');
        enableOverlay();
    }

    function delayedOpenSideCart(delay = 800) {
        setTimeout(() => {
            openSideCart();
        }, delay);
    }


    // Ensure quantity input defaults to 1 and remains within a valid range
    quantityInput.value = quantityInput.value || 1;

    // Handle increment button
    incrementButton.addEventListener('click', () => {
        let currentQuantity = parseInt(quantityInput.value) || 1;
        quantityInput.value = Math.min(currentQuantity + 1, 10);  // Max quantity 10
    });

    // Handle decrement button
    decrementButton.addEventListener('click', () => {
        let currentQuantity = parseInt(quantityInput.value) || 1;
        quantityInput.value = Math.max(currentQuantity - 1, 1);   // Min quantity 1
    });

    // Handle direct user input on quantity field
    quantityInput.addEventListener('input', () => {
        let currentQuantity = parseInt(quantityInput.value);
        if (isNaN(currentQuantity) || currentQuantity < 1) {
            quantityInput.value = 1;  // Set the displayed value back to "1" if left empty or invalid
        } else if (currentQuantity > 10) {
            quantityInput.value = 10; // Limit to a maximum of 10
        }
    });

    // Add to Cart button event listener
    if (addToCartButton) {
        addToCartButton.addEventListener('click', () => {
            console.log("Add to Cart clicked on Product Page!");

            // Show spinner and disable button
            buttonText.textContent = "Adding…";
            spinner.classList.remove('adding_to_cart_hidden');
            addToCartButton.disabled = true;

            // Simulate add-to-cart process
            setTimeout(() => {
                // Extract product details from the page
                const itemName = document.querySelector('.item__title p')?.textContent?.trim() || "Unnamed Product";
                const firstImage = document.querySelector('.image__gallery__section img.active')?.src || "default.jpg";

                // Get the selected storage and color
                const selectedStorage = document.querySelector(".storage__options button.active")?.textContent.trim() || "Default Storage";
                const selectedColor = document.querySelector(".color__options button.active")?.textContent.trim() || "Default Color";

                // Get the price for the selected storage option
                const prices = extractPricesFromScript(document);
                const itemPrice = prices[selectedStorage] || 0;

                if (!itemPrice) {
                    console.error(`Error: No price found for storage option "${selectedStorage}".`);
                    return;
                }

                // Get the quantity from the counter input (ensure it’s valid)
                const quantity = Math.max(1, Math.min(parseInt(quantityInput.value) || 1, 10));

                addItemToCart({
                    name: itemName,
                    price: itemPrice,
                    image: firstImage,
                    storage: selectedStorage,
                    color: selectedColor,
                    quantity: quantity,
                    url: window.location.href
                });

                console.log(`Added ${itemName} to cart with quantity: ${quantity}.`);
                renderCartItems();

                setTimeout(() => {
                    showAddedToCartToast();
                }, 200);

                delayedOpenSideCart();


                // Update button state
                buttonText.textContent = "Added!";
                spinner.classList.add('adding_to_cart_hidden');

                // Re-enable button after a delay
                setTimeout(() => {
                    buttonText.textContent = "Add to cart";
                    addToCartButton.disabled = false;
                }, 1000);
            }, 650);
        });
    }

    function extractPricesFromScript(doc) {
        const scriptContent = Array.from(doc.querySelectorAll("script"))
            .map(script => script.textContent)
            .join("\n");

        const pricesRegex = /const\s+prices\s*=\s*\{([^}]+)\}/;
        const match = scriptContent.match(pricesRegex);

        if (match) {
            const pricesObject = match[1];
            const prices = {};

            pricesObject.split(',').forEach(row => {
                const [key, value] = row.split(':').map(part => part.trim().replace(/"/g, ''));
                if (key && value) {
                    prices[key] = parseInt(value, 10);
                }
            });

            console.log("Parsed Prices Object:", prices);
            return prices;
        } else {
            console.error("Prices object not found in script content.");
            return {};
        }
    }

    function addItemToCart(item) {
        let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
        const existingItemIndex = cart.findIndex(cartItem =>
            cartItem.name === item.name && cartItem.storage === item.storage && cartItem.color === item.color
        );

        if (existingItemIndex > -1) {
            cart[existingItemIndex].quantity += item.quantity; // Increase quantity if item exists
        } else {
            cart.push(item);
        }

        localStorage.setItem('shoppingCart', JSON.stringify(cart));

        // Sync checkedCartItems to ensure the new item is checked by default
        let checkedItems = JSON.parse(localStorage.getItem('checkedCartItems')) || [];
        checkedItems.push(cart.length - 1); // The new item will be checked by default
        localStorage.setItem('checkedCartItems', JSON.stringify(checkedItems));

        renderCartItems(); // Re-render the items to show the added item
        updateCartCount();
        updateTotal();
    }

    function renderCartItems() {
        const sideCart = document.querySelector('.cart__items__');
        sideCart.innerHTML = '';

        const cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
        if (cart.length === 0) {
            checkCartEmpty();
            return;
        }

        cart.forEach((item, index) => {
            const itemPriceDisplay = item.price ? item.price.toLocaleString() : "N/A";
            const cartItemHTML = `
                <li class="cart-item" data-index="${index}">
                <div class="cart-item-check">
                    <input type="checkbox" class="item-checkbox" data-index="${index}" ${item.checked !== undefined ? (item.checked ? 'checked' : '') : 'checked'}>
                </div>
                    <div class="cart__img__">
                        <a href="${item.url}">
                            <img src="${item.image}" alt="${item.name}">
                        </a>
                    </div>
                    <div class="cart__item__details__">
                        <span class="c__i__name">
                            <a href="${item.url}">${item.name}</a>
                        </span>
                        <span class="c__i__storage__option">
                            <p class="c_i_s_o_v">${item.storage}GB</p>
                        
                              <span class="c__i__color">
                                <p>${item.color}</p>
                            </span>
                        </span>
                        <span class="c__i__d__2">
                            <div class="c__i__quantity">
                                <input class="c_i_value count" type="number" value="${item.quantity || 1}" min="1" max="10" data-index="${index}">
                            </div>x
                      <span class="c__i__price__tag">
                            <p class="ksh">Kes</p>
                            <p class="c_i_p_t_v">${itemPriceDisplay}</p>
                        </span>
                        </span>
                    </div>
                      <svg class="delete-svg" viewBox="0 0 24 24" fill="none"><g stroke-width="0"></g><g stroke-linecap="round" stroke-linejoin="round"></g><g> <path fill-rule="evenodd" clip-rule="evenodd" d="M10.3094 2.25002H13.6908C13.9072 2.24988 14.0957 2.24976 14.2737 2.27819C14.977 2.39049 15.5856 2.82915 15.9146 3.46084C15.9978 3.62073 16.0573 3.79961 16.1256 4.00494L16.2373 4.33984C16.2562 4.39653 16.2616 4.41258 16.2661 4.42522C16.4413 4.90933 16.8953 5.23659 17.4099 5.24964C17.4235 5.24998 17.44 5.25004 17.5001 5.25004H20.5001C20.9143 5.25004 21.2501 5.58582 21.2501 6.00004C21.2501 6.41425 20.9143 6.75004 20.5001 6.75004H3.5C3.08579 6.75004 2.75 6.41425 2.75 6.00004C2.75 5.58582 3.08579 5.25004 3.5 5.25004H6.50008C6.56013 5.25004 6.5767 5.24998 6.59023 5.24964C7.10488 5.23659 7.55891 4.90936 7.73402 4.42524C7.73863 4.41251 7.74392 4.39681 7.76291 4.33984L7.87452 4.00496C7.94281 3.79964 8.00233 3.62073 8.08559 3.46084C8.41453 2.82915 9.02313 2.39049 9.72643 2.27819C9.90445 2.24976 10.093 2.24988 10.3094 2.25002ZM9.00815 5.25004C9.05966 5.14902 9.10531 5.04404 9.14458 4.93548C9.1565 4.90251 9.1682 4.86742 9.18322 4.82234L9.28302 4.52292C9.37419 4.24941 9.39519 4.19363 9.41601 4.15364C9.52566 3.94307 9.72853 3.79686 9.96296 3.75942C10.0075 3.75231 10.067 3.75004 10.3553 3.75004H13.6448C13.9331 3.75004 13.9927 3.75231 14.0372 3.75942C14.2716 3.79686 14.4745 3.94307 14.5842 4.15364C14.605 4.19363 14.626 4.2494 14.7171 4.52292L14.8169 4.82216L14.8556 4.9355C14.8949 5.04405 14.9405 5.14902 14.992 5.25004H9.00815Z" fill="#1C274C"></path> <path d="M5.91509 8.45015C5.88754 8.03685 5.53016 7.72415 5.11686 7.7517C4.70357 7.77925 4.39086 8.13663 4.41841 8.54993L4.88186 15.5017C4.96736 16.7844 5.03642 17.8205 5.19839 18.6336C5.36679 19.4789 5.65321 20.185 6.2448 20.7385C6.8364 21.2919 7.55995 21.5308 8.4146 21.6425C9.23662 21.7501 10.275 21.7501 11.5606 21.75H12.4395C13.7251 21.7501 14.7635 21.7501 15.5856 21.6425C16.4402 21.5308 17.1638 21.2919 17.7554 20.7385C18.347 20.185 18.6334 19.4789 18.8018 18.6336C18.9638 17.8206 19.0328 16.7844 19.1183 15.5017L19.5818 8.54993C19.6093 8.13663 19.2966 7.77925 18.8833 7.7517C18.47 7.72415 18.1126 8.03685 18.0851 8.45015L17.6251 15.3493C17.5353 16.6971 17.4713 17.6349 17.3307 18.3406C17.1943 19.025 17.004 19.3873 16.7306 19.6431C16.4572 19.8989 16.083 20.0647 15.391 20.1552C14.6776 20.2485 13.7376 20.25 12.3868 20.25H11.6134C10.2626 20.25 9.32255 20.2485 8.60915 20.1552C7.91715 20.0647 7.54299 19.8989 7.26958 19.6431C6.99617 19.3873 6.80583 19.025 6.66948 18.3406C6.52892 17.6349 6.46489 16.6971 6.37503 15.3493L5.91509 8.45015Z"></path> <path d="M9.42546 10.2538C9.83762 10.2125 10.2052 10.5133 10.2464 10.9254L10.7464 15.9254C10.7876 16.3376 10.4869 16.7051 10.0747 16.7463C9.66256 16.7875 9.29503 16.4868 9.25381 16.0747L8.75381 11.0747C8.7126 10.6625 9.01331 10.295 9.42546 10.2538Z"></path> <path d="M14.5747 10.2538C14.9869 10.295 15.2876 10.6625 15.2464 11.0747L14.7464 16.0747C14.7052 16.4868 14.3376 16.7875 13.9255 16.7463C13.5133 16.7051 13.2126 16.3376 13.2538 15.9254L13.7538 10.9254C13.795 10.5133 14.1626 10.2125 14.5747 10.2538Z"></path> </g></svg>
                </li>
            `;

            sideCart.insertAdjacentHTML('beforeend', cartItemHTML);
        });

        updateTotal();
        checkCartEmpty();
        attachEventListeners();
    }

    function attachEventListeners() {
        document.querySelectorAll('.cart-item svg').forEach(svg => {
            svg.addEventListener('click', deleteItem);
        });

        document.querySelectorAll('.c_i_value').forEach(inputField => {
            inputField.setAttribute('readonly', true); // Disable editing in input fields

            inputField.addEventListener('input', function () {
                let value = parseInt(this.value);
                if (isNaN(value) || value < 1) {
                    value = 1; // Default to 1 if invalid or too low
                } else if (value > 10) {
                    value = 10; // Limit to max of 10
                }
                this.value = value;

                updateQuantity(this.dataset.index, value);
                updateCartCount();
            });
        });

        // Add event listener to checkboxes for storing state
        const checkboxes = document.querySelectorAll('.item-checkbox');

        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function () {
                const index = this.dataset.index;
                const cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

                // Update the checked state of the item in localStorage
                cart[index].checked = this.checked;

                // Save updated cart back to localStorage
                localStorage.setItem('shoppingCart', JSON.stringify(cart));

                updateTotal(); // Recalculate total if necessary
            });
        });

    }

    function updateQuantity(index, quantity) {
        const cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
        if (cart[index]) {
            cart[index].quantity = quantity;
            localStorage.setItem('shoppingCart', JSON.stringify(cart));
            updateTotal();
        }
    }

    function deleteItem(event) {
        const index = parseInt(event.target.closest('.cart-item').dataset.index);
        let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
        let checkedItems = JSON.parse(localStorage.getItem('checkedCartItems')) || [];

        // Remove the item from the cart
        cart.splice(index, 1);

        // Update checkedItems by removing the deleted index and re-mapping
        checkedItems = checkedItems.filter(itemIndex => itemIndex !== index);
        checkedItems = checkedItems.map(itemIndex => (itemIndex > index ? itemIndex - 1 : itemIndex));

        // Save updated data to localStorage
        localStorage.setItem('shoppingCart', JSON.stringify(cart));
        localStorage.setItem('checkedCartItems', JSON.stringify(checkedItems));

        renderCartItems();
        updateCartCount();
        updateTotal();
        showCartUpdateToast()
    }

    function updateTotal() {
        let total = 0;
        const cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

        cart.forEach(item => {
            total += (item.price || 0) * (item.quantity || 1);
        });

        document.querySelector('.co__ci__total span:last-child p').innerText = 'Kes ' + total.toLocaleString();
    }

    function checkCartEmpty() {
        const cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
        const emptyCartMessage = document.querySelector('.empty__cart');
        const checkoutSection = document.querySelector('.check__out__ci');

        if (cart.length > 0) {
            emptyCartMessage.style.display = 'none';
            checkoutSection.style.display = 'block';
            updateCartCount();
        } else {
            emptyCartMessage.style.display = 'flex';
            checkoutSection.style.display = 'none';
        }
    }

    function showAddedToCartToast() {
        toastElement.classList.remove('added_to_cart_hidden');
        toastElement.classList.add('added_to_cart_show');

        setTimeout(() => {
            toastElement.classList.remove('added_to_cart_show');
            setTimeout(() => {
                toastElement.classList.add('added_to_cart_hidden');
            }, 300);
        }, 2000);
        renderCartItems();
        updateCartCount();
    }

    function showCartUpdateToast() {
        const toast = document.getElementById('cart-update-toast');
        toast.classList.remove('hidden');
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
            toast.classList.add('hidden');
        }, 2000);
    }

    function updateCartCount(retries = 100) {
        const cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
        const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

        const cartCountElement = document.querySelector('.cart-count');

        if (cartCountElement) {
            if (cartCount > 0) {
                cartCountElement.textContent = cartCount;
                cartCountElement.classList.remove('cart-count-hidden');
            } else {
                cartCountElement.classList.add('cart-count-hidden');
            }
        } else if (retries > 0) {
            setTimeout(() => updateCartCount(retries - 1), 250);
        }
    }

    renderCartItems();
    updateCartCount();
});
