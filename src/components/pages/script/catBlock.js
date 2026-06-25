/*document.addEventListener("DOMContentLoaded", () => {
    // Function to initialize the carousel for a given container
    const initializeCarousel = (container) => {
        const row = container.querySelector(".content-section-row");
        const prevButton = container.querySelector(".cat-block-prev");
        const nextButton = container.querySelector(".cat-block-next");

        // Update button states based on the scroll position
        const updateButtonStates = () => {
            const scrollLeft = row.scrollLeft;
            const scrollWidth = row.scrollWidth;
            const clientWidth = row.clientWidth;

            const tolerance = 1; // Small tolerance to account for floating-point errors

            prevButton.disabled = scrollLeft <= 0; // Disable if at the start
            nextButton.disabled = scrollLeft + clientWidth >= scrollWidth - tolerance; // Disable if at the end
        };

        // Scroll the container to the left or right
        const scrollByAmount = (amount) => {
            row.scrollBy({
                left: amount,
                behavior: "smooth",
            });
        };

        // Attach event listeners to buttons
        prevButton.addEventListener("click", () => {
            const itemWidth = row.querySelector(".row").offsetWidth;
            scrollByAmount(-itemWidth * 4); // Number of items to scroll
        });

        nextButton.addEventListener("click", () => {
            const itemWidth = row.querySelector(".row").offsetWidth;
            scrollByAmount(itemWidth * 4); // Number of items to scroll
        });

        // Sync button states with scrollbar
        row.addEventListener("scroll", updateButtonStates);

        // Initialize button states on page load
        updateButtonStates();
    };

    // Initialize carousels for all cat-block containers
    const catBlocks = document.querySelectorAll(".cat-block");
    catBlocks.forEach((catBlock) => {
        initializeCarousel(catBlock);
    });
}); */

document.addEventListener("DOMContentLoaded", () => {
    // Function to initialize the carousel for a given container
    const initializeCarousel = (container) => {
        const row = container.querySelector(".content-section-row");
        const prevButton = container.querySelector(".cat-block-prev");
        const nextButton = container.querySelector(".cat-block-next");

        // Function to calculate the number of fully visible items
        const getFullyVisibleItemCount = () => {
            const items = row.querySelectorAll(".row"); // Get all items
            const containerWidth = row.clientWidth; // Width of the visible container
            let visibleCount = 0;
            let totalWidth = 0;

            for (let i = 0; i < items.length; i++) {
                const itemWidth = items[i].offsetWidth; // Width of the current item
                totalWidth += itemWidth;

                // If the total width exceeds the container width, stop counting
                if (totalWidth > containerWidth) {
                    break;
                }

                visibleCount++;
            }

            return visibleCount;
        };

        // Update button states based on the scroll position
        const updateButtonStates = () => {
            const scrollLeft = row.scrollLeft;
            const scrollWidth = row.scrollWidth;
            const clientWidth = row.clientWidth;

            const tolerance = 1; // Small tolerance to account for floating-point errors

            prevButton.disabled = scrollLeft <= 0; // Disable if at the start
            nextButton.disabled = scrollLeft + clientWidth >= scrollWidth - tolerance; // Disable if at the end
        };

        // Scroll the container by the width of fully visible items
        const scrollByVisibleItems = (direction) => {
            const items = row.querySelectorAll(".row");
            const visibleCount = getFullyVisibleItemCount() - 1; // Number of fully visible items
            const scrollAmount = items[0].offsetWidth * visibleCount; // Width of one item multiplied by visible count

            row.scrollBy({
                left: direction === "next" ? scrollAmount : -scrollAmount,
                behavior: "smooth",
            });
        };

        // Attach event listeners to buttons
        prevButton.addEventListener("click", () => {
            scrollByVisibleItems("prev");
        });

        nextButton.addEventListener("click", () => {
            scrollByVisibleItems("next");
        });

        // Sync button states with scrollbar
        row.addEventListener("scroll", updateButtonStates);

        // Initialize button states on page load
        updateButtonStates();
    };

    // Initialize carousels for all cat-block containers
    const catBlocks = document.querySelectorAll(".cat-block");
    catBlocks.forEach((catBlock) => {
        initializeCarousel(catBlock);
    });
});