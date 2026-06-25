"use strict";

/* document.addEventListener("DOMContentLoaded", function () {
    function setupSwipeOnlyLoopingSlider(containerSelector, prevButtonSelector, nextButtonSelector) {
        const sliderContainer = document.querySelector(containerSelector);
        if (!sliderContainer) return; // Exit if the container is not found

        const sliderList = sliderContainer.querySelector(".slider-list");
        const prevButton = document.querySelector(prevButtonSelector);
        const nextButton = document.querySelector(nextButtonSelector);

        if (!sliderList || !prevButton || !nextButton) {
            console.warn("Slider elements not fully found for", containerSelector);
            return;
        }

        let itemsVisible = 0;
        let itemWidth = 0;
        let position = 0;
        let startX = 0;
        let isSwiping = false;

        // Calculate visible items and item width
        function calculateVisibleItems() {
            if (sliderList.children.length === 0) return;
            itemWidth = sliderList.children[0].offsetWidth + 16; // Adjust for margin
            const containerWidth = sliderContainer.offsetWidth;
            itemsVisible = Math.floor(containerWidth / itemWidth);
        }

        // Calculate max position
        function calculateMaxPosition() {
            const totalItemsWidth = sliderList.children.length * itemWidth;
            const containerWidth = sliderContainer.offsetWidth;
            // Ensure max position accounts only for fully visible items
            return Math.max(0, totalItemsWidth - containerWidth);
        }

        // Update button states
        function updateButtons() {
            const maxPosition = calculateMaxPosition();
            prevButton.disabled = position <= 0;
            nextButton.disabled = position >= maxPosition;
        }

        // Initialize slider
        function initializeSlider() {
            calculateVisibleItems();
            position = 0;
            sliderList.style.transform = `translateX(0px)`;
            updateButtons();
        }

        // Handle swipe events
        sliderContainer.addEventListener("touchstart", (e) => {
            startX = e.touches[0].clientX;
            isSwiping = true;
        });

        sliderContainer.addEventListener("touchmove", (e) => {
            if (!isSwiping) return;
            const currentX = e.touches[0].clientX;
            const diffX = currentX - startX;

            if (Math.abs(diffX) > 50) { // Threshold for swipe
                const maxPosition = calculateMaxPosition();
                if (diffX < 0) {
                    // Swipe left
                    position = Math.min(position + itemsVisible * itemWidth, maxPosition);
                } else {
                    // Swipe right
                    position = Math.max(position - itemsVisible * itemWidth, 0);
                }
                sliderList.style.transform = `translateX(-${position}px)`;
                updateButtons();
                isSwiping = false;
            }
        });

        sliderContainer.addEventListener("touchend", () => {
            isSwiping = false;
        });

        // Button listeners
        nextButton.addEventListener("click", () => {
            const maxPosition = calculateMaxPosition();
            position = Math.min(position + itemsVisible * itemWidth, maxPosition);
            sliderList.style.transform = `translateX(-${position}px)`;
            updateButtons();
        });

        prevButton.addEventListener("click", () => {
            position = Math.max(position - itemsVisible * itemWidth, 0);
            sliderList.style.transform = `translateX(-${position}px)`;
            updateButtons();
        });

        // Recalculate on resize
        window.addEventListener("resize", initializeSlider);

        // Initialize the slider
        initializeSlider();
    }

    // Setup sliders
    setupSwipeOnlyLoopingSlider(".similar__items__slider .slider-container", "#prev-btn-similar", "#next-btn-similar");
    setupSwipeOnlyLoopingSlider(".might__like__slider .slider-container", "#prev-btn-might", "#next-btn-might");
});
 */

