document.addEventListener("DOMContentLoaded", () => {
  function stickyHeader() {
    const header = document.querySelector("[data-header]");
    const backTopBtn = document.getElementById("backTopBtn");

    const toggleHeader = function () {
      if (window.scrollY > 250) {
        header.classList.add("active");
      } else {
        header.classList.remove("active");
      }
    };
    window.addEventListener('scroll', toggleHeader);

    const toggleBackTopBtn = function () {
      if (window.scrollY > 1000) {
        backTopBtn.classList.add("active");
      } else {
        backTopBtn.classList.remove("active");
      }
    };

    window.addEventListener("scroll", toggleHeader);
    window.addEventListener("scroll", toggleBackTopBtn);

    backTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  stickyHeader();
});