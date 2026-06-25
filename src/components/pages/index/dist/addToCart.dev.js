"use strict";

document.addEventListener('DOMContentLoaded', function () {
  console.log("Product Page Script Running!");
  var quantityInput = document.querySelector('.count'); // Load item count on page load, regardless of edits or additions

  updateCartCount(); // Prevent editing the quantity input in any way and trigger alert

  quantityInput.addEventListener('keydown', function (e) {
    e.preventDefault(); // Prevent all key actions

    alert("Please edit the item quantity on its product page.");
  }); // Function to update the cart count based on conditions (new item added or cart modified)

  function updateCartCount() {
    var cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    var cartCount = cart.reduce(function (total, item) {
      return total + item.quantity;
    }, 0); // Sum of all quantities

    var cartCountElement = document.querySelector('.cart-count'); // Show the cart count only if there are items in the cart

    if (cartCount > 0) {
      cartCountElement.textContent = cartCount;
      cartCountElement.classList.remove('cart-count-hidden');
    } else {
      cartCountElement.classList.add('cart-count-hidden'); // Hide badge if cart is empty
    }
  } // Example function to add items to the cart, triggering the count update


  function addItemToCart(item) {
    var cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    var existingItemIndex = cart.findIndex(function (cartItem) {
      return cartItem.name === item.name && cartItem.storage === item.storage && cartItem.color === item.color;
    });

    if (existingItemIndex > -1) {
      cart[existingItemIndex].quantity += item.quantity; // Increase quantity if item exists
    } else {
      cart.push(item);
    }

    localStorage.setItem('shoppingCart', JSON.stringify(cart));
    updateCartCount(); // Update cart count immediately after adding an item
  } // Function to remove item from cart and trigger count update


  function deleteItem(index) {
    var cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
    renderCartItems(); // Re-render cart after deletion

    updateCartCount(); // Update count after deletion
  } // Render cart items and show the cart count when necessary


  function renderCartItems() {
    var sideCart = document.querySelector('.cart__items__');
    sideCart.innerHTML = '';
    var cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

    if (cart.length === 0) {
      checkCartEmpty();
      return;
    }

    cart.forEach(function (item, index) {
      var itemPriceDisplay = item.price ? item.price.toLocaleString() : "N/A";
      var cartItemHTML = "\n                <li class=\"cart-item\" data-index=\"".concat(index, "\">\n                    <div class=\"cart__img__\">\n                        <a href=\"").concat(item.url, "\">\n                            <img src=\"").concat(item.image, "\" alt=\"").concat(item.name, "\">\n                        </a>\n                    </div>\n                    <div class=\"cart__item__details__\">\n                        <span class=\"c__i__name\">\n                            <a href=\"").concat(item.url, "\">").concat(item.name, "</a>\n                        </span>\n                        <span class=\"c__i__storage__option\">\n                            <p class=\"c_i_s_o_v\">").concat(item.storage, "</p>\n                        </span>\n                        <span class=\"c__i__price__tag\">\n                            <p class=\"ksh\">Ksh</p>\n                            <p class=\"c_i_p_t_v\">").concat(itemPriceDisplay, "</p>\n                        </span>\n                        <span class=\"c__i__d__2\">\n                            <div class=\"c__i__quantity\">\n                                <input class=\"c_i_value count\" type=\"number\" value=\"").concat(item.quantity || 1, "\" min=\"1\" max=\"10\" data-index=\"").concat(index, "\" readonly>\n                            </div>\n                            <span>\n                                <p>").concat(item.color, "</p>\n                            </span>\n                        </span>\n                    </div>\n                    <svg class=\"remove-item\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n                        <path d=\"M6 6L18 18\" stroke=\"#000000\" stroke-linecap=\"round\"></path>\n                        <path d=\"M18 6L6 18\" stroke=\"#000000\" stroke-linecap=\"round\"></path>\n                    </svg>\n                </li>\n            ");
      sideCart.insertAdjacentHTML('beforeend', cartItemHTML);
    });
    updateTotal();
    checkCartEmpty();
    attachEventListeners(); // Attach delete and quantity update listeners
  }

  function updateTotal() {
    var total = 0;
    var cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    cart.forEach(function (item) {
      total += (item.price || 0) * (item.quantity || 1);
    });
    document.querySelector('.co__ci__total span:last-child p').innerText = 'Ksh ' + total.toLocaleString();
  }

  function checkCartEmpty() {
    var cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    var emptyCartMessage = document.querySelector('.empty__cart');
    var checkoutSection = document.querySelector('.check__out__ci');

    if (cart.length > 0) {
      emptyCartMessage.style.display = 'none';
      checkoutSection.style.display = 'block';
    } else {
      emptyCartMessage.style.display = 'flex';
      checkoutSection.style.display = 'none';
    }
  }
});