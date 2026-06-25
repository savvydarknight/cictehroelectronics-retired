document.addEventListener("DOMContentLoaded", () => {

  function homeSlider() {
    const slider = document.querySelector('.slider .list');
    const items = document.querySelectorAll('.slider .list .item a');
    const next = document.getElementById('next');
    const prev = document.getElementById('prev');
    const dots = document.querySelectorAll('.slider .dots li');
    const lengthItems = items.length;
    let active = 0;

    function updateActiveDot() {
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === active); // Apply 'active' to the current dot
      });
    }

    // Navigation functions
    function navigateNext() {
      items[active].classList.add('hide');
      active = active + 1 < lengthItems ? active + 1 : 0;
      items[active].classList.remove('hide');
      updateActiveDot();
      restartInterval(); // Restart interval on manual navigation
    }

    function navigatePrev() {
      items[active].classList.add('hide');
      active = active - 1 >= 0 ? active - 1 : lengthItems - 1;
      items[active].classList.remove('hide');
      updateActiveDot();
      restartInterval(); // Restart interval on manual navigation
    }

    // Initialize slider
    items.forEach((item) => item.classList.add('hide'));
    items[active].classList.remove('hide');
    updateActiveDot();

    // Update active dot
    function updateActiveDot() {
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === active);
      });
    }

    // Restart interval function
    function restartInterval() {
      clearInterval(refreshInterval);
      refreshInterval = setInterval(navigateNext, 7500);
    }

    // Event listeners for prev and next buttons
    next.addEventListener('click', navigateNext);
    prev.addEventListener('click', navigatePrev);

    // Dots click event listeners
    dots.forEach((li, key) => {
      li.addEventListener('click', () => {
        items[active].classList.add('hide');
        active = key;
        items[active].classList.remove('hide');
        updateActiveDot();
        restartInterval();  // Restart interval on dot click
      });
    });

    // Auto-slide interval
    let refreshInterval = setInterval(navigateNext, 7500);

    // --- Touch and Swipe functionality ---
    let touchStartX = 0;
    let touchDiff = 0;
    let isSwipe = false;

    slider.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
      isSwipe = false; // Reset swipe detection
    });

    slider.addEventListener('touchmove', (e) => {
      touchDiff = e.touches[0].clientX - touchStartX;
      if (Math.abs(touchDiff) > 50) isSwipe = true;  // Register as a swipe if diff is over threshold
      e.preventDefault();  // Prevent page scrolling while swiping
    });

    slider.addEventListener('touchend', () => {
      if (isSwipe) {
        if (touchDiff > 50) navigatePrev();  // Swipe right
        else if (touchDiff < -50) navigateNext();  // Swipe left

        restartInterval();  // Restart the interval on swipe
      }
      // Reset values for next swipe
      touchStartX = 0;
      touchDiff = 0;
    });

    // Optional: Add a click listener to prevent unintended navigation
    items.forEach(item => {
      item.addEventListener('click', (e) => {
        if (isSwipe) e.preventDefault();  // Prevent navigation if it was a swipe
      });
    });
  }

  homeSlider();
});