document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".shop-on-popular-categories-row");
    const prevButton = document.getElementById("pCBtnPrev");
    const nextButton = document.getElementById("pCBtnNext");

    // Update button states based on the scroll position
    const updateButtonStates = () => {
        const scrollLeft = container.scrollLeft;
        const scrollWidth = container.scrollWidth;
        const clientWidth = container.clientWidth;

        const tolerance = 1; // Small tolerance to account for floating-point errors

        prevButton.disabled = scrollLeft <= 0; // Disable if at the start
        nextButton.disabled = scrollLeft + clientWidth >= scrollWidth - tolerance; // Disable if at the end
    };


    // Scroll the container to the left or right
    const scrollByAmount = (amount) => {
        container.scrollBy({
            left: amount,
            behavior: "smooth",
        });
    };

    // Attach event listeners to buttons
    prevButton.addEventListener("click", () => {
        const itemWidth = container.querySelector(".popular-categories-item").offsetWidth;
        scrollByAmount(-itemWidth * 4); // Number of items to scroll
    });

    nextButton.addEventListener("click", () => {
        const itemWidth = container.querySelector(".popular-categories-item").offsetWidth;
        scrollByAmount(itemWidth * 4); // Number of items to scroll
    });

    // Sync button states with scrollbar
    container.addEventListener("scroll", updateButtonStates);

    // Initialize button states on page load
    updateButtonStates();
});