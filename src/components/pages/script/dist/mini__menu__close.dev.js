"use strict";

var RETRY_INTERVAL = 100; // Retry interval in milliseconds

var MAX_RETRIES = 100; // Max attempts to check for imported content

var retries = 0;

function initializeSideMenuToggleEvents() {
  var categoriesMenu = document.getElementById('side__menu');
  var menuBurger = document.getElementById('menu-burger');
  var miniMenuClose = document.getElementById('side__menu__close');

  if (!categoriesMenu || !menuBurger || !miniMenuClose) {
    setTimeout(initializeSideMenuToggleEvents, 100); // Retry after 100ms

    return;
  } // Create and append the overlay dynamically


  var overlay = document.createElement('div');
  overlay.className = 'menu-overlay';
  document.body.appendChild(overlay); // Toggle menu and overlay on burger click

  menuBurger.addEventListener('click', function () {
    var isMenuOpen = categoriesMenu.classList.contains('side__mini__menu');

    if (!isMenuOpen) {
      // Opening menu with a delay of 0.075s
      setTimeout(function () {
        categoriesMenu.classList.add('side__mini__menu');
        categoriesMenu.setAttribute('aria-hidden', 'false');
        toggleBodyScroll(true);
        overlay.classList.add('menu-overlay-active');
        enableOutsideClickListener();
      }, 75);
    } else {
      closeMenu();
    }
  }); // Close menu when clicking the close button

  miniMenuClose.addEventListener('click', closeMenu); // Close menu on overlay click

  overlay.addEventListener('click', closeMenu); // Close menu on 'Escape' key click

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && categoriesMenu.classList.contains('side__mini__menu')) {
      closeMenu();
    }
  }); // Close  menu

  function closeMenu() {
    categoriesMenu.classList.remove('side__mini__menu');
    overlay.classList.remove('menu-overlay-active');
    categoriesMenu.setAttribute('aria-hidden', 'true');
    toggleBodyScroll(false);
  } // Toggle body scroll


  function toggleBodyScroll(isMenuOpen) {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
  } // Enable outside click listener when menu is open


  function enableOutsideClickListener() {
    var outsideClickListener = function outsideClickListener(event) {
      if (!categoriesMenu.contains(event.target) && !menuBurger.contains(event.target)) {
        closeMenu();
        document.removeEventListener('click', outsideClickListener);
      }
    };

    document.addEventListener('click', outsideClickListener);
  }
}
/* function initializeMenu() {
    const menuItems = document.querySelectorAll('.side__menu__details > div');
    const menuTitle = document.querySelector('.menu-title-text');
    const backBtn = document.querySelector('.menu-back-btn');

    if (menuItems.length === 0) {
        if (retries < MAX_RETRIES) {
            retries++;
            setTimeout(initializeMenu, RETRY_INTERVAL);
        }
        return;
    }

    let activeArticle = null;

    // Top-level menu handling
    menuItems.forEach(item => {
        if (!item.dataset.initialized) { // Avoid attaching multiple listeners
            item.dataset.initialized = true;
            const article = item.querySelector('article');

            item.addEventListener('click', () => {
                if (activeArticle) {
                    activeArticle.classList.remove('active');
                    activeArticle.classList.add('hidden');
                }

                article.classList.add('active');
                article.classList.remove('hidden');
                menuTitle.textContent = item.getAttribute('data-title');
                backBtn.style.opacity = '1';

                activeArticle = article;
            });
        }
    });

    // Back button handler
    backBtn.addEventListener('click', () => {
        if (activeArticle) {
            const parentArticle = activeArticle.closest('article');

            activeArticle.classList.remove('active');
            activeArticle.classList.add('hidden');

            if (parentArticle && parentArticle !== activeArticle) {
                parentArticle.classList.add('active');
                parentArticle.classList.remove('hidden');
                menuTitle.textContent = parentArticle.closest('div')?.getAttribute('data-title') || 'Menu';
            } else {
                menuTitle.textContent = 'Menu';
                backBtn.style.opacity = '0';
            }
            activeArticle = parentArticle || null;
        }
    });
} */


document.addEventListener('DOMContentLoaded', function () {
  var menuItems = document.querySelectorAll('.side__menu__details > div');
  var menuTitle = document.querySelector('.menu-title-text');
  var backBtn = document.querySelector('.menu-back-btn');
  var submenus = document.querySelectorAll('.article-for-inner ol span');
  var activeArticle = null; // Top-level menu handling

  menuItems.forEach(function (item) {
    var article = item.querySelector('article');

    if (!item.dataset.initialized) {
      item.dataset.initialized = true;
      item.addEventListener('click', function () {
        // Hide previously active article
        if (activeArticle && activeArticle !== article) {
          activeArticle.classList.remove('active');
          activeArticle.classList.add('hidden');
        } // Show the clicked article


        article.classList.add('active');
        article.classList.remove('hidden');
        menuTitle.textContent = item.getAttribute('data-title') || 'Menu';
        backBtn.style.opacity = '1';
        activeArticle = article; // Set the active article
      });
    }
  }); // Back button handling

  backBtn.addEventListener('click', function () {
    if (activeArticle) {
      activeArticle.classList.remove('active');
      activeArticle.classList.add('hidden');
      menuTitle.textContent = 'Menu';
      backBtn.style.opacity = '0';
      activeArticle = null; // Reset the active article
    }
  }); // Submenu handling for spans and asides

  submenus.forEach(function (span) {
    var aside = span.nextElementSibling;
    span.addEventListener('click', function () {
      var isActive = span.classList.toggle('active'); // Toggle submenu visibility

      if (aside) {
        aside.style.maxHeight = isActive ? "".concat(aside.scrollHeight, "px") : '0';
        aside.style.opacity = isActive ? '1' : '0';
        aside.style.overflow = isActive ? 'visible' : 'hidden';
      }
    });
  });
});
/* function initializeMenuInner() {
    const spans = document.querySelectorAll('.article-for-inner ol span');

    if (spans.length === 0) {
        if (retries < MAX_RETRIES) {
            retries++;
            setTimeout(initializeMenuInner, RETRY_INTERVAL);
        }
        return;
    }

    spans.forEach(span => {
        if (!span.dataset.initialized) { // Avoid duplicate listeners
            span.dataset.initialized = true;

            span.addEventListener('click', (event) => {
                event.stopPropagation();

                const aside = span.nextElementSibling;

                if (aside && aside.tagName.toLowerCase() === 'aside') {
                    // Collapse the currently active aside if it's not the current one
                    if (activeAside && activeAside !== aside) {
                        activeAside.style.maxHeight = '0'; // Collapse current aside
                        activeAside.previousElementSibling.classList.remove('active'); // Reset previous span rotation
                    }

                    // Toggle the clicked aside
                    span.classList.toggle('active'); // Rotate SVG via CSS
                    if (span.classList.contains('active')) {
                        aside.style.maxHeight = `${aside.scrollHeight}px`; // Expand smoothly
                        activeAside = aside; // Set new active aside
                    } else {
                        aside.style.maxHeight = '0'; // Collapse smoothly
                        activeAside = null; // Clear active aside
                    }
                }
            });
        }
    });
} */

