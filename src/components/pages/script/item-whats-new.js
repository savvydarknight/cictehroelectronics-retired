// Function to extract and update product prices dynamically
async function updateProductPrices() {
    const products = document.querySelectorAll('.item-whats-new');

    for (const product of products) {
        const priceElement = product.querySelector('.product-new-price');
        const productLink = product.querySelector('a')?.href;

        if (priceElement && productLink) {
            try {
                // Fetch and extract the price from the product page
                const fetchedPrice = await fetchPriceFromProductPage(productLink);

                // Update the price in the DOM
                priceElement.textContent = `KES ${fetchedPrice.toLocaleString()}`;
            } catch (error) {
                console.error(`Failed to fetch price for ${productLink}:`, error);
            }
        } else {
            priceElement.textContent = '';
        }
    }
}

async function fetchPriceFromProductPage(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const html = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, "text/html");

        const prices = extractPricesFromScript(doc);
        const defaultButton = findDefaultButton(doc);

        if (!defaultButton) {
            console.warn("Default button not found; using first price as fallback.");
            return Object.values(prices)[0] || 0; // Return the first price if no button found
        }

        return prices[defaultButton] || 0; // Return the price for the default button
    } catch (error) {
        console.error(`Error parsing product page at ${url}:`, error);
        throw error;
    }
}

// Function to extract prices from the script
function extractPricesFromScript(doc) {
    const scriptContent = Array.from(doc.querySelectorAll("script"))
        .map((script) => script.textContent)
        .join("\n");

    const pricesRegex = /const\s+prices\s*=\s*\{([^}]+)\}/;
    const match = scriptContent.match(pricesRegex);

    if (match) {
        const pricesObject = match[1];
        const prices = {};

        // Safely split and parse the key-value pairs
        pricesObject.split(",").forEach((row) => {
            const [key, value] = row
                .split(":")
                .map((part) => part.trim().replace(/"/g, ""));
            if (key && value) {
                prices[key] = parseInt(value, 10);
            }
        });

        return prices;
    } else {
        console.error("Prices object not found in script content.");
        return {};
    }
}

// Function to find the default button based on DOM elements
function findDefaultButton(doc) {
    const storageButtons = doc.querySelectorAll(".storage__options button");

    if (!storageButtons.length) {
        console.error("No storage buttons found on the page.");
        return null;
    }

    // Try to find a button with the "active" class
    const activeButton = Array.from(storageButtons).find((button) =>
        button.classList.contains("active")
    );

    if (activeButton) {
        return activeButton.textContent.trim(); // Return the active button's text
    }

    // If no active button is found, fallback to the first button
    //console.warn("No active button found; falling back to the first button.");
    return storageButtons[0].textContent.trim();
}


// Wait for the DOM to load and update prices
document.addEventListener('DOMContentLoaded', updateProductPrices);

document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".whats-new-row");
    const prevButton = document.getElementById("wnBtnPrev");
    const nextButton = document.getElementById("wnBtnNext");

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
        const itemWidth = container.querySelector(".item-whats-new").offsetWidth;
        scrollByAmount(-itemWidth * 4); // Number of items to scroll
    });

    nextButton.addEventListener("click", () => {
        const itemWidth = container.querySelector(".item-whats-new").offsetWidth;
        scrollByAmount(itemWidth * 4); // Number of items to scroll
    });

    // Sync button states with scrollbar
    container.addEventListener("scroll", updateButtonStates);

    // Initialize button states on page load
    updateButtonStates();
});
