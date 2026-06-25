

document.addEventListener("DOMContentLoaded", () => {
    const colorButtons = document.querySelectorAll(".color__options__buttons button");
    const storageButtons = document.querySelectorAll(".storage__options__buttons button");
    const colorChosenElement = document.querySelector(".color-option-chosen");
    const storageChosenElement = document.querySelector(".storage-option-chosen");

    // Update display text for selected color and storage
    const updateChosenDisplay = () => {
        const activeColorButton = document.querySelector(".color__options__buttons button.active");
        const activeStorageButton = document.querySelector(".storage__options__buttons button.active");

        setTimeout(() => {
            if (activeColorButton && colorChosenElement) {
                colorChosenElement.textContent = activeColorButton.textContent.trim();
            }
            if (activeStorageButton && storageChosenElement) {
                storageChosenElement.textContent = activeStorageButton.textContent.trim() + 'GB';
            }
        }, 2);


    };

    // Dynamically update button titles based on active state
    const updateButtonTitles = () => {
        colorButtons.forEach(button => {
            button.title = button.classList.contains("active")
                ? `${button.textContent} currently selected`
                : `Select color: ${button.textContent}`;
        });
        storageButtons.forEach(button => {
            button.title = button.classList.contains("active")
                ? `${button.textContent} currently selected`
                : `Select storage: ${button.textContent}`;
        });
    };

    // MutationObserver to watch for changes in the active button class
    const observerConfig = { attributes: true, attributeFilter: ['class'] };

    // Start observing color buttons for changes in the class attribute
    colorButtons.forEach(button => {
        const observer = new MutationObserver(() => {
            updateButtonTitles();
            updateChosenDisplay();
        });
        observer.observe(button, observerConfig);
    });

    // Start observing storage buttons for changes in the class attribute
    storageButtons.forEach(button => {
        const observer = new MutationObserver(() => {
            updateButtonTitles();
            updateChosenDisplay();
        });
        observer.observe(button, observerConfig);
    });

    // Initialize button titles and display when page loads
    updateButtonTitles();
    updateChosenDisplay();


    // Add event listeners to each storage button
    storageButtons.forEach((button) => {
        button.addEventListener("click", () => {
            setTimeout(() => {
                updatePriceAndActiveButton(button);
            }, 5);
        });
    });
});



