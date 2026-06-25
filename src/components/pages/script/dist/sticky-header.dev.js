"use strict";

document.addEventListener("DOMContentLoaded", function () {
  function stickyHeader() {
    var header = document.querySelector("[data-header]");
    var backTopBtn = document.getElementById("backTopBtn");

    var toggleHeader = function toggleHeader() {
      if (window.scrollY > 250) {
        header.classList.add("active");
      } else {
        header.classList.remove("active");
      }
    };

    window.addEventListener('scroll', toggleHeader);

    var toggleBackTopBtn = function toggleBackTopBtn() {
      if (window.scrollY > 1000) {
        backTopBtn.classList.add("active");
      } else {
        backTopBtn.classList.remove("active");
      }
    };

    window.addEventListener("scroll", toggleHeader);
    window.addEventListener("scroll", toggleBackTopBtn);
    backTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  stickyHeader();
});