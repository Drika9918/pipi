
document.addEventListener('DOMContentLoaded', function() {
    // Lista de todos os produtos do seu site
    const allProducts = [
        // ... (Seus produtos de hardware e periféricos)
    ];

    // Torna a lista de produtos acessível a outras páginas
    window.allProducts = allProducts;

    // --- NOVO CÓDIGO PARA RESPONSIVIDADE ---
    const menuToggle = document.getElementById('menu-toggle');
    const navbar = document.getElementById('navbar');

    if (menuToggle && navbar) {
        menuToggle.addEventListener('click', function() {
            navbar.classList.toggle('active');
        });
    }
});
document.addEventListener('DOMContentLoaded', function() {
    // Lista de todos os produtos do seu site
    const allProducts = [
        // --- Produtos de Hardware (IDs 1-12) ---
        {
            id: 1,
            name: 'Placa de Vídeo RTX5060TI 16GB Gddr7 128 Bits Black GF 1-Click OC, Gddr6',
            price: 4674.15,
            originalPrice: 5462.80,
            image: 'Captura_de_tela_2025-09-24_145839-removebg-preview.png',
            description: 'Placa de Vídeo de última geração para alto desempenho.',
            details: [
                'Marca: GALAX',
                'Modelo: RTX5060TI'
            ],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto',
            brand: 'galax',
            category: 'placa de vídeo'
        },
        {
            id: 2,
            name: 'Placa Mãe MSI PRO H551M-B, Chipset H470, Intel LGA 1200, M.2',
            price: 546.60,
            originalPrice: 620.00,
            image: 'OIP__5_-removebg-preview.png',
            description: 'Placa mãe robusta para processadores Intel.',
            details: [
                'Marca: MSI',
                'Modelo: PRO H551M-B'
            ],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto',
            brand: 'msi',
            category: 'placa mãe'
        },
        {
            id: 3,
            name: 'Placa de Vídeo Galax Rtx 3050 6gb Exa V2 1 Click Oc, Gddr6',
            price: 1569.90,
            originalPrice: 1862.45,
            image: 'https://cdn.dooca.store/4703/products/placa-de-video-galax-rtx-3050-6gb-exa-v2-1-click-oc_600x600+fill_ffffff.png?opac=100',
            description: 'Placa de vídeo com bom custo-benefício para jogos.',
            details: [
                'Marca: GALAX',
                'Modelo: RTX 3050'
            ],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto',
            brand: 'galax',
            category: 'placa de vídeo'
        },
        {
            id: 4,
            name: 'Gabinete Gamer Darkflash DK150, Mid Tower, Lateral de Vidro Temperado',
            price: 259.00,
            image: 'https://cdn.dooca.store/4703/products/gabinete-gamer-darkflash-dk150-mid-tower-lateral-de-vidro-temperado_600x600+fill_ffffff.png?opac=100',
            description: 'Gabinete espaçoso com design moderno.',
            details: [
                'Marca: Darkflash',
                'Modelo: DK150'
            ],
            warranty: 'Garantia de 6 meses',
            payment: 'Cartão de crédito, Pix, Boleto',
            brand: 'darkflash',
            category: 'gabinete'
        },
        {
            id: 5,
            name: 'Gabinete Gamer Sku-1002 - Angthumb, Preto, Mid Tower',
            price: 177.69,
            image: 'https://cdn.dooca.store/4703/products/gabinete-gamer-sku-1002-angthumb-preto-mid-tower_600x600+fill_ffffff.png?opac=100',
            description: 'Gabinete compacto e elegante para PCs gamers.',
            details: [
                'Marca: Angthumb',
                'Modelo: Sku-1002'
            ],
            warranty: 'Garantia de 6 meses',
            payment: 'Cartão de crédito, Pix, Boleto',
            brand: 'angthumb',
            category: 'gabinete'
        },
        {
            id: 6,
            name: 'Gabinete Shen Guang 261 F - Angthumb, Vidro Temperado, ATX',
            price: 177.69,
            image: 'https://cdn.dooca.store/4703/products/gabinete-shen-guang-261-f-angthumb-vidro-temperado-atx_600x600+fill_ffffff.png?opac=100',
            description: 'Gabinete com vidro temperado e iluminação RGB.',
            details: [
                'Marca: Angthumb',
                'Modelo: Shen Guang 261 F'
            ],
            warranty: 'Garantia de 6 meses',
            payment: 'Cartão de crédito, Pix, Boleto',
            brand: 'angthumb',
            category: 'gabinete'
        },
        {
            id: 7,
            name: 'Placa Mãe A520-A-V1.0 ADM AM4 - Angthumb',
            price: 339.90,
            image: 'https://cdn.dooca.store/4703/products/placa-mae-a520-a-v1-0-adm-am4_600x600+fill_ffffff.png?opac=100',
            description: 'Placa mãe para processadores AMD.',
            details: [
                'Marca: Angthumb',
                'Modelo: A520-A-V1.0'
            ],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto',
            brand: 'angthumb',
            category: 'placa mãe'
        },
        {
            id: 8,
            name: 'Placa Mãe H610M-A Intel Core i9, i7, i5, i3, Pentium e Celeron de 12ª geração - Angthumb',
            price: 398.99,
            image: 'https://cdn.dooca.store/4703/products/placa-mae-h610m-a-intel-core-i9-i7-i5-i3-pentium-e-celeron-de-12a-geracao_600x600+fill_ffffff.png?opac=100',
            description: 'Placa mãe para processadores Intel Core de 12ª geração.',
            details: [
                'Marca: Angthumb',
                'Modelo: H610M-A'
            ],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto',
            brand: 'angthumb',
            category: 'placa mãe'
        },
        {
            id: 9,
            name: 'Placa Mãe B450 A02 - AMY 4 - Angthumb',
            price: 419.90,
            image: 'https://cdn.dooca.store/4703/products/placa-mae-b450-a02-amy-4-angthumb_600x600+fill_ffffff.png?opac=100',
            description: 'Placa mãe robusta para processadores AMD.',
            details: [
                'Marca: Angthumb',
                'Modelo: B450 A02'
            ],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto',
            brand: 'angthumb',
            category: 'placa mãe'
        },
        {
            id: 10,
            name: 'Processador ADM Ryzen 5 5500 3.6Ghz (+4.2Ghz Turbo), 6-Cores 12-Threads',
            price: 715.36,
            image: 'https://cdn.dooca.store/4703/products/processador-adm-ryzen-5-5500-3-6ghz-4-2ghz-turbo-6-cores-12-threads_600x600+fill_ffffff.png?opac=100',
            description: 'Processador de alto desempenho para jogos e multitarefa.',
            details: [
                'Marca: AMD',
                'Modelo: Ryzen 5 5500'
            ],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto',
            brand: 'adm',
            category: 'processador'
        },
        {
            id: 11,
            name: 'Processador ADM Ryzen 5 4500 Box AM4 4.1Ghz 11MB Cache S/Video Integrado',
            price: 579.90,
            image: 'https://cdn.dooca.store/4703/products/processador-adm-ryzen-5-4500-box-am4-4-1ghz-11mb-cache-s-video-integrado_600x600+fill_ffffff.png?opac=100',
            description: 'Processador com bom desempenho para tarefas do dia a dia.',
            details: [
                'Marca: AMD',
                'Modelo: Ryzen 5 4500'
            ],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto',
            brand: 'adm',
            category: 'processador'
        },
        {
            id: 12,
            name: 'Processador ADM (AM4) Ryzen 5 5600X 3.7 Ghz Box',
            price: 1215.00,
            image: 'https://cdn.dooca.store/4703/products/processador-adm-am4-ryzen-5-5600x-3-7-ghz-box_600x600+fill_ffffff.png?opac=100',
            description: 'Processador de alta performance para gamers e criadores de conteúdo.',
            details: [
                'Marca: AMD',
                'Modelo: Ryzen 5 5600X'
            ],
            warranty: 'Garantia de 12 meses',
            payment: 'Cartão de crédito, Pix, Boleto',
            brand: 'adm',
            category: 'processador'
        },
        // --- Produtos de Periféricos (IDs 13-18) ---
        // ... (seu array allProducts já existente, com os produtos de hardware)

// --- Produtos de Periféricos (IDs 13-18) ---
{
    id: 13,
    name: 'Teclado Vinik DT160 USB Dynamic Chocolate Abnt2 Cabo 1.8M Preto',
    price: 34.90,
    image: '61HumHzBQrL._AC_SY450_-removebg-preview.png',
    brand: 'vinik',
    category: 'teclado',
    description: 'Teclado com design clássico e conexão USB, ideal para o dia a dia.',
    details: [
        'Marca: Vinik',
        'Conexão: USB'
    ],
    warranty: 'Garantia de 6 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},
{
    id: 14,
    name: 'Headset Fone Vinik Go Play RM39 com Microfone P2 Preto',
    price: 50.90,
    image: '11-removebg-preview.png',
    brand: 'vinik',
    category: 'headset',
    description: 'Headset com microfone ajustável, perfeito para comunicação em jogos ou chamadas.',
    details: [
        'Marca: Vinik',
        'Conexão: P2'
    ],
    warranty: 'Garantia de 6 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},
{
    id: 15,
    name: 'Mouse Vinik Dynamic M130 USB Color Preto 1200DPI Cabo 1.8 Metros',
    price: 16.90,
    image: 'placamae.png',
    brand: 'vinik',
    category: 'mouse',
    description: 'Mouse com fio de alta precisão (1200DPI), ideal para uso em escritório ou casa.',
    details: [
        'Marca: Vinik',
        'DPI: 1200',
        'Cabo: 1.8 metros'
    ],
    warranty: 'Garantia de 6 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},
{
    id: 16,
    name: 'Mouse Gamer GFire Led Rainbow MG6016',
    price: 30.00,
    image: '51WnK7GmTLL._AC_SX466_-removebg-preview.png',
    brand: 'gfire',
    category: 'mouse',
    description: 'Mouse gamer com iluminação LED Rainbow e design ergonômico.',
    details: [
        'Marca: GFire',
        'Iluminação: LED Rainbow'
    ],
    warranty: 'Garantia de 3 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},

// --- Adicione estes produtos de Computadores (IDs 19-24) ---
{
    id: 19,
    name: 'PC GAMER SHEN G5400, 16GB DDR4, SSD NVME 256GB, GPU UHD 610',
    price: 1529.90,
    image: '61ly3tHCYGL._AC_SY450_-removebg-preview.png', // Substitua pelo caminho correto
    brand: 'Angthumb',
    category: 'pc gamer',
    description: 'PC gamer de entrada com excelente custo-benefício para rodar os jogos mais populares.',
    details: [
        'Processador: Intel G5400',
        'Memória: 16GB DDR4',
        'Armazenamento: SSD NVME 256GB',
        'Placa de vídeo: GPU UHD 610'
    ],
    warranty: 'Garantia de 12 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},
{
    id: 20,
    name: 'Computador Office Athlon 3000G, 8GB DDR4, 256GB',
    price: 1129.90,
    image: 'D_Q_NP_942178-MLA99900336905_112025-F-removebg-preview.png', // Substitua pelo caminho correto
    brand: 'CyberX',
    category: 'pc office',
    description: 'Computador ideal para uso em escritório, estudos e tarefas do dia a dia.',
    details: [
        'Processador: Athlon 3000G',
        'Memória: 8GB DDR4',
        'Armazenamento: 256GB SSD'
    ],
    warranty: 'Garantia de 12 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},
{
    id: 21,
    name: 'PC GAMER ORBITAL, RYZEN 5 5600GT, 16GB DDR4, SSD M.2 512GB',
    price: 2299.90,
    image: 'D_Q_NP_608319-MLB89632382131_082025-F-removebg-preview.png', // Substitua pelo caminho correto
    brand: 'Shop',
    category: 'pc gamer',
    description: 'PC gamer de alto desempenho, perfeito para rodar títulos atuais em alta qualidade.',
    details: [
        'Processador: AMD Ryzen 5 5600GT',
        'Memória: 16GB DDR4',
        'Armazenamento: SSD M.2 512GB'
    ],
    warranty: 'Garantia de 12 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},
{
    id: 22,
    name: 'PC GAMER DARK INTEL i3 10100F, 8GB DDR4, SSD 256GB',
    price: 1049.90,
    image: 'baixados-removebg-preview.png', // Substitua pelo caminho correto
    brand: 'Angthumb',
    category: 'pc gamer',
    description: 'PC gamer compacto e eficiente para quem busca performance sem gastar muito.',
    details: [
        'Processador: Intel i3 10100F',
        'Memória: 8GB DDR4',
        'Armazenamento: SSD 256GB'
    ],
    warranty: 'Garantia de 12 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},


// --- Adicione estes produtos de Cadeiras (IDs 25-33) ---
{
    id: 25,
    name: 'Cadeira Gamer DT3 N10 Core Fabric Black, 14417-7',
    price: 2299.99,
    image: '51cwcy9-hwL._AC_SY300_SX300_QL70_ML2_-removebg-preview.png', // Substitua pelo caminho correto
    brand: 'DT3',
    category: 'cadeira gamer',
    description: 'Cadeira gamer com estofamento de tecido, design ergonômico e acabamento premium.',
    details: [
        'Marca: DT3',
        'Material: Tecido',
        'Cor: Preto'
    ],
    warranty: 'Garantia de 12 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},
{
    id: 26,
    name: 'Cadeira Ergonômica T61F T0, Espuma Moldada, Braço 3D, Azul, T0-B',
    price: 3799.99,
    image: 'cadeira-office-dt3-alera-ate-120kg-apoio-de-braco-3d-azul-13942-9_1696249314_gg-removebg-preview.png', // Substitua pelo caminho correto
    brand: 'T61F',
    category: 'cadeira office',
    description: 'Cadeira ergonômica de alto padrão, ideal para longas jornadas de trabalho, com ajuste completo.',
    details: [
        'Marca: T61F',
        'Material: Espuma Moldada',
        'Braços: 3D Ajustável'
    ],
    warranty: 'Garantia de 24 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},
{
    id: 27,
    name: 'Cadeira Gamer DT3 Vita Super Orange, 14981-8',
    price: 949.99,
    image: 'image-removebg-preview.png', // Substitua pelo caminho correto
    brand: 'DT3',
    category: 'cadeira gamer',
    description: 'Cadeira gamer com design moderno e cores vibrantes, oferece conforto e estilo.',
    details: [
        'Marca: DT3',
        'Cor: Laranja',
        'Peso máximo: 120kg'
    ],
    warranty: 'Garantia de 12 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},
{
    id: 28,
    name: 'Cadeira Gamer DT3 Chrono, Preto e Azul, 1478-1',
    price: 2099.99,
    image: 'th__1_-removebg-preview.png', // Substitua pelo caminho correto
    brand: 'DT3',
    category: 'cadeira gamer',
    description: 'Cadeira gamer com design robusto e suporte para longas sessões de jogo.',
    details: [
        'Marca: DT3',
        'Cor: Preto e Azul'
    ],
    warranty: 'Garantia de 12 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},
{
    id: 29,
    name: 'Cadeira Gamer DT3 Sports Elise Fabric, Preto e Cinza, 13782-9',
    price: 1449.99,
    image: 'th__2_-removebg-preview.png', // Substitua pelo caminho correto
    brand: 'DT3',
    category: 'cadeira gamer',
    description: 'Cadeira gamer confortável com estofamento em tecido e visual elegante.',
    details: [
        'Marca: DT3',
        'Material: Tecido',
        'Cor: Preto e Cinza'
    ],
    warranty: 'Garantia de 12 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},


// --- Adicione estes produtos de Monitores (IDs 34-41) ---
{
    id: 34,
    name: 'Monitor Gamer AOCG27G2E1 27" Full HD IPS 100Hz 1ms HDMI DisplayPort',
    price: 849.90,
    image: 'th__3_-removebg-preview.png', // Substitua pelo caminho correto
    brand: 'AOC',
    category: 'monitor gamer',
    description: 'Monitor gamer com tela de 27 polegadas e alta taxa de atualização, ideal para jogos competitivos.',
    details: [
        'Tamanho: 27"',
        'Resolução: Full HD',
        'Taxa de Atualização: 100Hz'
    ],
    features: ['monitor', 'neon'],
    warranty: 'Garantia de 12 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},
{
    id: 35,
    name: 'Monitor Gamer Curvo Alienware QD-OLED de 34"',
    price: 8129.90,
    image: 'th__4_-removebg-preview.png', // Substitua pelo caminho correto
    brand: 'Alienware',
    category: 'monitor gamer',
    description: 'Monitor gamer curvo com tecnologia QD-OLED, oferecendo cores vivas e pretos profundos.',
    details: [
        'Tamanho: 34"',
        'Tecnologia: QD-OLED',
        'Formato: Curvo'
    ],
    features: ['monitor', 'curva'],
    warranty: 'Garantia de 12 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},
{
    id: 36,
    name: 'Monitor Gamer Acer Nitro ED0 31.5" Led 165Hz 1ms HDMI',
    price: 2299.90,
    image: 'th__5_-removebg-preview.png', // Substitua pelo caminho correto
    brand: 'Acer nitro',
    category: 'monitor gamer',
    description: 'Monitor gamer de 31.5 polegadas, ideal para imersão total nos jogos.',
    details: [
        'Tamanho: 31.5"',
        'Taxa de Atualização: 165Hz',
        'Tempo de Resposta: 1ms'
    ],
    features: ['monitor', 'neon'],
    warranty: 'Garantia de 12 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},


// --- Adicione estes produtos de Celulares (IDs 42-50) ---
{
    id: 42,
    name: 'Smartphone Asus Rog Phone 6 256GB Black',
    price: 4499.10,
    image: 'th__6_-removebg-preview.png', // Substitua pelo caminho correto
    brand: 'Asus',
    category: 'smartphone',
    description: 'Smartphone gamer de alta performance com 256GB de armazenamento.',
    details: [
        'Marca: Asus',
        'Modelo: Rog Phone 6',
        'Armazenamento: 256GB'
    ],
    warranty: 'Garantia de 12 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},
{
    id: 43,
    name: 'Asus Rog Phone 7 6.78" AI2205 Qualcomm 8 Gen2',
    price: 3959.77,
    image: 'th__7_-removebg-preview.png', // Substitua pelo caminho correto
    brand: 'Asus',
    category: 'smartphone',
    description: 'Versão global desbloqueada do Asus Rog Phone 7, com processador de última geração.',
    details: [
        'Marca: Asus',
        'Modelo: Rog Phone 7',
        'Processador: Qualcomm 8 Gen2'
    ],
    warranty: 'Garantia de 12 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},
{
    id: 44,
    name: 'Smartphone Asus Rog Phone 8 Pro 512Gb 5G Snapdragon',
    price: 6449.14,
    image: 'th__7_-removebg-preview.png', // Substitua pelo caminho correto
    brand: 'Asus',
    category: 'smartphone',
    description: 'Smartphone Pro da linha Rog, com 512GB de armazenamento e 5G.',
    details: [
        'Marca: Asus',
        'Modelo: Rog Phone 8 Pro',
        'Armazenamento: 512GB'
    ],
    warranty: 'Garantia de 12 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},
{
    id: 45,
    name: 'Smartphone Realme GT6 5G 512GB 16GB RAM/256GB 12GB',
    price: 1049.90,
    image: 'th__8_-removebg-preview.png', // Substitua pelo caminho correto
    brand: 'Xiaomi',
    category: 'smartphone',
    description: 'Realme GT6 com alta capacidade de RAM e armazenamento, ideal para jogos e multitarefa.',
    details: [
        'Marca: Realme',
        'Modelo: GT6',
        'RAM: 16GB'
    ],
    warranty: 'Garantia de 12 meses',
    payment: 'Cartão de crédito, Pix, Boleto'
},




    ];

    // Torna a lista de produtos acessível a outras páginas
    window.allProducts = allProducts;
});

