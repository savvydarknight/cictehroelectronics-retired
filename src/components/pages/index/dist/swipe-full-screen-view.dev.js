/* function fullScreenModal() {
    let currentIndex = 0;
    const galleryImages = document.querySelectorAll(".image__galley img");
    const mainProductImage = document.querySelector(".main-image");
    const totalImages = galleryImages.length;

    const fullscreenModal = document.getElementById("fullscreenModal");
    const fullscreenImage = document.getElementById("fullscreenImage");
    const closeModal = document.getElementById("closeModal");
    const prevImage = document.getElementById("prevImage");
    const nextImage = document.getElementById("nextImage");
    const searchButton = document.querySelector(".search-button");

    if (!fullscreenModal || !fullscreenImage || totalImages === 0 || !searchButton) {
        console.error("Required elements for fullscreen modal are missing.");
        return;
    }

    function setActiveIndex() {
        currentIndex = Array.from(galleryImages).findIndex(image => image.classList.contains("active"));
        if (currentIndex === -1) currentIndex = 0; // Fallback to first image
    }

    searchButton.addEventListener("click", () => {
        setActiveIndex();
        openFullscreen();
    });

    function openFullscreen() {
        fullscreenImage.src = galleryImages[currentIndex]?.dataset.src || "";
        fullscreenModal.classList.add("active");
        document.body.classList.add("fullscreen-active");
        updateNavButtons();
    }

    function closeFullscreen() {
        fullscreenModal.classList.remove("active");
        document.body.classList.remove("fullscreen-active");
    }

    fullscreenModal.addEventListener("click", (e) => {
        if (e.target === fullscreenModal) closeFullscreen();
    });

    closeModal.addEventListener("click", closeFullscreen);

    document.addEventListener("keydown", (e) => {
        if (fullscreenModal.classList.contains("active")) {
            if (e.key === "Escape") closeFullscreen();
            if (e.key === "ArrowLeft") updateFullscreenImage(currentIndex - 1);
            if (e.key === "ArrowRight") updateFullscreenImage(currentIndex + 1);
        }
    });

    prevImage.addEventListener("click", () => updateFullscreenImage(currentIndex - 1));
    nextImage.addEventListener("click", () => updateFullscreenImage(currentIndex + 1));

    function updateFullscreenImage(newIndex) {
        if (newIndex >= 0 && newIndex < totalImages) {
            currentIndex = newIndex;
            fullscreenImage.src = galleryImages[currentIndex]?.dataset.src || "";
            updateNavButtons();
        }
    }

    function updateNavButtons() {
        prevImage.style.display = currentIndex === 0 ? "none" : "block";
        nextImage.style.display = currentIndex === totalImages - 1 ? "none" : "block";
    }

    let touchStartX = 0;
    let touchEndX = 0;

    fullscreenImage.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    fullscreenImage.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        if (Math.abs(touchEndX - touchStartX) > 30) {
            if (touchEndX < touchStartX) updateFullscreenImage(currentIndex + 1);
            else if (touchEndX > touchStartX) updateFullscreenImage(currentIndex - 1);
        }
    }
} */

