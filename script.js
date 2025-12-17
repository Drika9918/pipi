document.addEventListener('DOMContentLoaded', function() {
    // ==========================================================
    // 1. DADOS E VARIÁVEIS GLOBAIS
    // ==========================================================

    const allProducts = [
        // ... (Sua lista de produtos completa)
        {
            id: 1,
            name: 'Placa Mãe A520-A-V1.0 ADM AM4 - Angthumb',
            price: 339.90,
            image: 'image-removebg-preview.png',
            description: 'Marca Angthumb, Modelo A520-A, CPU - AM4, Memória - 2 Slots, Tecnologia - canal duplo DDR4...',
            details: ['Marca Angthumb', 'Modelo A520-A', 'CPU - AM4', 'Memória - 2 Slots', 'SSD Sata 4', 'M2 1', 'USB 8', 'Rede Gigalan RJ45'],
            warranty: 'Garantia 1 Ano - Assitencia Tecnica Nacional',
            payment: 'Cartão de crédito, Pix, Boleto'
        },
        {
            id: 2,
            name: 'Placa Mãe H610M-A Intel Core i9, i7, i5, i3, Pentium e Celeron de 13...',
            price: 398.99,
            image: 'image__1_-removebg-preview.png',
            description: 'Placa-mãe de alta performance para processadores Intel Core de 13ª Geração. Ideal para montagens de PC gamer e workstations.',
            details: [],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto'
        },
        {
            id: 3,
            name: 'Placa Mãe B450 AO2 - AM4 L - Angthumb',
            price: 419.90,
            image: '71Py7pmSbuL._AC_SX679_-removebg-preview (1).png',
            description: 'Placa-mãe B450 com soquete AM4, perfeita para processadores AMD Ryzen de segunda e terceira geração. Suporta overclocking e oferece excelente desempenho.',
            details: [],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto'
        },
        {
            id: 4,
            name: 'Asus Rog Phone 6 256 GB Phantom black 8 GB RAM',
            price: 4588.00,
            image: 'D_NQ_NP_746941-MLU77156916376_072024-O__1_-removebg-preview.png',
            description: 'Smartphone gamer de alto desempenho com processador Snapdragon 8+, 8GB de RAM e 256GB de armazenamento. Ideal para jogos mobile.',
            details: [],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto'
        },
        {
            id: 5,
            name: 'Smartphone Samsung Galaxy S24 Ultra 6,8" Galaxy AI 256GB Titânio Preto 5G 12GB RAM Câm. Quádrupla 200MP + Selfie 12MP Bateria 5000mAh Dual Chip',
            price: 4990.00,
            image: '0033a48af0e3f87a570ddbd42e456214-removebg-preview (1).png',
            description: 'O smartphone mais avançado da Samsung, com câmera de 200MP, inteligência artificial e tela AMOLED de 6,8 polegadas.',
            details: [],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto'
        },
        {
            id: 6,
            name: 'Realme GT6 Dual SIM 256 GB Verde 12 GB RAM',
            price: 4419.00,
            image: 'placamae.png',
            description: 'Smartphone Realme com processador de última geração, 12GB de RAM e 256GB de armazenamento. Bateria de longa duração e carregamento ultra-rápido.',
            details: [],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto'
        },
        {
            id: 7,
            name: 'Teclado Evolut EG206 Hawke Gamer Com Fio',
            price: 64.90,
            image: 'image__2_-removebg-preview.png',
            description: 'Teclado gamer com iluminação RGB, switches mecânicos e design ergonômico. Perfeito para longas sessões de jogo.',
            details: [],
            warranty: 'Garantia de 6 meses',
            payment: 'Cartão de crédito, Pix, Boleto'
        },
        {
            id: 8,
            name: 'Headset Fone Vinik Go Play FM85 com Microfone P2 Preto',
            price: 50.90,
            image: 'OIP-removebg-preview.png',
            description: 'Headset com microfone ajustável, som de alta qualidade e conector P2. Ideal para chamadas de vídeo, jogos e música.',
            details: [],
            warranty: 'Garantia de 6 meses',
            payment: 'Cartão de crédito, Pix, Boleto'
        },
        {
            id: 9,
            name: 'Mouse Gamer GFire Led Rainbow MGG016',
            price: 30.00,
            image: 'th111-removebg-preview.png',
            description: 'Mouse gamer com iluminação RGB, sensor óptico de alta precisão e design ergonômico. Perfeito para jogos FPS e MOBA.',
            details: [],
            warranty: 'Garantia de 6 meses',
            payment: 'Cartão de crédito, Pix, Boleto'
        },
        {
            id: 10,
            name: 'PC Gamer Thermaltake LCGS Versa i570S...',
            price: 20092.00,
            image: '81A-kSebBRL._AC_SX679_-removebg-preview.png',
            description: 'PC gamer de alto desempenho com processador Intel Core™ i9-14900KF, 32GB de RAM e placa de vídeo NVIDIA GeForce® RTX 5070.',
            details: [],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto'
        },
        {
            id: 11,
            name: 'Cadeira Gamer EC3 Cyan THUNDERX3',
            price: 1223.00,
            image: '71se5EPcaIL._AC_SY879_-removebg-preview.png',
            description: 'Cadeira gamer com design ergonômico, almofadas para lombar e pescoço, e ajuste de altura e inclinação. Conforto e desempenho para longas sessões de jogo.',
            details: [],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto'
        },
        {
            id: 12,
            name: 'PC Gamer Extreme Core i9 11900F, RTX 4060 8GB...',
            price: 7999.00,
            image: '61KdJ51oAfL._AC_SX679_-removebg-preview.png',
            description: 'PC gamer de alto desempenho com processador Intel Core i9, 64GB de RAM e placa de vídeo RTX 4060. Perfeito para jogos em alta resolução.',
            details: [],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto'
        }
    ];
    
    // Torna a lista de produtos acessível globalmente (para o product.js)
    window.allProducts = allProducts; 
    
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    window.cartItems = cartItems; // Torna o carrinho acessível globalmente
    
    // Elementos do Modal do Carrinho
    const cartItemsContainer = document.querySelector('.cart-items');
    const subtotalElement = document.getElementById('subtotal');
    const totalElement = document.getElementById('total');
    const cartBadge = document.getElementById('cart-item-count');
    const modal = document.getElementById('cart-modal');
    const frete = 0; 
    
    // ==========================================================
    // 2. FUNÇÕES GLOBAIS DO CARRINHO
    // ==========================================================
    
    function formatPrice(price) {
        return `R$ ${price.toFixed(2).replace('.', ',')}`;
    }

    function saveCart() {
        localStorage.setItem('cartItems', JSON.stringify(window.cartItems));
        window.updateCartBadge(); 
    }

    // Função Global: Atualiza o contador de itens no ícone do carrinho
    window.updateCartBadge = function() {
        if (!cartBadge) return;
        const totalItems = window.cartItems.reduce((total, item) => total + item.quantity, 0);
        cartBadge.textContent = totalItems;
        cartBadge.style.display = totalItems > 0 ? 'inline-block' : 'none';
    }

    // Função Global: Abre o Modal
    window.openModal = function() {
        if(modal) modal.style.display = 'block';
    }
    
    // Função Global: Renderiza o carrinho 
    window.renderCart = function() {
        if (!cartItemsContainer || !subtotalElement || !totalElement) {
            window.updateCartBadge(); 
            return; 
        }

        cartItemsContainer.innerHTML = '';
        let subtotal = 0;

        if (window.cartItems.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-message">Seu carrinho está vazio.</p>';
        } else {
            window.cartItems.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.classList.add('cart-item');
                // IMPORTANTE: O HTML do item do carrinho DEVE ser o mesmo no script.js e product.js
                itemElement.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="item-image">
                    <div class="item-details">
                        <span class="item-name">${item.name}</span>
                        <span class="item-price">${formatPrice(item.price)}</span>
                        <div class="item-quantity">
                            <button class="decrease-btn" data-id="${item.id}">-</button>
                            <input type="number" value="${item.quantity}" min="1" readonly>
                            <button class="increase-btn" data-id="${item.id}">+</button>
                        </div>
                    </div>
                    <button class="remove-btn" data-id="${item.id}">Remover</button>
                `;
                cartItemsContainer.appendChild(itemElement);

                subtotal += item.price * item.quantity;
            });
        }
        
        subtotalElement.textContent = formatPrice(subtotal);
        const freteElement = document.getElementById('frete');
        if (freteElement) freteElement.textContent = formatPrice(frete);
        
        totalElement.textContent = formatPrice(subtotal + frete);
        
        window.updateCartBadge();
    }
    
    // Função Global: Adiciona item ao carrinho (Usada por product.js)
    window.addItemToCart = function(product) {
        const existingItem = window.cartItems.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            window.cartItems.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        saveCart(); 
        window.renderCart();
    };


    // Funções de manipulação de quantidade (usadas no modal)
    function increaseQuantity(id) {
        const item = window.cartItems.find(i => i.id === id);
        if (item) {
            item.quantity++;
            saveCart(); 
            window.renderCart();
        }
    }

    function decreaseQuantity(id) {
        const item = window.cartItems.find(i => i.id === id);
        if (item && item.quantity > 1) {
            item.quantity--;
            saveCart(); 
            window.renderCart();
        } else if (item && item.quantity === 1) {
            removeItem(id); 
        }
    }

    function removeItem(id) {
        window.cartItems = window.cartItems.filter(i => i.id !== id);
        saveCart(); 
        window.renderCart();
    }

    // ==========================================================
    // 3. RENDERIZAÇÃO E EVENTOS DA HOME
    // ==========================================================

    function createProductCard(product) {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <p class="product-name">${product.name}</p>
                <p class="product-price">R$ ${product.price.toFixed(2).replace('.', ',')}</p>
                <button class="view-product-btn" data-id="${product.id}">Ver Produto</button>
            </div>
        `;
        return card;
    }

    function renderProducts(productsToRender) {
        // ... (Sua lógica de renderização da Home) ...
        const exclusiveLaunchGrid = document.querySelector('section.exclusive-launches:nth-child(2) .product-grid');
        const comfortPerformanceGrid = document.querySelector('section.exclusive-launches:nth-child(3) .product-grid');

        if (!exclusiveLaunchGrid) return;
        
        exclusiveLaunchGrid.innerHTML = '';
        if (comfortPerformanceGrid) comfortPerformanceGrid.innerHTML = '';

        const isSearchMode = productsToRender.length !== allProducts.length;

        if (!isSearchMode) {
            productsToRender.slice(0, 6).forEach(product => {
                exclusiveLaunchGrid.appendChild(createProductCard(product));
            });
            if (comfortPerformanceGrid) {
                productsToRender.slice(6, 12).forEach(product => {
                    comfortPerformanceGrid.appendChild(createProductCard(product));
                });
                comfortPerformanceGrid.parentElement.style.display = 'block';
            }
        } else {
            if (comfortPerformanceGrid) comfortPerformanceGrid.parentElement.style.display = 'none';

            if (productsToRender.length === 0) {
                exclusiveLaunchGrid.innerHTML = '<p style="color: #ccc; grid-column: 1 / -1; font-size: 1.2rem; padding: 50px;">Nenhum produto encontrado para sua pesquisa.</p>';
            } else {
                productsToRender.forEach(product => {
                    exclusiveLaunchGrid.appendChild(createProductCard(product));
                });
            }
        }
    }
    
    // ... (Sua lógica de Pesquisa) ...
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');

    function performSearch() {
        if (!searchInput) return;
        const searchTerm = searchInput.value.trim().toLowerCase();
        let filteredProducts = allProducts;
        const sectionTitle = document.querySelector('section.exclusive-launches:nth-child(2) .section-title');
        
        if (searchTerm) {
            filteredProducts = allProducts.filter(product => {
                return product.name.toLowerCase().includes(searchTerm);
            });
            renderProducts(filteredProducts);
            if (sectionTitle) {
                sectionTitle.textContent = filteredProducts.length > 0 ? 'Resultados da Pesquisa' : 'Nenhum Resultado Encontrado';
            }
        } else {
            renderProducts(allProducts);
            if (sectionTitle) sectionTitle.textContent = 'Lançamentos Exclusivos';
        }
    }
    
    if (searchButton) {
        searchButton.addEventListener('click', performSearch);
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }

    // Lógica de abertura do Modal (ícone do carrinho)
    const cartIcon = document.getElementById('open-cart-modal');
    const closeBtn = document.querySelector('.close-btn');

    function closeModal() {
        if(modal) modal.style.display = 'none';
    }

    if (cartIcon) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            window.openModal();
            window.renderCart(); 
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // ==========================================================
    // 4. OUVIDOR GERAL DE EVENTOS (Onde a correção para a Home está)
    // ==========================================================

    document.addEventListener('click', (e) => {
        const target = e.target;
        
        // Lógica de aumentar/diminuir/remover itens no modal
        if (target.closest('.cart-modal-body')) {
            const id = parseInt(target.dataset.id);
            if (target.classList.contains('increase-btn')) {
                increaseQuantity(id);
            } else if (target.classList.contains('decrease-btn')) {
                decreaseQuantity(id);
            } else if (target.classList.contains('remove-btn')) {
                removeItem(id);
            }
        }
        
        // **CORREÇÃO CRÍTICA AQUI:** Trata o clique no botão "Ver Produto" da Home
        if (target.classList.contains('view-product-btn')) {
            e.preventDefault(); // Evita qualquer comportamento padrão
            const productId = target.dataset.id;
            // Busca na lista de produtos usando o ID
            const product = window.allProducts.find(p => p.id == parseInt(productId));

            if (product) {
                // 1. Salva o produto para que product.js possa encontrá-lo
                localStorage.setItem('selectedProduct', JSON.stringify(product));
                // 2. Redireciona para a página de detalhes
                window.location.href = 'product.html';
            } else {
                console.error('Produto não encontrado para o ID:', productId);
            }
        }
    });

    // ==========================================================
    // 5. LÓGICA DO CARROSSEL (ADICIONADO)
    // ==========================================================
    
    const carouselItems = document.querySelectorAll('.carousel-item');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Remove a classe ativa de todos
        carouselItems.forEach(item => item.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Garante que o índice esteja dentro do limite (loop infinito)
        if (index >= carouselItems.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = carouselItems.length - 1;
        } else {
            currentSlide = index;
        }

        // Adiciona a classe ativa no item atual
        carouselItems[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    // Inicia o carrossel automático (muda a cada 5 segundos)
    function startCarousel() {
        slideInterval = setInterval(nextSlide, 5000); 
    }

    function stopCarousel() {
        clearInterval(slideInterval);
    }

    // Eventos para os pontos (dots)
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopCarousel(); // Para o automático quando o usuário clica
            showSlide(index);
            startCarousel(); // Reinicia o automático
        });
    });

    // Inicia o carrossel se houver itens
    if (carouselItems.length > 0) {
        startCarousel();
    }

    // === INICIALIZAÇÃO ===
    // Atualiza o contador de itens no cabeçalho imediatamente
    window.updateCartBadge(); 
    // Renderiza os produtos na Home
    renderProducts(allProducts); 
});
// Arquivo: index.js
  // BARRA DE PESQUISA 
