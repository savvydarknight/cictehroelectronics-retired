document.addEventListener("DOMContentLoaded", () => {
  console.log("Script initialized");

  async function importSection(classSelector, elementId, retries = 50) {
    try {
      const response = await fetch("/index.html");
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

      const html = await response.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, "text/html");
      const section = doc.querySelector(classSelector);

      if (section) {
        document.getElementById(elementId).innerHTML = section.innerHTML;
        console.log(`Section '${elementId}' imported successfully`);
      } else {
        throw new Error(`Section '${classSelector}' not found in the imported HTML`);
      }
    } catch (error) {
      console.error(`Error importing section '${elementId}':`, error);
      if (retries > 0) {
        /* console.warn(`Retrying... (${retries} attempts left)`); */
        setTimeout(() => importSection(classSelector, elementId, retries - 1), 500);
      } else {
        console.error(`Failed to import section '${elementId}' after multiple attempts.`);
      }
    }
  }

  // Sequentially load all sections
  async function loadAllSections() {
    await importSection(".header_", "header");
    await importSection(".side__cart", "side__cart");
    await importSection(".side__menu", "side__menu");
    await importSection(".footer", "footer");
    await importSection(".back-top-btn", "backTopBtn");
    await importSection(".added_to_cart_toast", "added_to_cart_toast");
  }

  // Begin loading all sections
  loadAllSections();







  // Footer expandable behavior
  function setupExpandableSections() {
    if (window.innerWidth >= 800) return; // Only apply below 800px

    const headings = document.querySelectorAll('.other-columns h3');

    if (headings.length === 0) {
      console.warn("No headings found. Waiting for content to load...");
      return; // Exit if no headings found
    }

    // Add event listeners
    headings.forEach((heading) => {
      if (!heading.dataset.expandableSet) {
        heading.dataset.expandableSet = "true"; // Mark as initialized
        heading.addEventListener("click", () => {
          const list = heading.nextElementSibling; // Get the next sibling
          if (list && list.classList.contains("rrrtcd")) {
            // Check if expanded
            if (list.classList.contains("expanded")) {
              // Collapse: Set max-height to 0
              list.style.maxHeight = "0";
            } else {
              // Expand: Dynamically calculate and set max-height
              list.style.maxHeight = `${list.scrollHeight}px`;
            }

            // Toggle the expanded class
            list.classList.toggle("expanded");
            heading.classList.toggle("expanded"); // Add this line to toggle class on <h3>
          } else {
            console.warn(
              `List not found or doesn't have the 'rrrtcd' class for heading "${heading.textContent}".`
            );
          }
        });
      }
    });
  }

  // Function to observe DOM changes and reapply setupExpandableSections
  function observeDOMChanges() {
    const observer = new MutationObserver(() => {
      console.log("DOM change detected. Reinitializing expandable sections...");
      setupExpandableSections(); // Reapply when DOM changes are detected
    });

    observer.observe(document.body, {
      childList: true, // Monitor addition/removal of child nodes
      subtree: true, // Monitor entire subtree, not just immediate children
    });

    console.log("MutationObserver is now monitoring DOM changes.");
  }

  // Wait for DOM to be fully loaded before initializing
  document.addEventListener("DOMContentLoaded", () => {
    setupExpandableSections();
    observeDOMChanges(); // Start observing DOM changes
  });

  // Listen for resize events and reinitialize
  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => setupExpandableSections(), 300); // Debounce resize events
  });

  // Fail-safe: Retry setup after import
  let retryCount = 0;
  function retrySetupOnDynamicImport() {
    const headings = document.querySelectorAll('.other-columns h3');
    if (headings.length === 0 && retryCount < 10) {
      retryCount++;
      console.log(`Retrying setup... (${retryCount})`);
      setTimeout(retrySetupOnDynamicImport, 500); // Retry every 500ms
    } else if (headings.length > 0) {
      console.log("Dynamic content detected. Initializing expandable sections...");
      setupExpandableSections();
    }
  }

  // Call fail-safe retry
  retrySetupOnDynamicImport();








  // Lazy loading images with IntersectionObserver
  const initializeLazyLoading = () => {
    const lazyImages = document.querySelectorAll(".lazy-image");

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          const placeholder = img.previousElementSibling;

          // Start loading the actual image
          img.src = img.dataset.src;

          img.onload = function () {
            img.style.opacity = 1; // Fade in the image

            // Fade out placeholder and remove it
            if (placeholder) {
              placeholder.style.transition = "opacity 0.3s ease";
              placeholder.style.opacity = 0;
              setTimeout(() => placeholder.remove(), 300); // Remove placeholder

              // Optional: Hide container's overflow after image loads
              const container = img.closest(".image-container");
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

    lazyImages.forEach((image) => {
      observer.observe(image);
    });
  };
  initializeLazyLoading();


  // Update footer year with retry for dynamically loaded footer
  const updateFooterYear = () => {
    const yearElement = document.getElementById("year");
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
      console.log("Footer year updated successfully");
      return true;
    }
    return false;
  };

  if (!updateFooterYear()) {
    const observer = new MutationObserver((mutations, obs) => {
      if (updateFooterYear()) {
        obs.disconnect();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }



  // Retry function definition with delay and attempt limit
  const retryAction = (action, maxRetries = 3, delay = 500) => {
    let attempts = 0;

    const execute = () => {
      if (attempts < maxRetries) {
        attempts++;
        setTimeout(() => {
          if (!action()) {
            execute(); // Retry if the action returns false
          }
        }, delay);
      } else {
        console.warn("Max retries reached. Could not initialize item count functionality.");
      }
    };

    execute();
  };

  // Improved item count functionality with accurate increment/decrement
  const initializeItemCount = () => {
    const decrementButton = document.querySelector(".decrement");
    const incrementButton = document.querySelector(".increment");
    const countInput = document.querySelector(".count");
    let count = 1;

    retryAction(() => {
      // Ensure buttons and input field exist before proceeding
      if (!decrementButton || !incrementButton || !countInput) {
        /* console.warn("Item count elements not found; skipping item count functionality"); */
        return false;
      }

      const updateCountDisplay = (newCount) => {
        count = Math.max(1, Math.min(newCount, 10)); // Clamp count between 1 and 10
        countInput.value = count;
        updateButtonStates();
      };

      const updateButtonStates = () => {
        decrementButton.disabled = count <= 1;
        incrementButton.disabled = count >= 10;
        decrementButton.style.cursor = count <= 1 ? "not-allowed" : "pointer";
        incrementButton.style.cursor = count >= 10 ? "not-allowed" : "pointer";
      };

      decrementButton.addEventListener("click", () => {
        if (count > 1) updateCountDisplay(count - 1);
        confirmAction("Decrement"); // Confirmation after action
      });

      incrementButton.addEventListener("click", () => {
        if (count < 10) updateCountDisplay(count + 1);
        confirmAction("Increment"); // Confirmation after action
      });

      countInput.addEventListener("input", () => {
        let userInput = parseInt(countInput.value, 10);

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

      countInput.addEventListener("blur", () => {
        if (countInput.value === "") {
          updateCountDisplay(1);
        }
      });

      updateCountDisplay(count); // Set initial count display
      return true;
    }, 25);
  };

  // Confirmation function for increment/decrement action
  const confirmAction = (action) => {
    console.log(`${action} action confirmed.`);

    // Optionally, show a UI message for confirmation
    const confirmationMessage = document.createElement("div");
    confirmationMessage.textContent = `${action} action confirmed!`;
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
      visibility: "hidden",
    });
    document.body.appendChild(confirmationMessage);

    setTimeout(() => {
      confirmationMessage.style.opacity = "0";
      setTimeout(() => confirmationMessage.remove(), 500);
    }, 2000);
  };

  initializeItemCount();

});