/* 
function fullScreenModal() {
    let currentIndex = 0;
    const galleryImages = document.querySelectorAll(".image__galley img");
    const fullscreenModal = document.getElementById("fullscreenModal");
    const fullscreenImageCover = document.querySelector(".fullscreen-image-cover");
    const closeModal = document.getElementById("closeModal");
    const prevImage = document.getElementById("prevImage");
    const nextImage = document.getElementById("nextImage");
    const expandButton = document.querySelector(".search-button");

    if (!fullscreenModal || !fullscreenImageCover || galleryImages.length === 0) {
        console.error("Required elements for fullscreen modal are missing.");
        return;
    }

    fullscreenImageCover.innerHTML = ""; // Clear existing images
    fullscreenImageCover.style.display = "flex"; // Align images in a row
    fullscreenImageCover.style.overflowX = "auto"; // Enable horizontal scrolling
    fullscreenImageCover.style.scrollBehavior = "smooth"; // Smooth scrolling behavior

    galleryImages.forEach((img, index) => {
        const clonedImg = img.cloneNode();
        clonedImg.classList.add("fullscreen-image");
        clonedImg.removeAttribute("id");
        clonedImg.style.opacity = "1"; // Ensure the image is visible
        clonedImg.style.width = "100%"; // Make the image take full width of the wrapper
        clonedImg.style.height = "auto"; // Maintain aspect ratio
        clonedImg.style.display = "block"; // Ensure images are displayed as block elements
        clonedImg.style.flex = "0 0 auto"; // Prevent images from shrinking
        clonedImg.style.maxWidth = "100%"; // Adjust image size if needed
        clonedImg.src = img.dataset.src; // Immediately set src to data-src
        fullscreenImageCover.appendChild(clonedImg);

        // Add loading spinner (optional, per image)
        clonedImg.style.position = "relative";
        const spinner = document.createElement("div");
        spinner.classList.add("fullScreenImageSpinner");
        spinner.style.position = "absolute";
        spinner.style.top = "50%";
        spinner.style.left = "50%";
        spinner.style.transform = "translate(-50%, -50%)";
        clonedImg.parentElement.appendChild(spinner);

        clonedImg.onload = () => {
            spinner.style.display = "none"; // Hide spinner on load
        };

        clonedImg.onerror = () => {
            console.error(`Failed to load image at index ${index}`);
            spinner.textContent = "Failed to load image.";
            spinner.style.color = "red";
        };
    });

    function openFullscreen(index = 0) {
        currentIndex = index;
        fullscreenModal.classList.add("active");
        document.body.classList.add("fullscreen-active");
        const images = fullscreenImageCover.querySelectorAll(".fullscreen-image");
        if (images[currentIndex]) {
            images[currentIndex].scrollIntoView({ behavior: "auto", inline: "center" });
        }
        updateNavButtons();
    }


    function closeFullscreen() {
        fullscreenModal.classList.remove("active");
        document.body.classList.remove("fullscreen-active");
    }

    function updateFullscreenImage(newIndex) {
        if (newIndex >= 0 && newIndex < galleryImages.length) {
            currentIndex = newIndex;
            scrollToCurrentImage(); // Scroll to the new image
            updateNavButtons();
        }
    }

    function scrollToCurrentImage() {
        const images = fullscreenImageCover.querySelectorAll(".fullscreen-image");
        const currentImage = images[currentIndex];
        if (currentImage) {
            currentImage.scrollIntoView({ behavior: "smooth", inline: "center" });
        }
    }

    function updateNavButtons() {
        prevImage.style.display = currentIndex === 0 ? "none" : "block";
        nextImage.style.display = currentIndex === galleryImages.length - 1 ? "none" : "block";
    }

    galleryImages.forEach((img, index) => {
        img.addEventListener("click", () => openFullscreen(index));
    });

    prevImage.addEventListener("click", () => updateFullscreenImage(currentIndex - 1));
    nextImage.addEventListener("click", () => updateFullscreenImage(currentIndex + 1));
    expandButton.addEventListener("click", () => openFullscreen(currentIndex));
    closeModal.addEventListener("click", closeFullscreen);

    fullscreenModal.addEventListener("click", (e) => {
        if (e.target === fullscreenModal) closeFullscreen();
    });

    document.addEventListener("keydown", (e) => {
        if (fullscreenModal.classList.contains("active")) {
            if (e.key === "Escape") closeFullscreen();
            if (e.key === "ArrowLeft") updateFullscreenImage(currentIndex - 1);
            if (e.key === "ArrowRight") updateFullscreenImage(currentIndex + 1);
        }
    });

    function setupIntersectionObserver() {
        const images = fullscreenImageCover.querySelectorAll(".fullscreen-image");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        currentIndex = Array.from(images).indexOf(entry.target);
                        updateNavButtons(); // Sync buttons with the current index
                    }
                });
            },
            {
                root: fullscreenImageCover,
                threshold: 0.6, // At least 60% of the image must be visible to trigger
            }
        );

        images.forEach((image) => observer.observe(image));
    }



}

document.addEventListener("DOMContentLoaded", () => {
    fullScreenModal();
    setupIntersectionObserver();
});
 */
"use strict";