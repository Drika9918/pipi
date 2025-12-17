document.addEventListener('DOMContentLoaded', function() {
    // 1. Obtém o produto selecionado do localStorage
    const productData = JSON.parse(localStorage.getItem('selectedProduct'));
    const container = document.getElementById('product-details-container');
    
    // Funções auxiliares (redefinidas para segurança, mas dependem do script.js)
    const formatPrice = (price) => `R$ ${price.toFixed(2).replace('.', ',')}`;

    if (!productData || !container) {
        if (container) {
             container.innerHTML = '<p class="error-message">Produto não encontrado. Volte para a <a href="index.html" style="color: #ff0000; text-decoration: none;">página inicial</a>.</p>';
        }
        // Tenta atualizar o badge mesmo que não renderize o produto
        if (window.updateCartBadge) window.updateCartBadge();
        return;
    }

    // 2. Renderiza os detalhes do produto na página
    // (USANDO A ESTRUTURA INSERIDA NO SEU HTML)
    container.innerHTML = `
        <div class="product-detail-wrapper">
            <div class="product-image-section">
                <img src="${productData.image}" alt="${productData.name}">
            </div>
            <div class="product-info-section">
                <h1 class="product-title">${productData.name}</h1>
                <p class="product-price">R$ ${productData.price.toFixed(2).replace('.', ',')}</p>
                <div class="product-actions-buttons">
                    <button class="add-to-cart-button">Adicionar ao Carrinho</button>
                    <span class="cart-confirmation-message" id="cart-message" style="display: none;">Item adicionado ao seu carrinho!</span>
                </div>
                <div class="shipping-info">
                    <i class="fas fa-truck-fast"></i>
                    <span>Frete e prazo de entrega</span>
                    <div class="zip-code-input">
                        <input type="text" id="zip-code-input" placeholder="Informe seu CEP" maxlength="8">
                        <button id="calculate-shipping-btn">CALCULAR</button>
                    </div>
                    <div id="shipping-result" class="shipping-result-message"></div>
                </div>
            </div>
        </div>

        <div class="product-tabs">
            <button class="tab-button active" data-tab="description">Descrição Geral</button>
            <button class="tab-button" data-tab="warranty">Garantia</button>
            <button class="tab-button" data-tab="payment">Formas de Pagamento</button>
        </div>

        <div class="tab-content" id="description-content">
            <p>${productData.description || 'Descrição não disponível.'}</p>
            <ul>
                ${productData.details ? productData.details.map(detail => `<li>${detail}</li>`).join('') : '<li>Detalhes não disponíveis.</li>'}
            </ul>
        </div>
        
        <div class="tab-content hidden" id="warranty-content">
            <p>${productData.warranty || 'Informação de garantia não disponível.'}</p>
        </div>
        
        <div class="tab-content hidden" id="payment-content">
            <p>${productData.payment || 'Informação de pagamento não disponível.'}</p>
        </div>
    `;

    // 3. Lógica de ADICIONAR AO CARRINHO e CEP
    const addToCartButton = document.querySelector('.add-to-cart-button');
    const cartMessage = document.getElementById('cart-message');

    if (addToCartButton) {
        addToCartButton.addEventListener('click', () => {
            // Chama a função global de adicionar item (do script.js)
            if (window.addItemToCart) {
                window.addItemToCart(productData);
                // Chama a função global de abrir o modal (do script.js)
                if (window.openModal) {
                    window.openModal(); 
                }
            } else {
                console.error("Função global addItemToCart não encontrada. O script.js deve ser carregado primeiro.");
                alert(`"${productData.name}" adicionado ao carrinho! (Recarregue a página para ver o contador)`);
            }
            
            // Lógica de feedback visual
            addToCartButton.style.display = 'none';
            cartMessage.style.display = 'inline-block';

            setTimeout(() => {
                cartMessage.style.display = 'none';
                addToCartButton.style.display = 'block';
            }, 5000);
        });
    }

    // Lógica de Cálculo de CEP
    const calculateShippingBtn = document.getElementById('calculate-shipping-btn');
    const zipCodeInput = document.getElementById('zip-code-input');
    const shippingResultDiv = document.getElementById('shipping-result');

    if (calculateShippingBtn) {
        calculateShippingBtn.addEventListener('click', () => {
            const cep = zipCodeInput.value.replace(/\D/g, ''); 

            if (cep.length !== 8) {
                shippingResultDiv.innerHTML = '<span style="color: red;">Por favor, informe um CEP válido com 8 dígitos.</span>';
                return;
            }

            // SIMULAÇÃO DE CÁLCULO DE FRETE
            const randomDays = Math.floor(Math.random() * 8) + 3; 
            const randomPrice = (Math.random() * (45 - 15) + 15).toFixed(2).replace('.', ','); 

            if (cep.startsWith('7') || cep.startsWith('0')) { 
                shippingResultDiv.innerHTML = `
                    <p style="color: green; margin-top: 10px;">
                        <i class="fas fa-check-circle"></i>
                        **Frete GRÁTIS** | Prazo de entrega: **${randomDays} dias úteis**
                    </p>
                `;
            } else {
                shippingResultDiv.innerHTML = `
                    <p style="margin-top: 10px;">
                        <i class="fas fa-truck"></i>
                        Frete R$ ${randomPrice} | Prazo de entrega: **${randomDays} dias úteis**
                    </p>
                `;
            }
        });
    }
    
    // Lógica das Abas de Descrição
    document.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', (e) => {
            document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => content.classList.add('hidden'));

            e.target.classList.add('active');

            const tabId = e.target.dataset.tab;
            const contentElement = document.getElementById(`${tabId}-content`);
            if (contentElement) {
                contentElement.classList.remove('hidden');
            }
        });
    });

    // Garante que o badge do carrinho seja atualizado ao carregar a página
    if (window.updateCartBadge) window.updateCartBadge();
    
    // Lógica do Ícone do Carrinho no Cabeçalho (FORA DO IF productData)
    const cartIcon = document.getElementById('open-cart-modal');
    if (cartIcon && window.openModal && window.renderCart) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            window.openModal();
            window.renderCart(); 
        });
    }
});