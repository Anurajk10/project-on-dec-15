document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Element Selections ---
    const signTextInput = document.getElementById('sign-text');
    const fontThemeSelect = document.getElementById('font-theme');
    const fontSearchInput = document.getElementById('sign-font-search');
    const fontSelect = document.getElementById('sign-font-select');
    const letterTypeButtons = document.querySelectorAll('.toggle-buttons button');
    const letterHeightButtons = document.querySelectorAll('.segmented-buttons button');
    const letterMaterialSelect = document.getElementById('letter-material');
    const floorTypeSelect = document.getElementById('floor-type');
    const logoUploadButton = document.getElementById('logo-upload-button');
    const logoUploadInput = document.getElementById('logo-upload-input');
    const logoPreview = document.getElementById('logo-preview');
    const logoPreviewContainer = document.getElementById('logo-preview-container');
    const removeLogoButton = document.getElementById('remove-logo-button');
    const customHeightContainer = document.getElementById('custom-height-container');
    const customHeightInput = document.getElementById('custom-height-input');
    const currencySelect = document.getElementById('currency');
    const quoteButton = document.querySelector('.quote-button');
    const currencySymbols = document.querySelectorAll('.currency-symbol');

    // --- Summary Panel Elements ---
    const textLengthSpan = document.getElementById('summary-text-length');
    const letterTypeSpan = document.getElementById('summary-letter-type');
    const materialSpan = document.getElementById('summary-material');
    const heightSpan = document.getElementById('summary-height');
    const letterPriceSpan = document.getElementById('letter-price');
    const totalPriceP = document.getElementById('total-price');

    // --- State Management ---
    let hasLogo = false;
    const initialFontOptions = Array.from(fontSelect.options).map(option => option.textContent);

    // --- Pricing Configuration ---
    const PRICING_CONFIG = {
        heightPerCm: 2.5,
        baseLogoPrice: 100,
        type: { 'Lighted': 1.5, 'Non-Lighted': 1 },
        material: { 'Acrylic': 1, 'Wood': 1.1, 'Metal': 1.2 },
        font: {
            'Arial': 1,
            'Verdana': 1.05,
            'Helvetica': 1.02,
            'Times New Roman': 1.1,
            'Courier New': 1.08,
            'Georgia': 1.06
        },
        fontTheme: {
            'Classic 3D: Bold with 3D shadow effect': 1,
            'Neon Style: Glowing effect': 1.2,
            'Vintage Look: Rustic and weathered': 1.1
        },
        floorType: { 'No Floor': 0, 'Basic Stand': 50, 'Premium Stand': 150 },
        currency: {
            'AED': { symbol: 'AED', rate: 1 },
            'USD': { symbol: '$', rate: 0.27 },
            'EUR': { symbol: '€', rate: 0.25 }
        }
    };

    // --- Helper function to activate buttons ---
    const setActiveButton = (buttons, value, isNumeric = false) => {
        let valueFound = false;
        buttons.forEach(btn => {
            const btnValue = isNumeric ? parseInt(btn.textContent.replace('cm', '')) : btn.textContent;
            if (btnValue === value) {
                btn.classList.add('active');
                valueFound = true;
            } else {
                btn.classList.remove('active');
            }
        });
        return valueFound;
    };

    // --- Main Calculation and UI Update Function ---
    const updateSummary = () => {
        const text = signTextInput.value;
        const textLength = text.length;
        const font = fontSelect.value;
        const fontTheme = fontThemeSelect.value;
        const letterType = document.querySelector('.toggle-buttons button.active').textContent;
        const activeHeightButton = Array.from(letterHeightButtons).find(btn => btn.classList.contains('active'));
        const letterHeightValue = activeHeightButton ? activeHeightButton.textContent : '0cm';
        const letterMaterial = letterMaterialSelect.value;
        const floorType = floorTypeSelect.value;
        const selectedCurrency = currencySelect.value;
        const currencyInfo = PRICING_CONFIG.currency[selectedCurrency];

        let letterHeightCm = 0;
        if (letterHeightValue === 'Custom') {
            letterHeightCm = parseFloat(customHeightInput.value) || 0;
        } else {
            letterHeightCm = parseFloat(letterHeightValue.replace('cm', ''));
        }

        const heightPrice = letterHeightCm * PRICING_CONFIG.heightPerCm;
        const typeMultiplier = PRICING_CONFIG.type[letterType] || 1;
        const materialMultiplier = PRICING_CONFIG.material[letterMaterial] || 1;
        const fontMultiplier = PRICING_CONFIG.font[font] || 1;
        const fontThemeMultiplier = PRICING_CONFIG.fontTheme[fontTheme] || 1;

        const letterPriceAED = textLength * heightPrice * typeMultiplier * materialMultiplier * fontMultiplier * fontThemeMultiplier;
        const floorPrice = PRICING_CONFIG.floorType[floorType] || 0;
        const logoPrice = hasLogo ? PRICING_CONFIG.baseLogoPrice : 0;
        const totalPriceAED = letterPriceAED + floorPrice + logoPrice;

        const finalLetterPrice = letterPriceAED * currencyInfo.rate;
        const finalTotalPrice = totalPriceAED * currencyInfo.rate;

        textLengthSpan.textContent = `${textLength} characters`;
        letterTypeSpan.textContent = letterType;
        materialSpan.textContent = letterMaterial;
        heightSpan.textContent = `${letterHeightCm} cm`;
        letterPriceSpan.textContent = finalLetterPrice.toFixed(2);
        totalPriceP.textContent = finalTotalPrice.toFixed(2);
        currencySymbols.forEach(span => span.textContent = currencyInfo.symbol);
    };

    // --- Event Listeners ---
    signTextInput.addEventListener('input', updateSummary);
    fontThemeSelect.addEventListener('change', updateSummary);
    fontSelect.addEventListener('change', updateSummary);
    letterMaterialSelect.addEventListener('change', updateSummary);
    floorTypeSelect.addEventListener('change', updateSummary);
    customHeightInput.addEventListener('input', updateSummary);
    currencySelect.addEventListener('change', updateSummary);

    fontSearchInput.addEventListener('input', () => {
        const searchTerm = fontSearchInput.value.toLowerCase();
        const filteredFonts = initialFontOptions.filter(font => font.toLowerCase().includes(searchTerm));

        fontSelect.innerHTML = '';
        filteredFonts.forEach(font => {
            const option = document.createElement('option');
            option.textContent = font;
            fontSelect.appendChild(option);
        });
        updateSummary();
    });

    logoUploadButton.addEventListener('click', () => {
        logoUploadInput.click();
    });

    logoUploadInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            hasLogo = true;
            const reader = new FileReader();
            reader.onload = function(e) {
                logoPreview.src = e.target.result;
                logoPreviewContainer.style.display = 'block';
                logoUploadButton.classList.add('hidden');
            }
            reader.readAsDataURL(file);

            mockAIService(file).then(data => {
                signTextInput.value = data.text;
                fontSelect.value = data.font;
                letterMaterialSelect.value = data.material;

                setActiveButton(letterTypeButtons, data.letterType);
                const heightFound = setActiveButton(letterHeightButtons, data.height, true);

                if (!heightFound) {
                    const customButton = Array.from(letterHeightButtons).find(btn => btn.textContent === 'Custom');
                    if (customButton) {
                        setActiveButton(letterHeightButtons, 'Custom');
                        customHeightContainer.style.display = 'block';
                        customHeightInput.value = data.height;
                    }
                }

                updateSummary();
            });
        } else {
            hasLogo = false;
        }
        updateSummary();
    });

    removeLogoButton.addEventListener('click', () => {
        logoUploadInput.value = '';
        hasLogo = false;
        logoPreview.src = '#';
        logoPreviewContainer.style.display = 'none';
        logoUploadButton.classList.remove('hidden');
        updateSummary();
    });

    quoteButton.addEventListener('click', () => {
        alert('Thank you for your request! We will be in touch shortly.');
    });

    letterTypeButtons.forEach(button => {
        button.addEventListener('click', () => {
            letterTypeButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            updateSummary();
        });
    });

    letterHeightButtons.forEach(button => {
        button.addEventListener('click', () => {
            letterHeightButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            customHeightContainer.style.display = (button.textContent === 'Custom') ? 'block' : 'none';
            updateSummary();
        });
    });

    // --- Mock AI Service ---
    const mockAIService = (imageData) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                console.log('AI Service processing image:', imageData.name);
                resolve({
                    text: "Your Text",
                    font: "Arial",
                    height: 25,
                    material: "Wood",
                    letterType: "Lighted"
                });
            }, 1000);
        });
    };

    // --- Initial Calculation ---
    updateSummary();
});
