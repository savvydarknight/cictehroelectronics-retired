/* document.addEventListener("DOMContentLoaded", () => {
  const whatsNewRow = document.querySelector(".whats-new-row");
  const items = Array.from(whatsNewRow.children);
  const columnCount = items.length;
  let currentIndex = 0;
  const slideDuration = 800;
  const autoSlideDelay = 4000;
  let autoSlideInterval;

  const getColumnWidth = () => {
    const column = items[0];
    const computedStyle = window.getComputedStyle(column);
    const width = column.offsetWidth;
    const gap = parseInt(computedStyle.marginRight, 10) + parseInt(computedStyle.marginLeft, 10);
    return width + gap;
  };

  const moveToColumnA = (index) => {
    const columnWidth = getColumnWidth();
    const translateX = -(index * columnWidth);
    whatsNewRow.style.transition = `transform ${slideDuration / 1000}s ease`;
    whatsNewRow.style.transform = `translateX(${translateX}px)`;
    whatsNewRow.style.transition = "transform 0.75s ease"; // animation
    currentIndex = index;
  };
  const moveToColumnB = (index) => {
    const columnWidth = getColumnWidth();
    const translateX = -(index * columnWidth);
    whatsNewRow.style.transition = `transform ${slideDuration / 1000}s ease`;
    whatsNewRow.style.transform = `translateX(${translateX}px)`;
    whatsNewRow.style.transition = "transform 0.75s ease"; // animation
    whatsNewRow.style.transitionTimingFunction = "transition: all 400ms cubic-bezier(0.4, 0, 0.2, 1);"; // animation
    currentIndex = index;
  };

  const autoSlide = () => {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(() => {
      const halfColumnCount = Math.floor(columnCount / 2);
      currentIndex = (currentIndex + 1) % halfColumnCount;
      moveToColumnA(currentIndex);
    }, autoSlideDelay);
  };

  const handleSwipe = (() => {
    let startX, endX;
    const threshold = 50;

    const onTouchStart = (e) => {
      startX = e.touches[0].clientX;
    };

    const onTouchMove = (e) => {
      endX = e.touches[0].clientX;
    };

    const onTouchEnd = () => {
      if (!startX || !endX) return;

      const swipeDistance = startX - endX;
      if (Math.abs(swipeDistance) > threshold) {
        const halfColumnCount = Math.floor(columnCount / 2);
        if (swipeDistance > 0) {
          moveToColumnB(Math.min(currentIndex + 1, halfColumnCount - 1)); // Left swipe
        } else {
          moveToColumnB(Math.max(currentIndex - 1, 0)); // Right swipe
        }
        pauseAutoSlide();
      }
      startX = endX = null;
    };

    return { onTouchStart, onTouchMove, onTouchEnd };
  })();

  whatsNewRow.addEventListener("touchstart", handleSwipe.onTouchStart);
  whatsNewRow.addEventListener("touchmove", handleSwipe.onTouchMove);
  whatsNewRow.addEventListener("touchend", handleSwipe.onTouchEnd);

  const pauseAutoSlide = () => {
    clearInterval(autoSlideInterval);
    setTimeout(autoSlide, 4000);
  };

  const handleResize = () => {
    const isMobile = window.innerWidth < 550;
    if (isMobile) {
      whatsNewRow.style.overflowX = "visible";
      autoSlide();
      whatsNewRow.addEventListener("touchstart", handleSwipe.onTouchStart);
      whatsNewRow.addEventListener("touchmove", handleSwipe.onTouchMove);
      whatsNewRow.addEventListener("touchend", handleSwipe.onTouchEnd);
    } else {
      autoSlide(false);
      whatsNewRow.style.overflowX = "auto";
      clearInterval(autoSlideInterval);
      whatsNewRow.removeEventListener("touchstart", handleSwipe.onTouchStart);
      whatsNewRow.removeEventListener("touchmove", handleSwipe.onTouchMove);
      whatsNewRow.removeEventListener("touchend", handleSwipe.onTouchEnd);
    }
    currentIndex = 0;
    moveToColumn(currentIndex);
  };

  window.addEventListener("resize", handleResize);
  handleResize();
});
 */
"use strict";