document.addEventListener("DOMContentLoaded", () => {
    const galleryImages = document.querySelectorAll(".image__galley ol img");
    const sliderSection = document.querySelector(".xYmDf");
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    const MAX_RETRIES = 5;
    const RETRY_DELAY = 1000;

    // PC Behavior: Update slider on gallery click
    const updatePCSlider = () => {
        const colorButtons = document.querySelectorAll(".color__options__buttons button");

        const updateSlider = (image, index) => {

            setTimeout(() => {

                galleryImages.forEach((img) => img.classList.remove("active"));
                colorButtons.forEach((btn) => btn.classList.remove("active"));

                image.classList.add("active");
                if (colorButtons[index]) {
                    colorButtons[index].classList.add("active");
                }

                // Update the main slider image
                sliderSection.innerHTML = ""; // Clear previous image
                const imgClone = image.cloneNode(true);

                // Lazy load: Set `src` from `data-src` for the slider image
                if (imgClone.dataset.src) {
                    imgClone.src = imgClone.dataset.src;
                    imgClone.onload = () => imgClone.style.opacity = 1;
                    imgClone.onload = () => imgClone.style.transition = "opacity 0.3s ease";
                }

                imgClone.classList.add("image__slider__image");
                sliderSection.appendChild(imgClone);

                initializeZoomFunctionality();

            }, 100);
        };

        const initializeSlider = () => {
            updateSlider(galleryImages[0], 0); // Display the first image and sync the first button
        };

        // Add event listeners to gallery images
        galleryImages.forEach((image, index) => {
            image.addEventListener("click", () => updateSlider(image, index));
            image.addEventListener("mouseover", () => {
                updateSlider(image, index);
            });
        });

        // Add event listeners to color buttons
        colorButtons.forEach((button, index) => {
            button.addEventListener("click", () => {
                if (galleryImages[index]) {
                    updateSlider(galleryImages[index], index);
                }
            });
        });

        // Initialize the slider on page load
        initializeSlider();
    };

    const initializeZoomFunctionality = () => {
        const sliderImageContainer = document.querySelector(".image__slider__section");
        let zoomedIn = false;
        // Ignore clicks on the search button

        const toggleZoom = (e) => {

            const img = sliderImageContainer.querySelector(".image__slider__image");
            if (!img) return;

            if (zoomedIn) {
                // Smoothly reset transformOrigin BEFORE zooming out
                img.style.transition = "transform 0.3s ease";
                img.style.transform = "scale(1)";
                sliderImageContainer.removeEventListener("mousemove", moveZoom);
            } else {
                img.style.transition = "transform 0.3s ease";
                img.style.transform = "scale(1.6)";
                updateZoomPosition(e, img); // Immediately position on click
                sliderImageContainer.addEventListener("mousemove", moveZoom);
            }

            zoomedIn = !zoomedIn;
            img.style.cursor = zoomedIn ? "zoom-out" : "zoom-in";
        };

        const updateZoomPosition = (e, img) => {
            const rect = img.getBoundingClientRect();
            const xPercent = ((e.clientX - rect.left) / rect.width) * 100;
            const yPercent = ((e.clientY - rect.top) / rect.height) * 100;

            img.style.transformOrigin = `${xPercent}% ${yPercent}%`;
        };

        const moveZoom = (e) => {
            const img = sliderImageContainer.querySelector(".image__slider__image");
            if (!img || !zoomedIn) return;
            updateZoomPosition(e, img);
        };

        const resetZoom = () => {
            if (zoomedIn) toggleZoom(); // Exit zoom mode
        };

        sliderImageContainer.addEventListener("click", (e) => {
            if (!e.target.closest(".search-button")) {
                toggleZoom(e);
            }
        });

        sliderImageContainer.addEventListener("mouseleave", resetZoom);
    };


    // Mobile Behavior: Load all images into the slider
    const updateMobileSlider = () => {

        galleryImages.forEach((image) => {
            const imgClone = image.cloneNode(true);
            imgClone.classList.add("image__slider__image");

            // Set a placeholder `src` to avoid loading issues
            imgClone.setAttribute("src", "placeholder.jpg");

            // Set the `data-src` for lazy loading
            imgClone.setAttribute("data-src", image.getAttribute("data-src"));

            sliderSection.appendChild(imgClone);
        });

        // Lazy load images with retry logic
        const lazyLoadImages = () => {
            const images = sliderSection.querySelectorAll(".xYmDf img");
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            loadImageWithRetry(img, 0);
                            observer.unobserve(img);
                        }
                    }
                });
            });

            images.forEach((img) => observer.observe(img));
        };
        lazyLoadImages();

        // Active button syncing based on snapped image
        const initializeMobileState = () => {
            const colorButtons = document.querySelectorAll(".color__options__buttons button");
            const firstImage = sliderSection.querySelector(".image__slider__image");
            const galleryImages = document.querySelectorAll(".image__galley img");

            // Ensure the first slider image is in view and active
            if (firstImage) {
                firstImage.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
                firstImage.classList.add("active");
            }

            // Set the first color button as active
            /*             if (colorButtons.length > 0) {
                            colorButtons.forEach((btn) => btn.classList.remove("active"));
                            colorButtons[0].classList.add("active");
                        } */

            // Set the first gallery image as active
            if (galleryImages.length > 0) {
                galleryImages.forEach((img) => img.classList.remove("active"));
                galleryImages[0].classList.add("active");
            }
        };

        const syncActiveButton = () => {
            const sliderImages = sliderSection.querySelectorAll(".image__slider__image");
            const colorButtons = document.querySelectorAll(".color__options__buttons button");
            const galleryImages = document.querySelectorAll(".image__galley img");

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            const index = Array.from(sliderImages).indexOf(entry.target);

                            // Sync active button with the visible slider image
                            colorButtons.forEach((btn) => btn.classList.remove("active"));
                            colorButtons[index]?.classList.add("active");

                            // Sync active gallery image
                            galleryImages.forEach((img) => img.classList.remove("active"));
                            galleryImages[index]?.classList.add("active");
                        }
                    });
                },
                { threshold: 0.6 } // Trigger observer when 60% of the image is visible
            );

            // Observe each slider image and force an initial check
            sliderImages.forEach((img) => {
                observer.observe(img);
                observer.trigger && observer.trigger(); // Force immediate check if supported
            });
        };

        const initializeColorButtonSync = () => {
            const colorButtons = document.querySelectorAll(".color__options__buttons button");
            const galleryImages = document.querySelectorAll(".image__galley img");
            const sliderImages = sliderSection.querySelectorAll(".image__slider__image");

            colorButtons.forEach((button, index) => {
                button.addEventListener("click", () => {
                    // Remove active class from all buttons and images
                    colorButtons.forEach((btn) => btn.classList.remove("active"));
                    galleryImages.forEach((img) => img.classList.remove("active"));
                    sliderImages.forEach((img) => img.classList.remove("active"));

                    // Set the clicked button as active
                    button.classList.add("active");

                    // Set the corresponding gallery image as active
                    if (galleryImages[index]) {
                        galleryImages[index].classList.add("active");
                    }

                    // Scroll the corresponding slider image into view and set it as active
                    if (sliderImages[index]) {
                        sliderImages[index].classList.add("active");
                        sliderImages[index].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
                    }
                });
            });
        };

        const initializeGalleryDots = () => {
            const slider = document.getElementById('xYmDf');
            const dotsContainer = document.getElementById('img-gallery-dots');
            const images = slider.querySelectorAll('.image__slider__image');

            // Generate dots based on the number of images
            images.forEach((_, index) => {
                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (index === 0) dot.classList.add('active'); // First dot active by default
                dotsContainer.appendChild(dot);

                // Add click event for manual navigation
                dot.addEventListener('click', () => {
                    // Scroll the corresponding image into view
                    images[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                });
            });

            const dots = dotsContainer.querySelectorAll('.dot');

            // Sync dots with the visible image using IntersectionObserver
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            const index = Array.from(images).indexOf(entry.target);

                            // Update active dot
                            dots.forEach((dot) => dot.classList.remove('active'));
                            dots[index]?.classList.add('active');
                        }
                    });
                },
                { threshold: 0.6 } // Adjust the threshold as needed
            );

            // Observe all images
            images.forEach((img) => observer.observe(img));
        };

        // Call the function to initialize dots
        initializeGalleryDots();


        initializeMobileState();
        syncActiveButton();
        initializeColorButtonSync();

    };

    const loadImageWithRetry = (img, retryCount) => {
        const src = img.dataset.src;
        const retry = () => {
            if (retryCount < MAX_RETRIES) {
                setTimeout(() => {
                    img.src = src;
                    img.onload = () => {
                        img.style.opacity = 1;
                        console.log(`Image loaded successfully after ${retryCount + 1} attempt(s)`);
                    };
                    img.onerror = () => {
                        console.log(`Image failed to load. Retrying... (${retryCount + 1})`);
                        loadImageWithRetry(img, retryCount + 1);
                    };
                }, RETRY_DELAY);
            } else {
                console.log(`Image failed to load after ${MAX_RETRIES} attempts.`);
            }
        };

        retry();
    };

    const lazyLoadGalleryImages = () => {
        const galleryImages = document.querySelectorAll(".image__galley ol img");

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    let retryCount = 0;
                    const maxRetries = 5;
                    const retryDelay = 2000;

                    const loadImage = () => {
                        if (img.dataset.src) {
                            img.src = img.dataset.src;

                            img.onload = () => {
                                img.classList.add("loaded");
                                observer.unobserve(img);
                            };

                            img.onerror = () => {
                                if (retryCount < maxRetries) {
                                    retryCount++;
                                    console.log(`Retrying image load... attempt ${retryCount}`);
                                    setTimeout(loadImage, retryDelay);
                                } else {
                                    console.error("Failed to load image after multiple retries");
                                    observer.unobserve(img);
                                }
                            };
                        }
                    };

                    loadImage();
                }
            });
        });

        galleryImages.forEach((img) => observer.observe(img));

    };


    // Switch functionality based on viewport size
    if (isMobile) {
        updateMobileSlider();
        lazyLoadGalleryImages();
    } else {
        updatePCSlider();
    }

    // Handle viewport resizing
    window.addEventListener("resize", () => {
        const isNowMobile = window.matchMedia("(max-width: 768px)").matches;

        if (isNowMobile && !sliderSection.hasChildNodes()) {
            updateMobileSlider();
        } else if (!isNowMobile) {
            sliderSection.innerHTML = ""; // Clear the slider for PC behavior
            updatePCSlider();
        }
    });
});