document.addEventListener('DOMContentLoaded', function () {
    // ... código para a BARRA DE PESQUISA e sugestões (já existe)

    const form = document.getElementById('search-form');
    const input = document.getElementById('search-input');
    // ... (restante do seu código de histórico e sugestões)
    
    // ===============================================
    // CÓDIGO DO FILTRO DE BUSCA (Adicione este bloco)
    // ===============================================

    function filterItems() {
        // 1. Pega o termo de busca e o converte para minúsculas para uma busca não sensível a maiúsculas/minúsculas
        const searchTerm = input.value.toLowerCase().trim();

        // 2. Seleciona todos os itens que devem ser filtrados
        // Mude '.product-item' para a classe que você usou na sua lista de itens.
        const itemsToFilter = document.querySelectorAll('.product-card'); 

        itemsToFilter.forEach(item => {
            // 3. Pega todo o texto de dentro do item e o converte para minúsculas para comparação
            const itemText = item.textContent.toLowerCase();

            // 4. Lógica de filtragem: verifica se o texto do item INCLUI o termo de busca
            if (itemText.includes(searchTerm)) {
                // Se o termo for encontrado, o item é exibido
                item.style.display = ''; // Isso reverte ao estilo de display padrão (block, flex, grid, etc.)
            } else {
                // Se o termo NÃO for encontrado, o item é escondido
                item.style.display = 'none';
            }
        });
    }

    // 5. Adiciona o listener para filtrar em tempo real (a cada letra digitada)
    input.addEventListener('input', filterItems);

    // 6. OPCIONAL: Impedir que o formulário recarregue a página ao apertar Enter
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o envio tradicional do formulário
        filterItems(); // Garante que a filtragem ocorra (embora o 'input' já faça isso)
        
        // Se você quiser que o Enter também salve a busca no histórico:
        const term = input.value.trim();
        if (term) {
             saveSearchTerm(term); // Reutiliza a função de histórico que já existe no seu JS
        }
    });

});