var activeAside = null; // Track the currently expanded aside

function initializeMenuInner() {
  var spans = document.querySelectorAll('.article-for-inner ol span');

  if (spans.length === 0) {
    if (retries < MAX_RETRIES) {
      retries++;
      setTimeout(initializeMenuInner, RETRY_INTERVAL);
    }

    return;
  }

  spans.forEach(function (span) {
    if (!span.dataset.initialized) {
      // Avoid duplicate listeners
      span.dataset.initialized = true;
      span.addEventListener('click', function (event) {
        event.stopPropagation();
        var aside = span.nextElementSibling;

        if (aside && aside.tagName.toLowerCase() === 'aside') {
          // Collapse the currently active aside if it's not the current one
          if (activeAside && activeAside !== aside) {
            activeAside.style.maxHeight = '0'; // Collapse current aside

            activeAside.previousElementSibling.classList.remove('active'); // Reset previous span rotation
          } // Toggle the clicked aside


          span.classList.toggle('active'); // Rotate SVG via CSS

          if (span.classList.contains('active')) {
            aside.style.maxHeight = "".concat(aside.scrollHeight, "px"); // Expand smoothly

            activeAside = aside; // Set new active aside
          } else {
            aside.style.maxHeight = '0'; // Collapse smoothly

            activeAside = null; // Clear active aside
          }
        }
      });
    }
  });
}

function setTitlesWithRetries(retries, delay) {
  function setTitles() {
    var listItems = document.querySelectorAll("aside.Idris li");

    if (listItems.length === 0) {
      console.warn("No <li> elements found.");
      return false;
    }

    listItems.forEach(function (li) {
      li.title = li.textContent.trim(); // Set the title attribute to the text content of the <li>
    });
    console.log("Titles set successfully.");
    return true;
  }

  function attemptSettingTitles(attempt) {
    if (setTitles() || attempt >= retries) {
      return;
    }

    setTimeout(function () {
      return attemptSettingTitles(attempt + 1);
    }, delay);
  }

  attemptSettingTitles(0);
}

function setTitleAttributesWithRetries(retries, delay) {
  function setTitles() {
    var success = true; // Set titles for spans with anchor tags

    document.querySelectorAll('.side__menu__details span').forEach(function (span) {
      var link = span.querySelector('a');

      if (link && link.textContent.trim()) {
        span.title = link.textContent.trim();
      } else {
        success = false;
      }
    }); // Set titles for ol elements with anchor tags

    document.querySelectorAll('.side__menu__details ol').forEach(function (ol) {
      var link = ol.querySelector('a');

      if (link && link.textContent.trim()) {
        ol.title = link.textContent.trim();
      } else {
        success = false;
      }
    });

    if (success) {
      console.log("All titles set successfully.");
      return true;
    } else {
      console.warn("Some titles could not be set. Retrying...");
      return false;
    }
  }

  function attemptSettingTitles(attempt) {
    if (setTitles() || attempt >= retries) {
      return;
    }

    setTimeout(function () {
      return attemptSettingTitles(attempt + 1);
    }, delay);
  }

  attemptSettingTitles(0);
}

document.addEventListener('DOMContentLoaded', function () {
  initializeSideMenuToggleEvents();
});
document.addEventListener('DOMContentLoaded', function () {
  initializeMenu(); // Use MutationObserver to detect new content being added dynamically

  var observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      if (mutation.addedNodes.length > 0) {
        initializeMenu(); // Reinitialize when new content is added
      }
    });
  }); // Start observing the body or relevant parent element

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
});
document.addEventListener('DOMContentLoaded', function () {
  initializeMenuInner(); // Use MutationObserver to detect new content being added dynamically

  var observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      if (mutation.addedNodes.length > 0) {
        initializeMenuInner(); // Reinitialize when new content is added
      }
    });
  }); // Start observing the body or relevant parent element

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
});
document.addEventListener('DOMContentLoaded', function () {
  setTitlesWithRetries(100, 1000);
});
/* 100 retries, 1-second delay */

document.addEventListener('DOMContentLoaded', function () {
  setTitleAttributesWithRetries(100, 1000);
});