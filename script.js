/**
 * ========================================
 * MADERMAIS - Script do Site
 * Produtos Agropecuários
 * ========================================
 */

// ========================================
// ARRAY DE PRODUTOS
// ========================================
// Lista completa de produtos vendidos pela MADERMAIS
// Imagens usando placeholder service para exemplos visuais
const produtos = [
    {
        id: 1,
        nome: "Porteiras",
        descricao: "Com madeira de alta qualidade para sua fazenda. Fazemos encomendas.",
        preco: "Preço a tratar",
        unidade: "unidade",
        imagem: "https://mundodoeucalipto.com.br/portoes/portao06.jpg",
    },
    {
        id: 2,
        nome: "Eucalipto Tratado",
        descricao: "Eucalipto tratado em autoclave para maior durabilidade. Diversas grossuras e metragens disponíveis.",
        preco: "Preço a tratar",
        unidade: "peça (grossura e metragem específicas)",
        imagem: "https://eucalyptustratados.com.br/wp-content/uploads/3.20-16-18-scaled.jpg",
        badge: "mais vendido"
    },
    {
        id: 3,
        nome: "Telhas",
        descricao: "Telhas de qualidade para cobertura. Tipos: Fibrocimento e Colonial. Diversos tamanhos disponíveis.",
        preco: "Preço a tratar",
        unidade: "unidade (tipo e tamanho)",
        imagem: "https://www.vitrinerio.com.br/imagens/anuncios/040423061118/telha-de-fibrocimento-11345-1334.jpeg",
        badge: null
    },
    {
        id: 4,
        nome: "Madeiras em Geral",
        descricao: "Madeiras diversas para construção civil e rural. Madeira serrada, vigas, tábuas e muito mais.",
        preco: "Preço a tratar",
        unidade: "peça (tipo e tamanho)",
        imagem: "https://www.mademinas.com.br/wp-content/uploads/2022/07/slider3-construcao-bg-mademinas.jpg",
        badge: "Novidade"
    },
    {
        id: 5,
        nome: "Caixa d'Água",
        descricao: "Caixa d'água de alta qualidade para armazenamento de água. Diversos tamanhos disponíveis.",
        preco: "Preço a tratar",
        unidade: "unidade (capacidade em litros)",
        imagem: "https://http2.mlstatic.com/D_NQ_NP_2X_858360-MLA99473282046_112025-F.webp",
        badge: null
    }
];

// ========================================
// NÚMERO WHATSAPP DA EMPRESA
// ========================================
const numeroWhatsApp = "31999556354";

// ========================================
// FUNÇÃO PRINCIPAL - INICIALIZAR PÁGINA
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    // Renderiza os produtos na página
    renderizarProdutos();
    
    // Configura o menu mobile
    configurarMenuMobile();
});

/**
 * ========================================
 * RENDERIZAR PRODUTOS
 * ========================================
 * Função que percorre o array de produtos
 * e cria os cards HTML dinamicamente
 */
function renderizarProdutos() {
    const gridProdutos = document.getElementById('productsGrid');
    
    if (!gridProdutos) {
        console.error('Elemento productsGrid não encontrado!');
        return;
    }
    
    // Limpa o conteúdo existente
    gridProdutos.innerHTML = '';
    
    // Itera sobre cada produto e cria o card
    produtos.forEach(produto => {
        const card = criarCardProduto(produto);
        gridProdutos.appendChild(card);
    });
}

/**
 * ========================================
 * CRIAR CARD DE PRODUTO
 * ========================================
 * Cria a estrutura HTML de um card de produto
 */
