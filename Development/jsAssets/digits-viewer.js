
document.addEventListener("DOMContentLoaded", () => {

    // Config

    const DATA_PATH = "/jsAssets/mnist_data";
    const FILE_PREFIX = "js_mnist_digit";
    const DATA_SPLIT = "train";

    const IMAGE_SIZE = 28;
    const PIXEL_SIZE = 10;

    // Get HTML Elements

    const digitSelector = document.getElementById("digit-selector");
    const nextButton = document.getElementById("next-entry");
    const entryCounter = document.getElementById("entry-counter");

    const canvas = document.getElementById("mnist-image");
    const ctx = canvas.getContext("2d");

    const pixelPreview = document.getElementById("pixel-preview");
    const featureLabel = document.getElementById("feature-label");
    const pixelValue = document.getElementById("pixel-value");
    const pixelCoordinates = document.getElementById("pixel-coordinates");

    const status = document.getElementById("mnist-status");

    // State Variables

    let currentDataset = null;
    let currentImages = [];

    let currentIndex = 0;
    let selectedPixel = 0;

    // Cache already loaded datasets
    const datasetCache = {};

    // Load Data from JSONs

    async function loadDigit(digit) {

        status.textContent = "Caricando il dataset...";

        try {

            // Load JSON only if not already cached
            if (!datasetCache[digit]) {

                const filename =
                    `${FILE_PREFIX}_${digit}.json`;

                const response = await fetch(
                    `${DATA_PATH}/${filename}`
                );

                if (!response.ok) {
                    throw new Error(
                        `Unable to load ${filename}: ${response.status}`
                    );
                }

                datasetCache[digit] = await response.json();
            }

            currentDataset = datasetCache[digit];

            currentImages =
                currentDataset[`${DATA_SPLIT}_images`];

            if (!currentImages || currentImages.length === 0) {
                throw new Error("Il dataset è vuoto.");
            }

            // Reset navigation
            currentIndex = 0;
            selectedPixel = 0;

            status.textContent = "";

            showCurrentEntry();

        } catch (error) {

            status.textContent = error.message;
            console.error(error);

        }
    }

    // Display Selected Entry

    function showCurrentEntry() {

        const image = currentImages[currentIndex];

        drawImage(image);
        updateSelectedPixel(image, selectedPixel);

        entryCounter.textContent =
            `Cifra ${currentIndex + 1} / ${currentImages.length}`;
    }

    // Draw Image MNIST

    function drawImage(image) {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        for (let row = 0; row < IMAGE_SIZE; row++) {

            for (let col = 0; col < IMAGE_SIZE; col++) {

                const value = image[row][col];

                ctx.fillStyle =
                    `rgb(${value}, ${value}, ${value})`;

                ctx.fillRect(
                    col * PIXEL_SIZE,
                    row * PIXEL_SIZE,
                    PIXEL_SIZE,
                    PIXEL_SIZE
                );

            }
        }

        // Draw selected pixel outline
        const selectedRow = Math.floor(
            selectedPixel / IMAGE_SIZE
        );

        const selectedCol = selectedPixel % IMAGE_SIZE;

        ctx.strokeStyle = "#00e676";
        ctx.lineWidth = 2;

        ctx.strokeRect(
            selectedCol * PIXEL_SIZE + 1,
            selectedRow * PIXEL_SIZE + 1,
            PIXEL_SIZE - 2,
            PIXEL_SIZE - 2
        );
    }

    // Update Selected Pixel

    function updateSelectedPixel(image, featureIndex) {

        const row = Math.floor(
            featureIndex / IMAGE_SIZE
        );

        const col = featureIndex % IMAGE_SIZE;

        const value = image[row][col];

        // Update right-side visualization
        pixelPreview.style.backgroundColor =
            `rgb(${value}, ${value}, ${value})`;

        featureLabel.textContent =
            `Feature ${featureIndex}`;

        pixelValue.textContent = value;

        pixelCoordinates.textContent =
            `Riga: ${row}, Colonna: ${col}`;
    }

    // Pixel Click Implementation

    canvas.addEventListener("click", (event) => {

        if (!currentImages.length) return;

        const rect = canvas.getBoundingClientRect();

        // Convert mouse coordinates to pixel coordinates
        const col = Math.floor(
            (event.clientX - rect.left) /
            rect.width * IMAGE_SIZE
        );

        const row = Math.floor(
            (event.clientY - rect.top) /
            rect.height * IMAGE_SIZE
        );

        // Flattened array index
        selectedPixel = row * IMAGE_SIZE + col;

        const image = currentImages[currentIndex];

        drawImage(image);
        updateSelectedPixel(image, selectedPixel);

    });

    // Next Entry Listener

    nextButton.addEventListener("click", () => {

        if (!currentImages.length) return;

        currentIndex++;

        // Return to first entry after the last one
        if (currentIndex >= currentImages.length) {
            currentIndex = 0;
        }

        selectedPixel = 0;

        showCurrentEntry();

    });

    // Listener Change Digit

    digitSelector.addEventListener("change", () => {

        loadDigit(digitSelector.value);

    });

    // Initialize

    loadDigit(digitSelector.value);

});
