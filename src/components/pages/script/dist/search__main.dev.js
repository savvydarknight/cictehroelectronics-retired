"use strict";

/* document.addEventListener('DOMContentLoaded', () => {

   const mediaQuery = window.matchMedia('(max-width: 800px)');

   // Utility function to retry an operation
   const retry = (fn, retries = 100, delay = 100) => {
      return new Promise((resolve, reject) => {
         const attempt = (n) => {
            try {
               resolve(fn());
            } catch (error) {
               if (n <= 1) {
                  reject(error);
               } else {
                  setTimeout(() => attempt(n - 1), delay);
               }
            }
         };
         attempt(retries);
      });
   };

   // Function to initialize the search functionality
   const initSearchFunctionality = () => {
      retry(() => {
         const searchBtn = document.getElementById('search__btn');
         if (!searchBtn) throw new Error('searchBtn not found');

         const searchContainer = document.querySelector('.search__form__container');
         if (!searchContainer) throw new Error('searchContainer not found');

         const searchInput = document.querySelector('.search-input');
         if (!searchInput) throw new Error('searchInput not found');

         // Toggle search visibility
         searchBtn.addEventListener('click', () => {
            searchContainer.classList.toggle('active');
            if (searchContainer.classList.contains('active')) {
               searchInput.focus();
            }
         });

         // Close search on Escape key press
         document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && searchContainer.classList.contains('active')) {
               searchContainer.classList.remove('active');
            }
         });

         // Close search on click outside
         document.addEventListener('click', (event) => {
            if (
               !searchContainer.contains(event.target) &&
               !searchBtn.contains(event.target)
            ) {
               searchContainer.classList.remove('active');
            }
         });
      }).catch((error) => {
         console.error('Failed to initialize search functionality:', error);
      });
   };

   // Check if the media query matches (max-width: 800px)
   retry(() => {
      if (mediaQuery.matches) {
         initSearchFunctionality();
      }
   }).catch((error) => {
      console.error('Media query check failed:', error);
   });

   // Add a listener to dynamically handle layout changes
   retry(() => {
      mediaQuery.addEventListener('change', (e) => {
         retry(() => {
            if (e.matches) {
               initSearchFunctionality();
            }
         }).catch((error) => {
            console.error('Failed to handle media query change:', error);
         });
      });
   }).catch((error) => {
      console.error('Failed to add media query listener:', error);
   });
});
 */
document.addEventListener('DOMContentLoaded', function () {
  // Utility function to retry an operation
  var retry = function retry(fn) {
    var retries = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 100;
    var delay = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 100;
    return new Promise(function (resolve, reject) {
      var attempt = function attempt(n) {
        try {
          resolve(fn());
        } catch (error) {
          if (n <= 1) {
            reject(error);
          } else {
            setTimeout(function () {
              return attempt(n - 1);
            }, delay);
          }
        }
      };

      attempt(retries);
    });
  }; // Function to initialize the search functionality


  var initSearchFunctionality = function initSearchFunctionality() {
    retry(function () {
      var searchBtn = document.getElementById('search__btn');
      if (!searchBtn) throw new Error('searchBtn not found');
      var searchForm = document.querySelector('.search-form');
      if (!searchForm) throw new Error('searchForm not found');
      var searchContainer = document.querySelector('.search__form__container');
      if (!searchContainer) throw new Error('searchContainer not found');
      var searchInput = document.querySelector('.search-input');
      if (!searchInput) throw new Error('searchInput not found');
      var searchOverlay = document.createElement('div');
      searchOverlay.classList.add('searchOverlay');
      document.body.appendChild(searchOverlay); // Toggle search visibility

      searchBtn.addEventListener('click', function () {
        searchContainer.classList.toggle('active');

        if (searchContainer.classList.contains('active')) {
          searchOverlay.classList.add('active');
          searchInput.focus();
        } else {
          searchOverlay.classList.remove('active');
        }
      });
      searchForm.addEventListener('click', function () {
        searchContainer.classList.add('active');

        if (searchContainer.classList.contains('active')) {
          searchOverlay.classList.add('active');
          searchInput.focus();
        } else {
          searchOverlay.classList.remove('active');
        }
      }); // Close search on Escape key press

      /*          document.addEventListener('keydown', (event) => {
                  if (event.key === 'Escape' && searchContainer.classList.contains('active')) {
                     searchContainer.classList.remove('active');
                     searchOverlay.classList.remove('active');
                  }
               }); */
      // Close search on click outside

      document.addEventListener('click', function (event) {
        if (!searchContainer.contains(event.target) && !searchBtn.contains(event.target)) {
          searchContainer.classList.remove('active');
          searchOverlay.classList.remove('active');
        }
      }); // Close search when clicking on the overlay

      searchOverlay.addEventListener('click', function () {
        searchContainer.classList.remove('active');
        searchOverlay.classList.remove('active');
      });
    })["catch"](function (error) {
      console.error('Failed to initialize search functionality:', error);
    });
  }; // Initialize search functionality for all device widths


  retry(initSearchFunctionality)["catch"](function (error) {
    console.error('Search functionality initialization failed:', error);
  });
});