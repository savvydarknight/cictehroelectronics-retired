"use strict";

document.addEventListener("DOMContentLoaded", function () {
  var container = document.querySelector(".shop-on-popular-categories-row");
  var prevButton = document.getElementById("pCBtnPrev");
  var nextButton = document.getElementById("pCBtnNext"); // Update button states based on the scroll position

  var updateButtonStates = function updateButtonStates() {
    var scrollLeft = container.scrollLeft;
    var scrollWidth = container.scrollWidth;
    var clientWidth = container.clientWidth;
    var tolerance = 1; // Small tolerance to account for floating-point errors

    prevButton.disabled = scrollLeft <= 0; // Disable if at the start

    nextButton.disabled = scrollLeft + clientWidth >= scrollWidth - tolerance; // Disable if at the end
  }; // Scroll the container to the left or right


  var scrollByAmount = function scrollByAmount(amount) {
    container.scrollBy({
      left: amount,
      behavior: "smooth"
    });
  }; // Attach event listeners to buttons


  prevButton.addEventListener("click", function () {
    var itemWidth = container.querySelector(".popular-categories-item").offsetWidth;
    scrollByAmount(-itemWidth * 4); // Number of items to scroll
  });
  nextButton.addEventListener("click", function () {
    var itemWidth = container.querySelector(".popular-categories-item").offsetWidth;
    scrollByAmount(itemWidth * 4); // Number of items to scroll
  }); // Sync button states with scrollbar

  container.addEventListener("scroll", updateButtonStates); // Initialize button states on page load

  updateButtonStates();
});