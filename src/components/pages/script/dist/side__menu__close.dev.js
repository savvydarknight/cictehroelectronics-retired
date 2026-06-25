"use strict";

var RETRY_INTERVAL = 100; // Retry interval in milliseconds

var MAX_RETRIES = 100; // Max attempts for retries

document.addEventListener('DOMContentLoaded', function () {
  var initializeSideMenuToggleEvents = function initializeSideMenuToggleEvents() {
    var retries = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : MAX_RETRIES;
    var delay = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : RETRY_INTERVAL;
    var categoriesMenu = document.getElementById('side__menu');
    var menuBurger = document.getElementById('menu-burger');
    var sideMenuClose = document.getElementById('side__menu__close');

    if (!categoriesMenu || !menuBurger || !sideMenuClose) {
      if (retries > 0) {
        setTimeout(function () {
          return initializeSideMenuToggleEvents(retries - 1, delay);
        }, delay);
      } else {
        console.error('Failed to initialize side menu toggle events after retries.');
      }

      return;
    } // Ensure transitions are defined via CSS classes


    categoriesMenu.classList.add('transition'); // Add transition class globally

    var overlay = document.createElement('div');
    overlay.className = 'menu-overlay';
    document.body.appendChild(overlay);

    var closeMenu = function closeMenu() {
      categoriesMenu.classList.remove('side__mini__menu');
      overlay.classList.remove('menu-overlay-active');
      categoriesMenu.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
    };

    var toggleMenu = function toggleMenu() {
      var isMenuOpen = categoriesMenu.classList.contains('side__mini__menu');

      if (isMenuOpen) {
        closeMenu();
      } else {
        categoriesMenu.classList.add('side__mini__menu');
        categoriesMenu.setAttribute('aria-hidden', 'false');
        overlay.classList.add('menu-overlay-active');
        document.body.classList.add('no-scroll');
      }
    };

    menuBurger.addEventListener('click', toggleMenu);
    sideMenuClose.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && categoriesMenu.classList.contains('side__mini__menu')) {
        closeMenu();
      }
    });
  };

  var initializeMenuInner = function initializeMenuInner() {
    var retries = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : MAX_RETRIES;
    var delay = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : RETRY_INTERVAL;
    var activeAside = null; // Track the currently active aside

    var spans = document.querySelectorAll('.article-for-inner ol span');

    if (spans.length === 0) {
      if (retries > 0) {
        setTimeout(function () {
          return initializeMenuInner(retries - 1, delay);
        }, delay);
      } else {
        console.error('Failed to initialize menu inner after retries.');
      }

      return;
    }

    spans.forEach(function (span) {
      if (!span.dataset.initialized) {
        span.dataset.initialized = true;
        span.addEventListener('click', function (event) {
          event.stopPropagation();
          var aside = span.nextElementSibling; // Get the sibling aside

          if (aside && aside.tagName.toLowerCase() === 'aside') {
            if (activeAside && activeAside !== aside) {
              // Collapse the currently active aside
              activeAside.style.maxHeight = '0';
              activeAside.previousElementSibling.classList.remove('active');
              activeAside.classList.remove('expanded');
            } // Toggle the clicked span and aside


            span.classList.toggle('active');

            if (span.classList.contains('active')) {
              // Expand: Dynamically set max-height
              aside.style.maxHeight = "".concat(aside.scrollHeight, "px");
              aside.classList.add('expanded');
              activeAside = aside; // Update active aside
            } else {
              // Collapse: Reset max-height
              aside.style.maxHeight = '0';
              aside.classList.remove('expanded');
              activeAside = null;
            }
          }
        });
      }
    });
  };

  var setTitlesWithRetries = function setTitlesWithRetries() {
    var retries = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : MAX_RETRIES;
    var delay = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : RETRY_INTERVAL;

    var setTitles = function setTitles() {
      var listItems = document.querySelectorAll("aside.Idris li");

      if (listItems.length === 0) {
        console.warn("No <li> elements found inside aside.Idris. Retrying...");
        return false;
      }

      listItems.forEach(function (li) {
        li.title = li.textContent.trim();
      });
      console.log("Titles set successfully for ".concat(listItems.length, " <li> elements."));
      return true;
    };

    var attemptSettingTitles = function attemptSettingTitles(attempt) {
      if (setTitles() || attempt >= retries) {
        if (attempt >= retries) {
          console.error("Failed to set titles after ".concat(retries, " attempts."));
        }

        return;
      }

      setTimeout(function () {
        return attemptSettingTitles(attempt + 1);
      }, delay);
    };

    attemptSettingTitles(0);
  };

  var setTitleAttributesWithRetries = function setTitleAttributesWithRetries() {
    var retries = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : MAX_RETRIES;
    var delay = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : RETRY_INTERVAL;

    var setTitles = function setTitles() {
      var success = true;
      document.querySelectorAll('.side__menu__details span').forEach(function (span) {
        var link = span.querySelector('a');

        if (link && link.textContent.trim()) {
          span.title = link.textContent.trim();
        } else {
          success = false;
        }
      });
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
    };

    var attemptSettingTitles = function attemptSettingTitles(attempt) {
      if (setTitles() || attempt >= retries) return;
      setTimeout(function () {
        return attemptSettingTitles(attempt + 1);
      }, delay);
    };

    attemptSettingTitles(0);
  };

  initializeSideMenuToggleEvents();
  initializeMenu();
  initializeMenuInner();
  setTitleAttributesWithRetries();
  var observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      if (mutation.addedNodes.length > 0) {
        initializeMenu();
        initializeMenuInner();
        setTitlesWithRetries();
      }
    });
  });
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
});