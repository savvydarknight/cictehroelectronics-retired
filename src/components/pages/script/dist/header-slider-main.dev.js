"use strict";

document.addEventListener("DOMContentLoaded", function () {
  function homeSlider() {
    var slider = document.querySelector('.slider .list');
    var items = document.querySelectorAll('.slider .list .item a');
    var next = document.getElementById('next');
    var prev = document.getElementById('prev');
    var dots = document.querySelectorAll('.slider .dots li');
    var lengthItems = items.length;
    var active = 0;

    function updateActiveDot() {
      dots.forEach(function (dot, index) {
        dot.classList.toggle('active', index === active); // Apply 'active' to the current dot
      });
    } // Navigation functions


    function navigateNext() {
      items[active].classList.add('hide');
      active = active + 1 < lengthItems ? active + 1 : 0;
      items[active].classList.remove('hide');
      updateActiveDot();
      restartInterval(); // Restart interval on manual navigation
    }

    function navigatePrev() {
      items[active].classList.add('hide');
      active = active - 1 >= 0 ? active - 1 : lengthItems - 1;
      items[active].classList.remove('hide');
      updateActiveDot();
      restartInterval(); // Restart interval on manual navigation
    } // Initialize slider


    items.forEach(function (item) {
      return item.classList.add('hide');
    });
    items[active].classList.remove('hide');
    updateActiveDot(); // Update active dot

    function updateActiveDot() {
      dots.forEach(function (dot, index) {
        dot.classList.toggle('active', index === active);
      });
    } // Restart interval function


    function restartInterval() {
      clearInterval(refreshInterval);
      refreshInterval = setInterval(navigateNext, 7500);
    } // Event listeners for prev and next buttons


    next.addEventListener('click', navigateNext);
    prev.addEventListener('click', navigatePrev); // Dots click event listeners

    dots.forEach(function (li, key) {
      li.addEventListener('click', function () {
        items[active].classList.add('hide');
        active = key;
        items[active].classList.remove('hide');
        updateActiveDot();
        restartInterval(); // Restart interval on dot click
      });
    }); // Auto-slide interval

    var refreshInterval = setInterval(navigateNext, 7500); // --- Touch and Swipe functionality ---

    var touchStartX = 0;
    var touchDiff = 0;
    var isSwipe = false;
    slider.addEventListener('touchstart', function (e) {
      touchStartX = e.touches[0].clientX;
      isSwipe = false; // Reset swipe detection
    });
    slider.addEventListener('touchmove', function (e) {
      touchDiff = e.touches[0].clientX - touchStartX;
      if (Math.abs(touchDiff) > 50) isSwipe = true; // Register as a swipe if diff is over threshold

      e.preventDefault(); // Prevent page scrolling while swiping
    });
    slider.addEventListener('touchend', function () {
      if (isSwipe) {
        if (touchDiff > 50) navigatePrev(); // Swipe right
        else if (touchDiff < -50) navigateNext(); // Swipe left

        restartInterval(); // Restart the interval on swipe
      } // Reset values for next swipe


      touchStartX = 0;
      touchDiff = 0;
    }); // Optional: Add a click listener to prevent unintended navigation

    items.forEach(function (item) {
      item.addEventListener('click', function (e) {
        if (isSwipe) e.preventDefault(); // Prevent navigation if it was a swipe
      });
    });
  }

  homeSlider();
});