document.addEventListener('DOMContentLoaded', () => {
    const addProductForm = document.getElementById('addProductForm');
    const productNameInput = document.getElementById('productName');
    const productPriceInput = document.getElementById('productPrice');
    const productTableBody = document.getElementById('productTableBody');
    const logoutBtn = document.getElementById('logoutBtn');
    
    const editModal = document.getElementById('editModal');
    const editProductForm = document.getElementById('editProductForm');
    const editProductIdInput = document.getElementById('editProductId');
    const editProductNameInput = document.getElementById('editProductName');
    const editProductPriceInput = document.getElementById('editProductPrice');
    const closeModalBtn = document.querySelector('.close-btn');

    // --- Funções para gerenciar os produtos ---

    // Função para carregar os produtos do localStorage
    const getProducts = () => {
        const productsJSON = localStorage.getItem('products');
        return productsJSON ? JSON.parse(productsJSON) : [];
    };

    // Função para salvar os produtos no localStorage
    const saveProducts = (products) => {
        localStorage.setItem('products', JSON.stringify(products));
    };

    // Função para renderizar a tabela de produtos
    const renderProducts = () => {
        const products = getProducts();
        productTableBody.innerHTML = '';
        products.forEach(product => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${product.name}</td>
                <td>R$ ${product.price.toFixed(2)}</td>
                <td class="action-btns">
                    <button class="edit-btn" data-id="${product.id}">Editar</button>
                    <button class="delete-btn" data-id="${product.id}">Excluir</button>
                </td>
            `;
            productTableBody.appendChild(row);
        });
    };

    // Função para adicionar um novo produto
    addProductForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const products = getProducts();
        const newProduct = {
            id: Date.now(),
            name: productNameInput.value,
            price: parseFloat(productPriceInput.value)
        };
        products.push(newProduct);
        saveProducts(products);
        renderProducts();
        addProductForm.reset();
    });

    // Função para excluir ou editar um produto
    productTableBody.addEventListener('click', (e) => {
        const id = parseInt(e.target.dataset.id);
        if (e.target.classList.contains('delete-btn')) {
            if (confirm('Tem certeza que deseja excluir este produto?')) {
                const products = getProducts().filter(product => product.id !== id);
                saveProducts(products);
                renderProducts();
            }
        }
        if (e.target.classList.contains('edit-btn')) {
            const products = getProducts();
            const productToEdit = products.find(product => product.id === id);
            
            editProductIdInput.value = productToEdit.id;
            editProductNameInput.value = productToEdit.name;
            editProductPriceInput.value = productToEdit.price;
            
            editModal.style.display = 'flex';
        }
    });

    // Função para atualizar um produto
    editProductForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const products = getProducts();
        const updatedProducts = products.map(product => {
            if (product.id === parseInt(editProductIdInput.value)) {
                return {
                    ...product,
                    name: editProductNameInput.value,
                    price: parseFloat(editProductPriceInput.value)
                };
            }
            return product;
        });
        saveProducts(updatedProducts);
        renderProducts();
        editModal.style.display = 'none';
    });
    
    // Fechar o modal
    closeModalBtn.addEventListener('click', () => {
        editModal.style.display = 'none';
    });

    // Fechar o modal clicando fora dele
    window.addEventListener('click', (e) => {
        if (e.target === editModal) {
            editModal.style.display = 'none';
        }
    });

    // Lógica para o botão de sair
    logoutBtn.addEventListener('click', () => {
        // Redireciona para a página de login
        window.location.href = 'index.html';
    });

    // Renderiza os produtos quando a página é carregada
    renderProducts();
});