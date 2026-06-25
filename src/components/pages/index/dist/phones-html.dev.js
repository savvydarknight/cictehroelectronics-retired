"use strict";

/* document.addEventListener("DOMContentLoaded", () => {
    // Main elements for the product display
    const mainProductImage = document.querySelector(".image__slider__section img");
    const colorButtons = document.querySelectorAll(".color__options__buttons button");
    const storageButtons = document.querySelectorAll(".storage__options__buttons button");
    const galleryImages = document.querySelectorAll(".image__galley ol img");
    const colorChosenElement = document.querySelector(".color-option-chosen");
    const storageChosenElement = document.querySelector(".storage-option-chosen");

    // Helper function: Activate the specified color and gallery image by index
    const setActiveByIndex = (index) => {
        colorButtons.forEach(btn => btn.classList.remove("active"));
        galleryImages.forEach(img => img.classList.remove("active"));

        if (colorButtons[index]) colorButtons[index].classList.add("active");
        if (galleryImages[index]) {
            galleryImages[index].classList.add("active");
            if (mainProductImage) mainProductImage.src = galleryImages[index].dataset.src || galleryImages[index].src;
        }
        updateButtonTitles(); // Update titles after changing active states
    };

    // Initialize default selections
    const initializeSelections = () => {
        setActiveByIndex(0);
        if (colorButtons[0]) {
            colorButtons[0].classList.add("active");
            colorButtons[0].title = `${colorButtons[0].textContent} selected by default`;
            if (colorChosenElement) colorChosenElement.textContent = colorButtons[0].textContent;
        }

        const defaultStorageButton = Array.from(storageButtons).find(button => button.classList.contains("active")) || storageButtons[0];
        if (defaultStorageButton) {
            defaultStorageButton.classList.add("active");
            if (storageChosenElement) storageChosenElement.textContent = defaultStorageButton.textContent;
            defaultStorageButton.title = `${defaultStorageButton.textContent} selected by default`;
        }
        updateButtonTitles(); // Ensure titles are set correctly on initialization
    };

    // Update display text for selected color and storage
    const updateChosenDisplay = () => {
        const activeColorButton = document.querySelector(".color__options__buttons button.active");
        const activeStorageButton = document.querySelector(".storage__options__buttons button.active");

        if (activeColorButton && colorChosenElement) {
            colorChosenElement.textContent = activeColorButton.textContent.trim();
        }
        if (activeStorageButton && storageChosenElement) {
            storageChosenElement.textContent = activeStorageButton.textContent.trim() + 'GB';
        }
    };

    // Dynamically update button titles based on active state
    const updateButtonTitles = () => {
        colorButtons.forEach(button => {
            button.title = button.classList.contains("active")
                ? `${button.textContent} currently selected`
                : `Select color: ${button.textContent}`;
        });
        storageButtons.forEach(button => {
            button.title = button.classList.contains("active")
                ? `${button.textContent} currently selected`
                : `Select storage: ${button.textContent}`;
        });
    };

    // Event listener for color selection
    colorButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
            colorButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            setActiveByIndex(index);
            updateChosenDisplay();
        });
    });

    // Event listener for storage selection
    storageButtons.forEach(button => {
        button.addEventListener("click", () => {
            storageButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            updateChosenDisplay();
            updateButtonTitles();
        });
    });

    // Event listener for gallery image selection
    galleryImages.forEach((image, index) => {
        image.addEventListener("click", () => setActiveByIndex(index));
        image.addEventListener("mouseover", () => setActiveByIndex(index));
    });

    // Initialize selections and update display once on page load
    initializeSelections();
    updateChosenDisplay();
});
 */
