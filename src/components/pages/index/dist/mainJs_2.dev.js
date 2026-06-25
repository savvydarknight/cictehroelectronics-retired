"use strict";

document.addEventListener("DOMContentLoaded", function () {
  var MAX_RETRIES = 5;
  var RETRY_DELAY = 1000;

  var replaceBreadcrumbs = function replaceBreadcrumbs() {
    var retries = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
    var breadcrumbSpans = document.querySelectorAll(".bread__crumbs span");

    if (breadcrumbSpans.length > 0) {
      breadcrumbSpans.forEach(function (span) {
        span.textContent = ">";
      });
      console.log("Breadcrumbs updated successfully!");
    } else {
      if (retries < MAX_RETRIES) {
        console.log("Retrying... (".concat(retries + 1, ")"));
        setTimeout(function () {
          return replaceBreadcrumbs(retries + 1);
        }, RETRY_DELAY);
      } else {
        console.log("Failed to update breadcrumbs after multiple retries.");
      }
    }
  };

  function setHTMLTexts() {
    var retries = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 500;
    var searchButton = document.querySelector('.search-button');
    var fullScreenCloseModal = document.querySelector('.close-modal');

    if (!searchButton || !fullScreenCloseModal) {
      if (retries > 0) {
        setTimeout(function () {
          return setHTMLTexts(retries - 1);
        }, 100); // Retry after 100ms
      } else {
        console.error("Required elements not found after 500 retries.");
      }

      return;
    } // Add the title attribute and SVG for the search button


    searchButton.setAttribute('title', 'View in full screen mode');
    searchButton.innerHTML = "<svg viewBox=\"0 0 64 64\" stroke-width=\"3\" stroke=\"#000000\" fill=\"none\"><polyline points=\"7.49 26 7.49 7.5 25.99 7.5\"></polyline><polyline points=\"56.51 26 56.51 7.5 38.01 7.5\"></polyline><polyline points=\"7.53 38 7.53 56.5 26.02 56.5\"></polyline><polyline points=\"56.51 38 56.51 56.5 38.01 56.5\"></polyline></svg>";
    console.log("Search button title set successfully."); // Add the title attribute and SVG for the close modal button

    fullScreenCloseModal.setAttribute('title', 'Exit full screen modal (Esc)');
    fullScreenCloseModal.innerHTML = "<svg viewBox=\"0 0 24 24\" fill=\"#000000\"><path d=\"M16 8h6v1h-7V2h1zM2 16h6v6h1v-7H2zm13 6h1v-6h6v-1h-7zM8 8H2v1h7V2H8z\"></path><path fill=\"none\" d=\"M0 0h24v24H0z\"></path></svg>";
    console.log("Close modal title set successfully.");
  }

  function updateText() {
    var retries = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
    var breadcrumbP = document.querySelector(".bread__crumbs__item__holder p");
    var itemTitle = document.querySelector('.item__title p');
    var detailsParagraph = document.querySelector('.p_i_t_c_t p');

    if (itemTitle && detailsParagraph && breadcrumbP) {
      var itemText = itemTitle.textContent.trim();
      detailsParagraph.textContent = "".concat(itemText, " Detailed Features");
      breadcrumbP.textContent = "".concat(itemText);
      console.log('Text updated:', detailsParagraph.textContent); // For debugging

      console.log('Text updated:', breadcrumbP.textContent); // For debugging
    } else if (retries < MAX_RETRIES) {
      retries++;
      console.log("Retrying... (".concat(retries, "/").concat(MAX_RETRIES, ")")); // For debugging

      setTimeout(updateText, RETRY_DELAY);
    } else {
      console.error('Failed to update text after maximum retries');
    }
  }

  updateText();
  replaceBreadcrumbs();
  setHTMLTexts();
});
document.addEventListener("DOMContentLoaded", function () {
  function setupResponsiveSwipeSlider(containerSelector, prevButtonSelector, nextButtonSelector) {
    var sliderContainer = document.querySelector(containerSelector);
    var prevButton = document.querySelector(prevButtonSelector);
    var nextButton = document.querySelector(nextButtonSelector);

    if (!sliderContainer || !prevButton || !nextButton) {
      console.warn("Slider elements not found");
      return;
    }

    var sliderList = sliderContainer.querySelector(".mrs-review-5-2-inn");
    var images = sliderList.querySelectorAll("img");
    var itemWidth = images[0].offsetWidth + 15; // Adding gap/margin between items

    var containerWidth = sliderContainer.offsetWidth;
    var position = 0;
    var isSwiping = false;
    var startX = 0; // Calculate number of visible items and update item width dynamically

    function calculateVisibleItems() {
      containerWidth = sliderContainer.offsetWidth;

      if (images.length > 0) {
        itemWidth = images[0].offsetWidth + 15; // Adjust for margin
      }
    }

    function calculateMaxPosition() {
      var totalItemsWidth = images.length * itemWidth;
      return Math.max(0, totalItemsWidth - containerWidth);
    }

    function updateButtons() {
      var maxPosition = calculateMaxPosition();
      prevButton.style.display = position > 0 ? "block" : "none";
      nextButton.style.display = position < maxPosition ? "block" : "none";
    }

    function initializeSlider() {
      calculateVisibleItems();
      position = 0;
      sliderList.style.transition = "transform 0.45s ease"; // Smooth transition

      sliderList.style.transform = "translateX(0px)";
      updateButtons();
    } // Swipe handlers


    sliderContainer.addEventListener("touchstart", function (e) {
      startX = e.touches[0].clientX;
      isSwiping = true;
    });
    sliderContainer.addEventListener("touchmove", function (e) {
      if (!isSwiping) return;
      var currentX = e.touches[0].clientX;
      var diffX = currentX - startX;

      if (Math.abs(diffX) > 30) {
        // Swipe threshold
        var maxPosition = calculateMaxPosition();

        if (diffX < 0) {
          // Swipe left
          position = Math.min(position + containerWidth, maxPosition);
        } else {
          // Swipe right
          position = Math.max(position - containerWidth, 0);
        }

        sliderList.style.transition = "transform 0.45s ease"; // Smooth swipe

        sliderList.style.transform = "translateX(-".concat(position, "px)");
        updateButtons();
        isSwiping = false;
      }
    });
    sliderContainer.addEventListener("touchend", function () {
      isSwiping = false;
    }); // Button click handlers

    nextButton.addEventListener("click", function () {
      var maxPosition = calculateMaxPosition();
      position = Math.min(position + containerWidth, maxPosition);
      sliderList.style.transition = "transform 0.45s ease"; // Smooth animation

      sliderList.style.transform = "translateX(-".concat(position, "px)");
      updateButtons();
    });
    prevButton.addEventListener("click", function () {
      position = Math.max(position - containerWidth, 0);
      sliderList.style.transition = "transform 0.45s ease"; // Smooth animation

      sliderList.style.transform = "translateX(-".concat(position, "px)");
      updateButtons();
    }); // Recalculate and reinitialize on resize

    window.addEventListener("resize", function () {
      var previousContainerWidth = containerWidth;
      calculateVisibleItems();

      if (containerWidth !== previousContainerWidth) {
        initializeSlider();
      }
    }); // Initialize on page load

    initializeSlider();
  } // Apply the slider setup


  setupResponsiveSwipeSlider(".mrs-review-5-2", ".mrs-review-5-1-prev", ".mrs-review-5-1-next");
});
/* document.addEventListener("DOMContentLoaded", function () {
  function setupResponsiveSwipeSlider(sliderContainer, prevButton, nextButton) {
    const sliderList = sliderContainer.querySelector(".mrs-review-5-2-inn");
    const images = sliderList.querySelectorAll("img");
    let itemWidth = images[0]?.offsetWidth + 15 || 250; // Default width if not loaded
    let containerWidth = sliderContainer.offsetWidth;
    let position = 0;
    let isDragging = false;
    let startX = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;

    // Calculate visible items and update item width dynamically
    function calculateVisibleItems() {
      containerWidth = sliderContainer.offsetWidth;
      if (images.length > 0) {
        itemWidth = images[0].offsetWidth + 15; // Adjust for margin
      }
    }

    function calculateMaxPosition() {
      const totalItemsWidth = images.length * itemWidth;
      return Math.max(0, totalItemsWidth - containerWidth);
    }

    function updateButtons() {
      const maxPosition = calculateMaxPosition();
      prevButton.style.display = position > 0 ? "block" : "none";
      nextButton.style.display = position < maxPosition ? "block" : "none";
    }

    function initialize() {
      calculateVisibleItems();
      position = 0;
      sliderList.style.transition = "transform 0.45s ease"; // Smooth transition
      sliderList.style.transform = "translateX(0px)";
      updateButtons();
    }

    // Swipe handlers
    // Handle swipe start
    function handleTouchStart(e) {
      startX = e.touches[0].clientX;
      isDragging = true;
      sliderList.style.transition = "none"; // Disable smooth animation while dragging
    }

    // Handle swipe move
    function handleTouchMove(e) {
      if (!isDragging) return;
      const currentX = e.touches[0].clientX;
      const diffX = currentX - startX;
      currentTranslate = prevTranslate + diffX;
      sliderList.style.transform = `translateX(${currentTranslate}px)`;
    }

    // Handle swipe end
    function handleTouchEnd() {
      isDragging = false;

      const maxPosition = calculateMaxPosition();

      // Constrain currentTranslate within valid bounds
      if (currentTranslate > 0) {
        currentTranslate = 0; // Snap to start
      } else if (-currentTranslate > maxPosition) {
        currentTranslate = -maxPosition; // Snap to end
      }

      // Update position to reflect the constrained value
      position = Math.min(Math.max(-currentTranslate, 0), maxPosition);
      prevTranslate = -position;

      sliderList.style.transition = "transform 0.3s ease"; // Smooth snapping
      sliderList.style.transform = `translateX(-${position}px)`;

      updateButtons();
    }

    // Attach touch event listeners only once during initialization
    sliderList.addEventListener("touchstart", handleTouchStart);
    sliderList.addEventListener("touchmove", handleTouchMove);
    sliderList.addEventListener("touchend", handleTouchEnd);

    // Button click handlers
    nextButton.addEventListener("click", () => {
      const maxPosition = calculateMaxPosition();
      position = Math.min(position + containerWidth, maxPosition);
      sliderList.style.transition = "transform 0.45s ease"; // Smooth animation
      sliderList.style.transform = `translateX(-${position}px)`;
      updateButtons();
    });

    prevButton.addEventListener("click", () => {
      position = Math.max(position - containerWidth, 0);
      sliderList.style.transition = "transform 0.45s ease"; // Smooth animation
      sliderList.style.transform = `translateX(-${position}px)`;
      updateButtons();
    });

    // Recalculate and reinitialize on resize
    window.addEventListener("resize", () => {
      const previousContainerWidth = containerWidth;
      calculateVisibleItems();
      if (containerWidth !== previousContainerWidth) {
        initialize();
      }
    });

    // Initialize the slider
    initialize();
  }

  // Handle all sliders on the page
  const sliders = document.querySelectorAll(".mrs-review-5-2"); // All slider containers
  sliders.forEach((sliderContainer) => {
    const prevButton = sliderContainer.parentElement.querySelector(".mrs-review-5-1-prev");
    const nextButton = sliderContainer.parentElement.querySelector(".mrs-review-5-1-next");
    setupResponsiveSwipeSlider(sliderContainer, prevButton, nextButton);
  });
});
 */

