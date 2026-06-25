"use strict";

document.addEventListener("DOMContentLoaded", function () {
  console.log("Script initialized");

  function importSection(classSelector, elementId) {
    var retries,
        response,
        html,
        parser,
        doc,
        section,
        _args = arguments;
    return regeneratorRuntime.async(function importSection$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            retries = _args.length > 2 && _args[2] !== undefined ? _args[2] : 50;
            _context.prev = 1;
            _context.next = 4;
            return regeneratorRuntime.awrap(fetch("/index.html"));

          case 4:
            response = _context.sent;

            if (response.ok) {
              _context.next = 7;
              break;
            }

            throw new Error("HTTP error! Status: ".concat(response.status));

          case 7:
            _context.next = 9;
            return regeneratorRuntime.awrap(response.text());

          case 9:
            html = _context.sent;
            parser = new DOMParser();
            doc = parser.parseFromString(html, "text/html");
            section = doc.querySelector(classSelector);

            if (!section) {
              _context.next = 18;
              break;
            }

            document.getElementById(elementId).innerHTML = section.innerHTML;
            console.log("Section '".concat(elementId, "' imported successfully"));
            _context.next = 19;
            break;

          case 18:
            throw new Error("Section '".concat(classSelector, "' not found in the imported HTML"));

          case 19:
            _context.next = 25;
            break;

          case 21:
            _context.prev = 21;
            _context.t0 = _context["catch"](1);
            console.error("Error importing section '".concat(elementId, "':"), _context.t0);

            if (retries > 0) {
              /* console.warn(`Retrying... (${retries} attempts left)`); */
              setTimeout(function () {
                return importSection(classSelector, elementId, retries - 1);
              }, 500);
            } else {
              console.error("Failed to import section '".concat(elementId, "' after multiple attempts."));
            }

          case 25:
          case "end":
            return _context.stop();
        }
      }
    }, null, null, [[1, 21]]);
  } // Sequentially load all sections


  function loadAllSections() {
    return regeneratorRuntime.async(function loadAllSections$(_context2) {
      while (1) {
        switch (_context2.prev = _context2.next) {
          case 0:
            _context2.next = 2;
            return regeneratorRuntime.awrap(importSection(".header_", "header"));

          case 2:
            _context2.next = 4;
            return regeneratorRuntime.awrap(importSection(".side__cart", "side__cart"));

          case 4:
            _context2.next = 6;
            return regeneratorRuntime.awrap(importSection(".side__menu", "side__menu"));

          case 6:
            _context2.next = 8;
            return regeneratorRuntime.awrap(importSection(".footer", "footer"));

          case 8:
            _context2.next = 10;
            return regeneratorRuntime.awrap(importSection(".back-top-btn", "backTopBtn"));

          case 10:
            _context2.next = 12;
            return regeneratorRuntime.awrap(importSection(".added_to_cart_toast", "added_to_cart_toast"));

          case 12:
          case "end":
            return _context2.stop();
        }
      }
    });
  } // Begin loading all sections


  loadAllSections(); // Footer expandable behavior

  function setupExpandableSections() {
    if (window.innerWidth >= 800) return; // Only apply below 800px

    var headings = document.querySelectorAll('.other-columns h3');

    if (headings.length === 0) {
      console.warn("No headings found. Waiting for content to load...");
      return; // Exit if no headings found
    } // Add event listeners


    headings.forEach(function (heading) {
      if (!heading.dataset.expandableSet) {
        heading.dataset.expandableSet = "true"; // Mark as initialized

        heading.addEventListener("click", function () {
          var list = heading.nextElementSibling; // Get the next sibling

          if (list && list.classList.contains("rrrtcd")) {
            // Check if expanded
            if (list.classList.contains("expanded")) {
              // Collapse: Set max-height to 0
              list.style.maxHeight = "0";
            } else {
              // Expand: Dynamically calculate and set max-height
              list.style.maxHeight = "".concat(list.scrollHeight, "px");
            } // Toggle the expanded class


            list.classList.toggle("expanded");
            heading.classList.toggle("expanded"); // Add this line to toggle class on <h3>
          } else {
            console.warn("List not found or doesn't have the 'rrrtcd' class for heading \"".concat(heading.textContent, "\"."));
          }
        });
      }
    });
  } // Function to observe DOM changes and reapply setupExpandableSections


  function observeDOMChanges() {
    var observer = new MutationObserver(function () {
      console.log("DOM change detected. Reinitializing expandable sections...");
      setupExpandableSections(); // Reapply when DOM changes are detected
    });
    observer.observe(document.body, {
      childList: true,
      // Monitor addition/removal of child nodes
      subtree: true // Monitor entire subtree, not just immediate children

    });
    console.log("MutationObserver is now monitoring DOM changes.");
  } // Wait for DOM to be fully loaded before initializing


  document.addEventListener("DOMContentLoaded", function () {
    setupExpandableSections();
    observeDOMChanges(); // Start observing DOM changes
  }); // Listen for resize events and reinitialize

  var resizeTimeout;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function () {
      return setupExpandableSections();
    }, 300); // Debounce resize events
  }); // Fail-safe: Retry setup after import

  var retryCount = 0;

  function retrySetupOnDynamicImport() {
    var headings = document.querySelectorAll('.other-columns h3');

    if (headings.length === 0 && retryCount < 10) {
      retryCount++;
      console.log("Retrying setup... (".concat(retryCount, ")"));
      setTimeout(retrySetupOnDynamicImport, 500); // Retry every 500ms
    } else if (headings.length > 0) {
      console.log("Dynamic content detected. Initializing expandable sections...");
      setupExpandableSections();
    }
  } // Call fail-safe retry


  retrySetupOnDynamicImport(); // Lazy loading images with IntersectionObserver

  var initializeLazyLoading = function initializeLazyLoading() {
    var lazyImages = document.querySelectorAll(".lazy-image");
    var observer = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var img = entry.target;
          var placeholder = img.previousElementSibling; // Start loading the actual image

          img.src = img.dataset.src;

          img.onload = function () {
            img.style.opacity = 1; // Fade in the image
            // Fade out placeholder and remove it

            if (placeholder) {
              placeholder.style.transition = "opacity 0.3s ease";
              placeholder.style.opacity = 0;
              setTimeout(function () {
                return placeholder.remove();
              }, 300); // Remove placeholder
              // Optional: Hide container's overflow after image loads

              var container = img.closest(".image-container");

              if (container) {
                container.style.overflow = "hidden";
              }
            }
          };

          img.onerror = function () {
            console.error("Failed to load image:", img.src);
          };

          observer.unobserve(img); // Stop observing
        }
      });
    });
    lazyImages.forEach(function (image) {
      observer.observe(image);
    });
  };

  initializeLazyLoading(); // Update footer year with retry for dynamically loaded footer

  var updateFooterYear = function updateFooterYear() {
    var yearElement = document.getElementById("year");

    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
      console.log("Footer year updated successfully");
      return true;
    }

    return false;
  };

  if (!updateFooterYear()) {
    var observer = new MutationObserver(function (mutations, obs) {
      if (updateFooterYear()) {
        obs.disconnect();
      }
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  } // Retry function definition with delay and attempt limit


  var retryAction = function retryAction(action) {
    var maxRetries = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 3;
    var delay = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 500;
    var attempts = 0;

    var execute = function execute() {
      if (attempts < maxRetries) {
        attempts++;
        setTimeout(function () {
          if (!action()) {
            execute(); // Retry if the action returns false
          }
        }, delay);
      } else {
        console.warn("Max retries reached. Could not initialize item count functionality.");
      }
    };

    execute();
  }; // Improved item count functionality with accurate increment/decrement


  var initializeItemCount = function initializeItemCount() {
    var decrementButton = document.querySelector(".decrement");
    var incrementButton = document.querySelector(".increment");
    var countInput = document.querySelector(".count");
    var count = 1;
    retryAction(function () {
      // Ensure buttons and input field exist before proceeding
      if (!decrementButton || !incrementButton || !countInput) {
        /* console.warn("Item count elements not found; skipping item count functionality"); */
        return false;
      }

      var updateCountDisplay = function updateCountDisplay(newCount) {
        count = Math.max(1, Math.min(newCount, 10)); // Clamp count between 1 and 10

        countInput.value = count;
        updateButtonStates();
      };

      var updateButtonStates = function updateButtonStates() {
        decrementButton.disabled = count <= 1;
        incrementButton.disabled = count >= 10;
        decrementButton.style.cursor = count <= 1 ? "not-allowed" : "pointer";
        incrementButton.style.cursor = count >= 10 ? "not-allowed" : "pointer";
      };

      decrementButton.addEventListener("click", function () {
        if (count > 1) updateCountDisplay(count - 1);
        confirmAction("Decrement"); // Confirmation after action
      });
      incrementButton.addEventListener("click", function () {
        if (count < 10) updateCountDisplay(count + 1);
        confirmAction("Increment"); // Confirmation after action
      });
      countInput.addEventListener("input", function () {
        var userInput = parseInt(countInput.value, 10);

        if (countInput.value === "") {
          updateCountDisplay(1);
        } else if (isNaN(userInput) || userInput < 1) {
          updateCountDisplay(1);
        } else if (userInput > 10) {
          updateCountDisplay(10);
        } else {
          updateCountDisplay(userInput);
        }
      });
      countInput.addEventListener("blur", function () {
        if (countInput.value === "") {
          updateCountDisplay(1);
        }
      });
      updateCountDisplay(count); // Set initial count display

      return true;
    }, 25);
  }; // Confirmation function for increment/decrement action


  var confirmAction = function confirmAction(action) {
    console.log("".concat(action, " action confirmed.")); // Optionally, show a UI message for confirmation

    var confirmationMessage = document.createElement("div");
    confirmationMessage.textContent = "".concat(action, " action confirmed!");
    Object.assign(confirmationMessage.style, {
      position: "fixed",
      top: "10px",
      right: "50%",
      padding: "10px",
      backgroundColor: "#4CAF50",
      color: "white",
      zIndex: "2000",
      opacity: "1",
      borderRadius: "5px",
      transform: "translateX(50%)",
      transition: "opacity 0.2s ease-out",
      visibility: "hidden"
    });
    document.body.appendChild(confirmationMessage);
    setTimeout(function () {
      confirmationMessage.style.opacity = "0";
      setTimeout(function () {
        return confirmationMessage.remove();
      }, 500);
    }, 2000);
  };

  initializeItemCount();
});