function criarCardProduto(produto) {
    // Cria o elemento principal
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-id', produto.id);
    
    // Badge do produto
    const badgeHTML = produto.badge ? `<span class="product-badge">${produto.badge}</span>` : '';
    
    // Template do card com imagem, informações, seletor de quantidade e botão WhatsApp
    card.innerHTML = `
        <div class="product-image">
            ${badgeHTML}
            <img src="${produto.imagem}" alt="${produto.nome}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22><rect fill=%22%234CAF50%22 width=%22400%22 height=%22300%22/><text x=%22200%22 y=%22150%22 text-anchor=%22middle%22 fill=%22white%22 font-size=%2240%22>${produto.nome}</text></svg>'">
        </div>
        <div class="product-info">
            <h3 class="product-name">${produto.nome}</h3>
            <p class="product-description">${produto.descricao}</p>
            <p class="product-price">${produto.preco}</p>
            <p class="product-unit">${produto.unidade}</p>
            
            <div class="quantity-selector">
                <label>Quantidade:</label>
                <div class="quantity-controls">
                    <button type="button" class="quantity-btn" onclick="alterarQuantidade(${produto.id}, -1)">−</button>
                    <input type="number" 
                           class="quantity-input" 
                           id="qtd-${produto.id}" 
                           value="1" 
                           min="1" 
                           max="999"
                           onchange="validarQuantidade(${produto.id})">
                    <button type="button" class="quantity-btn" onclick="alterarQuantidade(${produto.id}, 1)">+</button>
                </div>
            </div>
            
            <button type="button" class="whatsapp-btn" onclick="enviarPedidoWhatsApp(${produto.id})">
                <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Pedir pelo WhatsApp
            </button>
        </div>
    `;
    
    return card;
}

/**
 * ========================================
 * ALTERAR QUANTIDADE
 * ========================================
 * Função para aumentar ou diminuir a quantidade
 * @param {number} id - ID do produto
 * @param {number} delta - Valor para somar (1 ou -1)
 */
function alterarQuantidade(id, delta) {
    const inputQtd = document.getElementById(`qtd-${id}`);
    if (!inputQtd) return;
    
    let quantidade = parseInt(inputQtd.value) || 1;
    quantidade += delta;
    
    // Define os limites mínimos e máximos
    if (quantidade < 1) quantidade = 1;
    if (quantidade > 999) quantidade = 999;
    
    inputQtd.value = quantidade;
}

/**
 * ========================================
 * VALIDAR QUANTIDADE
 * ========================================
 * Função para validar a quantidade inserida manualmente
 * @param {number} id - ID do produto
 */
function validarQuantidade(id) {
    const inputQtd = document.getElementById(`qtd-${id}`);
    if (!inputQtd) return;
    
    let quantidade = parseInt(inputQtd.value) || 1;
    
    // Define os limites mínimos e máximos
    if (quantidade < 1) quantidade = 1;
    if (quantidade > 999) quantidade = 999;
    
    inputQtd.value = quantidade;
}

/**
 * ========================================
 * ENVIAR PEDIDO VIA WHATSAPP
 * ========================================
 * Função principal que gera a mensagem formatada
 * e redireciona para o WhatsApp
 * @param {number} id - ID do produto
 */
function enviarPedidoWhatsApp(id) {
    // Busca o produto pelo ID
    const produto = produtos.find(p => p.id === id);
    
    if (!produto) {
        alert('Produto não encontrado!');
        return;
    }
    
    // Obtém a quantidade selecionada
    const inputQtd = document.getElementById(`qtd-${id}`);
    const quantidade = parseInt(inputQtd.value) || 1;
    
    // Gera a mensagem formatada
    const mensagem = gerarMensagem(produto, quantidade);
    
    // Codifica a mensagem para URL
    const mensagemCodificada = encodeURIComponent(mensagem);
    
    // Monta a URL do WhatsApp
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`;
    
    // Redireciona para o WhatsApp
    window.open(urlWhatsApp, '_blank');
}

/**
 * ========================================
 * GERAR MENSAGEM
 * ========================================
 * Cria a mensagem formatada com os dados do pedido
 * @param {object} produto - Dados do produto
 * @param {number} quantidade - Quantidade solicitada
 * @returns {string} Mensagem formatada
 */
function gerarMensagem(produto, quantidade) {
    // Template da mensagem
    const mensagem = `
*🛒 PEDIDO - MADERMAIS*
━━━━━━━━━━━━━━━━━━━━

*Produto:* ${produto.nome}

*Quantidade:* ${quantidade} ${produto.unidade}

━━━━━━━━━━━━━━━━━━━━
*📱 Este pedido foi feito através do site MADERMAIS*
`;
    
    return mensagem.trim();
}

// ========================================
// CONFIGURAR MENU MOBILE
// ========================================
// Configura a funcionalidade do menu hamburger
function configurarMenuMobile() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (!menuToggle || !navLinks) return;
    
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        
        // Animação do botão hamburger
        const spans = menuToggle.querySelectorAll('span');
        if (navLinks.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
    
    // Fecha o menu ao clicar em um link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            const spans = menuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

console.log('✅ MADERMAIS - Site carregado com sucesso!');
console.log('📦 Produtos carregados:', produtos.length);