/* document.addEventListener("DOMContentLoaded", function () {
  function setupResponsiveSwipeSlider(containerSelector, prevButtonSelector, nextButtonSelector, maxRetries = 5) {
    let retryCount = 0;

    function initializeSlider() {
      const sliderContainer = document.querySelector(containerSelector);
      const prevButton = document.querySelector(prevButtonSelector);
      const nextButton = document.querySelector(nextButtonSelector);

      if (!sliderContainer || !prevButton || !nextButton) {
        if (retryCount < maxRetries) {
          retryCount++;
          setTimeout(initializeSlider, 200); // Retry after a short delay
        } else {
          console.warn(`Slider elements not found for ${containerSelector} after ${maxRetries} retries.`);
        }
        return;
      }

      const sliderList = sliderContainer.querySelector(".mrs-review-5-2-inn");
      const images = sliderList.querySelectorAll("img");
      let itemWidth = images[0]?.offsetWidth + 15 || 250; // Default item width if not loaded
      let containerWidth = sliderContainer.offsetWidth;
      let position = 0;
      let isSwiping = false;
      let startX = 0;

      // Calculate number of visible items and update item width dynamically
      function calculateVisibleItems() {
        containerWidth = sliderContainer.offsetWidth;
        if (images.length > 0) {
          itemWidth = images[0].offsetWidth + 15; // Adjust for margin
        }
      }

      function calculateMaxPosition() {
        const totalItemsWidth = images.length * itemWidth;
        return Math.max(0, totalItemsWidth - containerWidth);
      }

      function updateButtons() {
        const maxPosition = calculateMaxPosition();
        prevButton.style.display = position > 0 ? "block" : "none";
        nextButton.style.display = position < maxPosition ? "block" : "none";
      }

      function initialize() {
        calculateVisibleItems();
        position = 0;
        sliderList.style.transition = "transform 0.45s ease"; // Smooth transition
        sliderList.style.transform = `translateX(0px)`;
        updateButtons();
      }

      // Swipe handlers
      sliderContainer.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
        isSwiping = true;
      });

      sliderContainer.addEventListener("touchmove", (e) => {
        if (!isSwiping) return;
        const currentX = e.touches[0].clientX;
        const diffX = currentX - startX;

        if (Math.abs(diffX) > 30) { // Swipe threshold
          const maxPosition = calculateMaxPosition();
          if (diffX < 0) {
            // Swipe left
            position = Math.min(position + containerWidth, maxPosition);
          } else {
            // Swipe right
            position = Math.max(position - containerWidth, 0);
          }
          sliderList.style.transition = "transform 0.45s ease"; // Smooth swipe
          sliderList.style.transform = `translateX(-${position}px)`;
          updateButtons();
          isSwiping = false;
        }
      });

      sliderContainer.addEventListener("touchend", () => {
        isSwiping = false;
      });

      // Button click handlers
      nextButton.addEventListener("click", () => {
        const maxPosition = calculateMaxPosition();
        position = Math.min(position + containerWidth, maxPosition);
        sliderList.style.transition = "transform 0.45s ease"; // Smooth animation
        sliderList.style.transform = `translateX(-${position}px)`;
        updateButtons();
      });

      prevButton.addEventListener("click", () => {
        position = Math.max(position - containerWidth, 0);
        sliderList.style.transition = "transform 0.45s ease"; // Smooth animation
        sliderList.style.transform = `translateX(-${position}px)`;
        updateButtons();
      });

      // Recalculate and reinitialize on resize
      window.addEventListener("resize", () => {
        const previousContainerWidth = containerWidth;
        calculateVisibleItems();
        if (containerWidth !== previousContainerWidth) {
          initialize();
        }
      });

      // Initialize the slider
      initialize();
    }

    initializeSlider();
  }

  // Set up multiple sliders by defining their respective selectors
  const sliders = [
    {
      container: ".mrs-review-5-2",
      prevButton: ".mrs-review-5-1-prev",
      nextButton: ".mrs-review-5-1-next",
    },
    {
      container: ".another-slider-class",
      prevButton: ".another-prev-button-class",
      nextButton: ".another-next-button-class",
    },
    // Add more slider configurations here as needed
  ];

  sliders.forEach((slider) =>
    setupResponsiveSwipeSlider(slider.container, slider.prevButton, slider.nextButton)
  );
}); */