document.addEventListener("DOMContentLoaded", function () {
  var galleryImages = document.querySelectorAll(".image__galley ol img");
  var sliderSection = document.querySelector(".xYmDf");
  var isMobile = window.matchMedia("(max-width: 768px)").matches; // Max retries before giving up

  var MAX_RETRIES = 5;
  var RETRY_DELAY = 1000; // Retry delay in ms (1 second)
  // PC Behavior: Update slider on gallery click

  var updatePCSlider = function updatePCSlider() {
    var colorButtons = document.querySelectorAll(".color__options__buttons button");

    var updateSlider = function updateSlider(image, index) {
      galleryImages.forEach(function (img) {
        return img.classList.remove("active");
      });
      colorButtons.forEach(function (btn) {
        return btn.classList.remove("active");
      });
      image.classList.add("active");

      if (colorButtons[index]) {
        colorButtons[index].classList.add("active");
      } // Update the main slider image


      sliderSection.innerHTML = ""; // Clear previous image

      var imgClone = image.cloneNode(true); // Lazy load: Set `src` from `data-src` for the slider image

      if (imgClone.dataset.src) {
        imgClone.src = imgClone.dataset.src;

        imgClone.onload = function () {
          return imgClone.style.opacity = 1;
        };

        imgClone.onload = function () {
          return imgClone.style.transition = "opacity 0.3s ease";
        };
      }

      imgClone.classList.add("image__slider__image");
      sliderSection.appendChild(imgClone);
      initializeZoomFunctionality();
    };

    var initializeSlider = function initializeSlider() {
      updateSlider(galleryImages[0], 0); // Display the first image and sync the first button
    }; // Add event listeners to gallery images


    galleryImages.forEach(function (image, index) {
      image.addEventListener("click", function () {
        return updateSlider(image, index);
      });
      image.addEventListener("mouseover", function () {
        updateSlider(image, index);
      });
    }); // Add event listeners to color buttons

    colorButtons.forEach(function (button, index) {
      button.addEventListener("click", function () {
        if (galleryImages[index]) {
          updateSlider(galleryImages[index], index);
        }
      });
    }); // Initialize the slider on page load

    initializeSlider();
  };

  var initializeZoomFunctionality = function initializeZoomFunctionality() {
    var sliderImageContainer = document.querySelector(".image__slider__section");
    var zoomedIn = false;

    var toggleZoom = function toggleZoom(e) {
      var img = sliderImageContainer.querySelector(".image__slider__image");
      if (!img) return;

      if (zoomedIn) {
        // Smoothly reset transformOrigin BEFORE zooming out
        img.style.transition = "transform 0.3s ease";
        img.style.transform = "scale(1)";
        sliderImageContainer.removeEventListener("mousemove", moveZoom);
      } else {
        img.style.transition = "transform 0.3s ease";
        img.style.transform = "scale(1.55)";
        updateZoomPosition(e, img); // Immediately position on click

        sliderImageContainer.addEventListener("mousemove", moveZoom);
      }

      zoomedIn = !zoomedIn;
      img.style.cursor = zoomedIn ? "zoom-out" : "zoom-in";
    };

    var updateZoomPosition = function updateZoomPosition(e, img) {
      var rect = img.getBoundingClientRect();
      var xPercent = (e.clientX - rect.left) / rect.width * 100;
      var yPercent = (e.clientY - rect.top) / rect.height * 100;
      img.style.transformOrigin = "".concat(xPercent, "% ").concat(yPercent, "%");
    };

    var moveZoom = function moveZoom(e) {
      var img = sliderImageContainer.querySelector(".image__slider__image");
      if (!img || !zoomedIn) return;
      updateZoomPosition(e, img);
    };

    var resetZoom = function resetZoom() {
      if (zoomedIn) toggleZoom(); // Exit zoom mode
    };

    sliderImageContainer.addEventListener("click", toggleZoom);
    sliderImageContainer.addEventListener("mouseleave", resetZoom);
  }; // Mobile Behavior: Load all images into the slider


  var updateMobileSlider = function updateMobileSlider() {
    lazyLoadGalleryImages(); // Initialize lazy loading for gallery images

    galleryImages.forEach(function (image) {
      var imgClone = image.cloneNode(true);
      imgClone.classList.add("image__slider__image"); // Set a placeholder `src` to avoid loading issues

      imgClone.setAttribute("src", "placeholder.jpg"); // Set the `data-src` for lazy loading

      imgClone.setAttribute("data-src", image.getAttribute("data-src"));
      sliderSection.appendChild(imgClone);
    }); // Lazy load images with retry logic

    var lazyLoadImages = function lazyLoadImages() {
      var images = sliderSection.querySelectorAll("img");
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var img = entry.target;

            if (img.dataset.src) {
              loadImageWithRetry(img, 0);
              observer.unobserve(img);
            }
          }
        });
      });
      images.forEach(function (img) {
        return observer.observe(img);
      });
    };

    lazyLoadImages(); // Active button syncing based on snapped image

    var syncActiveButton = function syncActiveButton() {
      var sliderImages = sliderSection.querySelectorAll(".image__slider__image");
      var colorButtons = document.querySelectorAll(".color__options__buttons button");
      var galleryImages = document.querySelectorAll(".image__galley ol img");
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var index = Array.from(sliderImages).indexOf(entry.target); // Sync active button with the visible slider image

            colorButtons.forEach(function (btn) {
              return btn.classList.remove("active");
            });

            if (colorButtons[index]) {
              colorButtons[index].classList.add("active");
            } // Sync active gallery image


            galleryImages.forEach(function (img) {
              return img.classList.remove("active");
            });

            if (galleryImages[index]) {
              galleryImages[index].classList.add("active");
            }
          }
        });
      }, {
        threshold: 0.6
      } // Trigger observer when 60% of the image is visible
      );
      sliderImages.forEach(function (img) {
        return observer.observe(img);
      });
    }; // Ensure the first image and button are active on page load


    var initializeMobileState = function initializeMobileState() {
      var colorButtons = document.querySelectorAll(".color__options__buttons button");
      var firstImage = sliderSection.querySelector(".image__slider__image"); // Ensure the first image is in view and active

      if (firstImage) {
        firstImage.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center"
        });
        firstImage.classList.add("active"); // Add active state to the first image
      } // Validate and set the first button as active


      if (colorButtons.length > 0) {
        colorButtons.forEach(function (btn) {
          return btn.classList.remove("active");
        });
        var firstButton = colorButtons[0];

        if (firstButton) {
          firstButton.classList.add("active");
        }
      }
    }; // Initialize the default state and set up syncing


    initializeMobileState();
    syncActiveButton();
  }; // Load images with retries


  var loadImageWithRetry = function loadImageWithRetry(img, retryCount) {
    var src = img.dataset.src;

    var retry = function retry() {
      if (retryCount < MAX_RETRIES) {
        setTimeout(function () {
          img.src = src;

          img.onload = function () {
            img.style.opacity = 1;
            console.log("Image loaded successfully after ".concat(retryCount + 1, " attempt(s)"));
          };

          img.onerror = function () {
            console.log("Image failed to load. Retrying... (".concat(retryCount + 1, ")"));
            loadImageWithRetry(img, retryCount + 1);
          };
        }, RETRY_DELAY);
      } else {
        console.log("Image failed to load after ".concat(MAX_RETRIES, " attempts."));
      }
    };

    retry();
  };

  var lazyLoadGalleryImages = function lazyLoadGalleryImages() {
    var galleryImages = document.querySelectorAll(".image__galley img");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var img = entry.target; // Set `src` from `data-src` when the image is in view

          if (img.dataset.src) {
            img.src = img.dataset.src;

            img.onload = function () {
              img.classList.add("loaded"); // Optional: Add a `loaded` class for effects
            };

            observer.unobserve(img); // Stop observing once the image is loaded
          }
        }
      });
    });
    galleryImages.forEach(function (img) {
      return observer.observe(img);
    });
  }; // Switch functionality based on viewport size


  if (isMobile) {
    updateMobileSlider();
  } else {
    updatePCSlider();
  } // Handle viewport resizing


  window.addEventListener("resize", function () {
    var isNowMobile = window.matchMedia("(max-width: 768px)").matches;

    if (isNowMobile && !sliderSection.hasChildNodes()) {
      updateMobileSlider();
    } else if (!isNowMobile) {
      sliderSection.innerHTML = ""; // Clear the slider for PC behavior

      updatePCSlider();
    }
  });
});