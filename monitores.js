document.addEventListener('DOMContentLoaded', function() {
    const productListContainer = document.getElementById('product-list');
    const filterButton = document.querySelector('.filter-button');
    const sidebar = document.querySelector('.sidebar');

    // Acessa o array de produtos globais do scriptt.js
    const allProducts = window.allProducts;
    
    // Lista de categorias de monitores
    const monitorCategories = ['monitor', 'monitor gamer', 'monitor curvo'];

    // Filtra apenas os produtos que pertencem a uma das categorias de monitores
    let monitorProducts = allProducts.filter(product => {
        const category = product.category ? product.category.toLowerCase() : '';
        return monitorCategories.includes(category);
    });

    // Função para renderizar os produtos na tela
    function renderProducts(productsToRender) {
        productListContainer.innerHTML = ''; // Limpa a lista atual

        if (productsToRender.length === 0) {
            productListContainer.innerHTML = '<p class="no-products-message">Nenhum produto encontrado com os filtros selecionados.</p>';
            return;
        }

        productsToRender.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">R$ ${product.price.toFixed(2).replace('.', ',')}</p>
                <button class="view-product-btn" data-id="${product.id}">Ver Produto</button>
            `;
            productListContainer.appendChild(productCard);
        });
    }

    // Função de filtragem principal
    function filterProducts() {
        let filteredProducts = monitorProducts;

        // Filtro por marcas
        const selectedBrands = Array.from(sidebar.querySelectorAll('input[type="checkbox"][data-filter="brand"]:checked')).map(cb => cb.value.toLowerCase());
        if (selectedBrands.length > 0) {
            filteredProducts = filteredProducts.filter(product => {
                const brand = product.brand ? product.brand.toLowerCase() : '';
                return selectedBrands.includes(brand);
            });
        }

        // Filtro por características
        const selectedFeatures = Array.from(sidebar.querySelectorAll('input[type="checkbox"][data-filter="feature"]:checked')).map(cb => cb.value.toLowerCase());
        if (selectedFeatures.length > 0) {
            filteredProducts = filteredProducts.filter(product => {
                const features = product.features ? product.features.map(f => f.toLowerCase()) : [];
                return selectedFeatures.every(sf => features.includes(sf));
            });
        }

        // Filtro por preços
        const selectedPrices = Array.from(sidebar.querySelectorAll('input[type="checkbox"][data-filter="price"]:checked')).map(cb => cb.value);
        if (selectedPrices.length > 0) {
            filteredProducts = filteredProducts.filter(product => {
                let isMatch = false;
                selectedPrices.forEach(range => {
                    const [minStr, maxStr] = range.split('-').map(s => s.trim());
                    const min = parseFloat(minStr);
                    const max = parseFloat(maxStr);

                    if (product.price >= min && product.price <= max) {
                        isMatch = true;
                    }
                });
                return isMatch;
            });
        }

        renderProducts(filteredProducts);
    }

    // Adiciona o event listener ao botão de filtrar
    filterButton.addEventListener('click', filterProducts);

    // Renderiza os produtos de monitores na carga inicial da página
    if (allProducts) {
        renderProducts(monitorProducts);
    } else {
        console.error('O array de produtos não foi encontrado. Verifique se o scriptt.js foi carregado corretamente.');
    }

    // Adiciona o event listener para os botões "Ver Produto" (delegação de evento)
    productListContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('view-product-btn')) {
            const productId = parseInt(e.target.dataset.id);
            const product = allProducts.find(p => p.id === productId);

            if (product) {
                localStorage.setItem('selectedProduct', JSON.stringify(product));
                window.location.href = 'product.html';
            }
        }
    });

    // Lógica para abrir o modal do carrinho
    const openCartModalBtn = document.getElementById('open-cart-modal');
    const cartModal = document.getElementById('cart-modal');
    const closeCartModalBtn = document.getElementById('close-cart-modal');

    if (openCartModalBtn) {
        openCartModalBtn.addEventListener('click', () => {
            if (cartModal) {
                cartModal.style.display = 'block';
            }
        });
    }

    if (closeCartModalBtn) {
        closeCartModalBtn.addEventListener('click', () => {
            if (cartModal) {
                cartModal.style.display = 'none';
            }
        });
    }

    window.addEventListener('click', (event) => {
        if (event.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });
});