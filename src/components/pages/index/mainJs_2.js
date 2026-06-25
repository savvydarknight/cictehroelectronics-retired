document.addEventListener("DOMContentLoaded", () => {
  const MAX_RETRIES = 5;
  const RETRY_DELAY = 1000;

  const replaceBreadcrumbs = (retries = 0) => {
    const breadcrumbSpans = document.querySelectorAll(".bread__crumbs span");

    if (breadcrumbSpans.length > 0) {
      breadcrumbSpans.forEach(span => {
        span.textContent = ">";
      });
      console.log("Breadcrumbs updated successfully!");
    } else {
      if (retries < MAX_RETRIES) {
        console.log(`Retrying... (${retries + 1})`);
        setTimeout(() => replaceBreadcrumbs(retries + 1), RETRY_DELAY);
      } else {
        console.log("Failed to update breadcrumbs after multiple retries.");
      }
    }
  };

  function setHTMLTexts(retries = 500) {
    const searchButton = document.querySelector('.search-button');
    const fullScreenCloseModal = document.querySelector('.close-modal');

    if (!searchButton || !fullScreenCloseModal) {
      if (retries > 0) {
        setTimeout(() => setHTMLTexts(retries - 1), 100); // Retry after 100ms
      } else {
        console.error("Required elements not found after 500 retries.");
      }
      return;
    }

    // Add the title attribute and SVG for the search button
    searchButton.setAttribute('title', 'View in full screen mode');
    searchButton.innerHTML = `<svg viewBox="0 0 64 64" stroke-width="3" stroke="#000000" fill="none"><polyline points="7.49 26 7.49 7.5 25.99 7.5"></polyline><polyline points="56.51 26 56.51 7.5 38.01 7.5"></polyline><polyline points="7.53 38 7.53 56.5 26.02 56.5"></polyline><polyline points="56.51 38 56.51 56.5 38.01 56.5"></polyline></svg>`;
    console.log("Search button title set successfully.");

    // Add the title attribute and SVG for the close modal button
    fullScreenCloseModal.setAttribute('title', 'Exit full screen modal (Esc)');
    fullScreenCloseModal.innerHTML = `<svg viewBox="0 0 24 24" fill="#000000"><path d="M16 8h6v1h-7V2h1zM2 16h6v6h1v-7H2zm13 6h1v-6h6v-1h-7zM8 8H2v1h7V2H8z"></path><path fill="none" d="M0 0h24v24H0z"></path></svg>`;
    console.log("Close modal title set successfully.");
  }

  function updateText(retries = 0) {
    const breadcrumbP = document.querySelector(".bread__crumbs__item__holder p");
    const itemTitle = document.querySelector('.item__title p');
    const detailsParagraph = document.querySelector('.p_i_t_c_t p');

    if (itemTitle && detailsParagraph && breadcrumbP) {
      const itemText = itemTitle.textContent.trim();
      detailsParagraph.textContent = `${itemText} Detailed Features`;
      breadcrumbP.textContent = `${itemText}`;
      console.log('Text updated:', detailsParagraph.textContent); // For debugging
      console.log('Text updated:', breadcrumbP.textContent); // For debugging
    } else if (retries < MAX_RETRIES) {
      retries++;
      console.log(`Retrying... (${retries}/${MAX_RETRIES})`); // For debugging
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

  function setupResponsiveSwipeSlider(sliderContainer, prevButton, nextButton) {
    const sliderList = sliderContainer.querySelector(".mrs-review-5-2-inn");
    const images = sliderList.querySelectorAll("img");
    let itemWidth = images[0]?.offsetWidth + 15 || 250; // Default width if not loaded
    let containerWidth = sliderContainer.offsetWidth;
    let position = 0;
    let isSwiping = false;
    let startX = 0;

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

  // Handle all sliders on the page
  const sliders = document.querySelectorAll(".mrs-review-5-2"); // All slider containers
  sliders.forEach((sliderContainer) => {
    const prevButton = sliderContainer.parentElement.querySelector(".mrs-review-5-1-prev");
    const nextButton = sliderContainer.parentElement.querySelector(".mrs-review-5-1-next");
    setupResponsiveSwipeSlider(sliderContainer, prevButton, nextButton);
  });
});

document.addEventListener("DOMContentLoaded", () => {

  // Delivery Info Expandable
  const deliveryInfoSeeMore = () => {
    const deliveryInfo = document.querySelector(".deliveryInfoWrapper01Text");
    const seeMoreLink = deliveryInfo.querySelector(".seeMore");
    const seeLessLink = document.createElement("a");

    seeLessLink.href = "#";
    seeLessLink.className = "seeLess";
    seeLessLink.textContent = "see less";

    // Add 'see less' link dynamically
    deliveryInfo.querySelector(".toggleLink").appendChild(seeLessLink);

    // Toggle expanded state
    const toggleContent = (event) => {
      event.preventDefault();
      deliveryInfo.classList.toggle("expanded");
    };

    // Add event listeners
    seeMoreLink.addEventListener("click", toggleContent);
    seeLessLink.addEventListener("click", toggleContent);
  };

  // Reviews SVG Dropdown
  const initializeReviewsDropdown = () => {
    const maxRetries = 10; // Maximum retries to find or create elements
    let attempts = 0;

    const initializeClickEffect = () => {
      const iconElement = document.querySelector(".SRSvg02");
      const dropdownElement = document.querySelector(".SRSvg02_02");

      if (!iconElement || !dropdownElement) {
        if (attempts < maxRetries) {
          attempts++;
          setTimeout(initializeClickEffect, 500); // Retry after 500ms
        } else {
          console.warn("Failed to find .SRSvg02 or .SRSvg02_02 after multiple attempts.");
        }
        return;
      }

      const ensureMenuOverlay = () => {
        let menuOverlay = document.querySelector(".menu-overlay");

        if (!menuOverlay && attempts < maxRetries) {
          menuOverlay = document.createElement("div");
          menuOverlay.className = "menu-overlay";
          document.body.appendChild(menuOverlay);
          attempts++;
        }

        return menuOverlay;
      };

      const showDropdown = () => {
        dropdownElement.style.display = "block";
        dropdownElement.style.opacity = "1";
        dropdownElement.style.visibility = "visible";
        dropdownElement.classList.add("active");

        if (window.innerWidth <= 768) { // Only for mobile layout
          const menuOverlay = ensureMenuOverlay();
          if (menuOverlay) {
            menuOverlay.classList.add("menu-overlay-active");
          }
        }
      };

      const hideDropdown = () => {
        dropdownElement.style.opacity = "0";
        dropdownElement.style.visibility = "hidden";
        dropdownElement.classList.remove("active");
        setTimeout(() => {
          dropdownElement.style.display = "none";
        }, 500);

        if (window.innerWidth <= 768) { // Only for mobile layout
          const menuOverlay = document.querySelector(".menu-overlay");
          if (menuOverlay) {
            menuOverlay.classList.remove("menu-overlay-active");
          }
        }
      };

      iconElement.addEventListener("click", (event) => {
        event.stopPropagation();
        const isDropdownVisible = dropdownElement.style.display === "block";
        if (isDropdownVisible) {
          hideDropdown();
        } else {
          showDropdown();
        }
      });

      dropdownElement.addEventListener("click", (event) => {
        event.stopPropagation();
      });

      document.addEventListener("click", (event) => {
        if (
          dropdownElement.style.display === "block" &&
          event.target !== iconElement &&
          !dropdownElement.contains(event.target)
        ) {
          hideDropdown();
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && dropdownElement.style.display === "block") {
          hideDropdown();
        }
      });
    };

    initializeClickEffect();
  };

  // Product Available Options Expander
  const initializeProductExpander = () => {

    if (window.innerWidth > 768) {
      return; // Do not initialize for non-mobile layouts
    } else {

      const maxRetries = 10; // Maximum retries to find or create elements
      let attempts = 0;

      const initializeClickEffect = () => {
        const iconElement = document.querySelector(".SRSvg02");
        const dropdownElement = document.querySelector(".SRSvg02_02");
        const minXlsElement = document.querySelector(".MinXls");
        const addToCartToggler = document.querySelector(".addToCartToggler01");

        if (!iconElement || !dropdownElement || !minXlsElement || !addToCartToggler) {
          if (attempts < maxRetries) {
            attempts++;
            setTimeout(initializeClickEffect, 500); // Retry after 500ms
          } else {
            console.warn("Failed to find necessary elements after multiple attempts.");
          }
          return;
        }

        const ensureMenuOverlay = () => {
          let menuOverlay = document.querySelector(".menu-overlay02");

          if (!menuOverlay && attempts < maxRetries) {
            menuOverlay = document.createElement("div");
            menuOverlay.className = "menu-overlay02";
            document.body.appendChild(menuOverlay);
            attempts++;
          }

          return menuOverlay;
        };

        const showMinXls = () => {
          addToCartToggler.classList.add("active");

          minXlsElement.classList.add("active");
          minXlsElement.style.display = "block";
          minXlsElement.style.opacity = "1";
          minXlsElement.style.visibility = "visible";

          const menuOverlay = ensureMenuOverlay();
          if (menuOverlay) {
            menuOverlay.classList.add("menu-overlay02-active");
          }
        };

        const hideMinXls = () => {
          addToCartToggler.classList.remove("active");

          minXlsElement.classList.remove("active");
          minXlsElement.style.opacity = "0";
          minXlsElement.style.visibility = "hidden";
          setTimeout(() => {
            minXlsElement.style.display = "none";
          }, 50);

          const menuOverlay = document.querySelector(".menu-overlay02");
          if (menuOverlay) {
            menuOverlay.classList.remove("menu-overlay02-active");
          }
        };

        addToCartToggler.addEventListener("click", (event) => {
          event.stopPropagation();
          const isActive = minXlsElement.classList.contains("active");
          if (isActive) {
            hideMinXls();
          } else {
            showMinXls();
          }
        });

        document.addEventListener("click", (event) => {
          if (
            minXlsElement.classList.contains("active") &&
            event.target !== addToCartToggler &&
            !minXlsElement.contains(event.target)
          ) {
            hideMinXls();
          }
        });

        document.addEventListener("keydown", (event) => {
          if (event.key === "Escape" && minXlsElement.classList.contains("active")) {
            hideMinXls();
          }
        });
      };

      initializeClickEffect();

    }

  };

  // Initialize scripts
  deliveryInfoSeeMore();
  initializeReviewsDropdown();
  initializeProductExpander();
});
