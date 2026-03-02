// BANCO DE CARTAS

// Perguntas (cartas pretas)
const cartasPretas = [
    "Por que eu não consigo dormir à noite?",
    "A nova atração do parque de diversões é ___.",
    "O que os meus pais estão escondendo de mim?",
    "Durante a reunião, o chefe surpreendeu a todos mostrando ___.",
    "Qual é o meu superpoder secreto?",
    "A receita para o desastre absoluto inclui ___ e muito álcool.",
    "O que me faz rir em momentos inapropriados?"
];

// Respostas (cartas brancas)
const cartasBrancas = [
    "Uma galinha de borracha",
    "Impostos atrasados",
    "A vontade de chorar no banho",
    "Um pombo muito suspeito",
    "Alienígenas",
    "Dancinhas constrangedoras do TikTok",
    "O peso das minhas próprias escolhas",
    "Um Wi-Fi que cai toda hora",
    "O apocalipse zumbi",
    "Comer pizza fria no café da manhã",
    "Uma capivara raivosa",
    "Fingir que não viu a pessoa na rua",
    "Mensagens de áudio de 5 minutos"
];

// VARIÁVEIS GLOBAIS

// Cartas na mão do jogador
let mao = [];

// A carta que o jogador selecionou
let cartaAtual = null;

// FUNÇÕES DE AJUDA

// Escolhe um item aleatório de uma lista
function sortearItem(lista) {
    let numero = Math.random() * lista.length;
    let indice = Math.floor(numero);
    return lista[indice];
}

// Pega um elemento do HTML pelo ID
function pegarElemento(id) {
    return document.getElementById(id);
}

// Pega todos os elementos que têm uma classe
function pegarTodosCom(classe) {
    return document.querySelectorAll(classe);
}

// LÓGICA DO JOGO

// Distribui 5 cartas aleatórias para o jogador
function embaralharMao() {
    mao = [];

    for (let i = 0; i < 5; i++) {
        let cartaAleatoria = sortearItem(cartasBrancas);
        mao.push(cartaAleatoria);
    }
}

// Atualiza a tela com as cartas
function renderizar() {
    // Zera a seleção anterior
    cartaAtual = null;

    // Esconde os botões Confirmar e Voltar
    pegarElemento('controles-acao').style.display = 'none';

    // Permite rolagem na mão de cartas
    pegarElemento('hand').style.overflowX = 'auto';

    // MONTAR A PERGUNTA (CARTA PRETA) 
    let pergunta = sortearItem(cartasPretas);
    let campoPergunta = pegarElemento('black-text');

    // Guarda o texto original
    campoPergunta.dataset.original = pergunta;

    // Se tem "___", coloca em negrito
    if (pergunta.includes('___')) {
        let com = pergunta.replace('___', '<strong>___</strong>');
        campoPergunta.innerHTML = com;
    } else {
        campoPergunta.innerHTML = pergunta;
    }

    // MONTAR AS RESPOSTAS (CARTAS BRANCAS)
    let areaCartas = pegarElemento('hand');
    areaCartas.innerHTML = ''; // Remove cartas antigas

    // Para cada resposta na mão...
    for (let i = 0; i < mao.length; i++) {
        let resposta = mao[i];

        // Cria um novo elemento de carta
        let novaCarta = document.createElement('div');
        novaCarta.className = 'card white-card';
        novaCarta.dataset.texto = resposta;

        // Adiciona o texto
        novaCarta.innerHTML = resposta + '.<br><span class="footer-text">Respostas</span>';

        // Quando clicarem, chama função
        novaCarta.onclick = function() {
            selecionarCarta(novaCarta);
        };

        // Coloca a carta na tela
        areaCartas.appendChild(novaCarta);
    }
}

// Quando o jogador clica em uma carta branca
function selecionarCarta(cartaClicada) {
    // Se já tem uma carta selecionada, não deixa escolher outra
    if (document.querySelector('.selecionada') !== null) {
        return;
    }

    // Pega todas as cartas da tela
    let todasCartas = pegarTodosCom('.white-card');

    // Para cada carta...
    for (let i = 0; i < todasCartas.length; i++) {
        let carta = todasCartas[i];

        // Remove classe de pré-seleção
        if (carta.classList.contains('pre-selecionada')) {
            carta.classList.remove('pre-selecionada');
        }

        // Coloca a classe opaca em todas
        carta.classList.add('opaca');
    }

    // Remove opaca da carta clicada
    cartaClicada.classList.remove('opaca');

    // Coloca pré-selecionada na carta clicada
    cartaClicada.classList.add('pre-selecionada');

    // Guarda qual carta foi selecionada
    cartaAtual = cartaClicada;

    // Mostra os botões Confirmar e Voltar
    pegarElemento('controles-acao').style.display = 'block';
}

// Botão VOLTAR - cancela a seleção
function cancelarEscolha() {
    // Zera a carta selecionada
    cartaAtual = null;

    // Esconde os botões
    pegarElemento('controles-acao').style.display = 'none';

    // Pega todas as cartas
    let todasCartas = pegarTodosCom('.white-card');

    // Remove classes extras de todas
    for (let i = 0; i < todasCartas.length; i++) {
        let carta = todasCartas[i];
        carta.classList.remove('pre-selecionada');
        carta.classList.remove('opaca');
    }
}

// Botão CONFIRMAR - finaliza a escolha
function confirmarEscolha() {
    // Se nenhuma carta foi selecionada, cancela
    if (cartaAtual === null) {
        return;
    }

    // Esconde os botões
    pegarElemento('controles-acao').style.display = 'none';

    // Não permite mais rolagem
    pegarElemento('hand').style.overflowX = 'visible';

    // Pega todas as cartas
    let todasCartas = pegarTodosCom('.white-card');

    // Para cada carta...
    for (let i = 0; i < todasCartas.length; i++) {
        let carta = todasCartas[i];

        // Remove classes
        carta.classList.remove('pre-selecionada');
        carta.classList.remove('opaca');

        // Se for a selecionada, adiciona "selecionada"
        if (carta === cartaAtual) {
            carta.classList.add('selecionada');
        } else {
            // Se não, adiciona "escondida"
            carta.classList.add('escondida');
        }
    }

    // Pega a pergunta
    let campoPergunta = pegarElemento('black-text');
    let texto_pergunta = campoPergunta.dataset.original;

    // Pega a resposta
    let texto_resposta = cartaAtual.dataset.texto;

    // Formata a resposta com cores
    let resposta = '<strong style="color: #ffffff; text-decoration: underline;">' +
                   texto_resposta +
                   '</strong>';

    // Espera um pouco para fazer animação (300 milissegundos)
    setTimeout(function() {
        // Se a pergunta tem "___", coloca lá
        if (texto_pergunta.includes('___')) {
            campoPergunta.innerHTML = texto_pergunta.replace('___', resposta);
        } else {
            // Se não, coloca embaixo
            campoPergunta.innerHTML = texto_pergunta + '<br><br>' + resposta + '.';
        }
    }, 300);

    // Zera
    cartaAtual = null;
}

// Começa uma nova rodada
function novaRodada() {
    embaralharMao();
    renderizar();
}

// Quando a página carrega, começa o jogo
window.onload = function() {
    novaRodada();
};
