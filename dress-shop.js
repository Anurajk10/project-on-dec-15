document.addEventListener('DOMContentLoaded', () => {
    const products = [
        { id: 1, name: 'Classic Blue Jeans', brand: 'Brand A', gender: 'Men', price: 59.99, image: 'https://via.placeholder.com/250/0000FF/FFFFFF?text=Jeans' },
        { id: 2, name: 'Summer Floral Dress', brand: 'Brand B', gender: 'Women', price: 79.99, image: 'https://via.placeholder.com/250/FFC0CB/000000?text=Dress' },
        { id: 3, name: 'Kids Graphic Tee', brand: 'Brand C', gender: 'Kids', price: 19.99, image: 'https://via.placeholder.com/250/FFFF00/000000?text=Tee' },
        { id: 4, name: 'Formal Black Suit', brand: 'Brand A', gender: 'Men', price: 199.99, image: 'https://via.placeholder.com/250/000000/FFFFFF?text=Suit' },
        { id: 5, name: 'Elegant Evening Gown', brand: 'Brand B', gender: 'Women', price: 249.99, image: 'https://via.placeholder.com/250/800080/FFFFFF?text=Gown' },
        { id: 6, name: 'Cute Cartoon Onesie', brand: 'Brand C', gender: 'Kids', price: 29.99, image: 'https://via.placeholder.com/250/ADD8E6/000000?text=Onesie' },
        { id: 7, name: 'Leather Biker Jacket', brand: 'Brand A', gender: 'Men', price: 149.99, image: 'https://via.placeholder.com/250/A52A2A/FFFFFF?text=Jacket' },
        { id: 8, name: 'High-Waisted Skirt', brand: 'Brand B', gender: 'Women', price: 49.99, image: 'https://via.placeholder.com/250/FF69B4/FFFFFF?text=Skirt' },
    ];

    const productGrid = document.querySelector('.product-grid');
    const brandFilters = document.querySelectorAll('input[name="brand"]');
    const genderFilters = document.querySelectorAll('input[name="gender"]');
    const priceMinInput = document.getElementById('price-min');
    const priceMaxInput = document.getElementById('price-max');

    const renderProducts = (filteredProducts) => {
        productGrid.innerHTML = '';
        filteredProducts.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="brand-name">${product.brand}</p>
                    <p class="gender-category">${product.gender}</p>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="view-details-btn">View Details</button>
                </div>
            `;
            productGrid.appendChild(card);
        });
    };

    const applyFilters = () => {
        const selectedBrands = Array.from(brandFilters).filter(cb => cb.checked).map(cb => cb.value);
        const selectedGenders = Array.from(genderFilters).filter(cb => cb.checked).map(cb => cb.value);
        const minPrice = parseFloat(priceMinInput.value) || 0;
        const maxPrice = parseFloat(priceMaxInput.value) || Infinity;

        const filteredProducts = products.filter(product => {
            const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(product.brand.toLowerCase().replace(' ', '-'));
            const genderMatch = selectedGenders.length === 0 || selectedGenders.includes(product.gender.toLowerCase());
            const priceMatch = product.price >= minPrice && product.price <= maxPrice;
            return brandMatch && genderMatch && priceMatch;
        });

        renderProducts(filteredProducts);
    };

    brandFilters.forEach(cb => cb.addEventListener('change', applyFilters));
    genderFilters.forEach(cb => cb.addEventListener('change', applyFilters));
    priceMinInput.addEventListener('input', applyFilters);
    priceMaxInput.addEventListener('input', applyFilters);

    renderProducts(products); // Initial render
});