/* new */
document.addEventListener("DOMContentLoaded", function () {
  function setupSwipeOnlyLoopingSlider(containerSelector, prevButtonSelector, nextButtonSelector) {
    var sliderContainer = document.querySelector(containerSelector);
    if (!sliderContainer) return; // Exit if the container is not found

    var sliderList = sliderContainer.querySelector(".slider-list");
    var prevButton = document.querySelector(prevButtonSelector);
    var nextButton = document.querySelector(nextButtonSelector);

    if (!sliderList || !prevButton || !nextButton) {
      console.warn("Slider elements not fully found for", containerSelector);
      return;
    }

    var itemsVisible = 0;
    var itemWidth = 0;
    var position = 0;
    var startX = 0;
    var isSwiping = false; // Calculate visible items and item width

    function calculateVisibleItems() {
      if (sliderList.children.length === 0) return;
      itemWidth = sliderList.children[0].offsetWidth + 16; // Adjust for margin

      var containerWidth = sliderContainer.offsetWidth;
      itemsVisible = Math.floor(containerWidth / itemWidth);
    } // Calculate max position


    function calculateMaxPosition() {
      var totalItemsWidth = sliderList.children.length * itemWidth;
      var containerWidth = sliderContainer.offsetWidth; // Ensure max position accounts only for fully visible items

      return Math.max(0, totalItemsWidth - containerWidth);
    } // Update button states


    function updateButtons() {
      var maxPosition = calculateMaxPosition();
      prevButton.disabled = position <= 0;
      nextButton.disabled = position >= maxPosition;
    } // Initialize slider


    function initializeSlider() {
      calculateVisibleItems();
      position = 0;
      sliderList.style.transition = "transform 0.45s ease"; // Faster animation

      sliderList.style.transform = "translateX(0px)";
      updateButtons();
    } // Handle swipe events


    sliderContainer.addEventListener("touchstart", function (e) {
      startX = e.touches[0].clientX;
      isSwiping = true;
    });
    sliderContainer.addEventListener("touchmove", function (e) {
      if (!isSwiping) return;
      var currentX = e.touches[0].clientX;
      var diffX = currentX - startX;

      if (Math.abs(diffX) > 20) {
        // Reduced swipe threshold
        var maxPosition = calculateMaxPosition();

        if (diffX < 0) {
          // Swipe left
          position = Math.min(position + itemsVisible * itemWidth, maxPosition);
        } else {
          // Swipe right
          position = Math.max(position - itemsVisible * itemWidth, 0);
        }

        sliderList.style.transition = "transform 0.65s ease"; // Faster animation

        sliderList.style.transform = "translateX(-".concat(position, "px)");
        updateButtons();
        isSwiping = false; // Reset swiping after one swipe
      }
    });
    sliderContainer.addEventListener("touchend", function () {
      isSwiping = false;
    }); // Button listeners

    nextButton.addEventListener("click", function () {
      var maxPosition = calculateMaxPosition();
      position = Math.min(position + itemsVisible * itemWidth, maxPosition);
      sliderList.style.transition = "transform 0.15s ease"; // Faster animation

      sliderList.style.transform = "translateX(-".concat(position, "px)");
      updateButtons();
    });
    prevButton.addEventListener("click", function () {
      position = Math.max(position - itemsVisible * itemWidth, 0);
      sliderList.style.transition = "transform 0.15s ease"; // Faster animation

      sliderList.style.transform = "translateX(-".concat(position, "px)");
      updateButtons();
    }); // Handle looping of slider

    function loopSlider() {
      var maxPosition = calculateMaxPosition();

      if (position > maxPosition) {
        position = 0; // Reset to start
      } else if (position < 0) {
        position = maxPosition; // Move to the end
      }

      sliderList.style.transition = "none"; // Instant move to avoid flicker

      sliderList.style.transform = "translateX(-".concat(position, "px)");
    } // Recalculate on resize


    window.addEventListener("resize", function () {
      var previousItemsVisible = itemsVisible;
      calculateVisibleItems();

      if (itemsVisible !== previousItemsVisible) {
        initializeSlider();
      }
    }); // Initialize the slider

    initializeSlider();
  } // Setup sliders


  setupSwipeOnlyLoopingSlider(".similar__items__slider .slider-container", "#prev-btn-similar", "#next-btn-similar");
  setupSwipeOnlyLoopingSlider(".might__like__slider .slider-container", "#prev-btn-might", "#next-btn-might");
});