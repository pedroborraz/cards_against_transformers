// BANCO DE CARTAS
const cartasPretas = [
    "Por que eu não consigo dormir à noite?",
    "A nova atração do parque de diversões é ___.",
    "O que os meus pais estão escondendo de mim?",
    "Durante a reunião, o chefe surpreendeu a todos mostrando ___.",
    "Qual é o meu superpoder secreto?",
    "A receita para o desastre absoluto inclui ___ e muito álcool.",
    "O que me faz rir em momentos inapropriados?"
];

const cartasBrancas = [
    "Uma galinha de borracha", "Impostos atrasados", "A vontade de chorar no banho",
    "Um pombo muito suspeito", "Alienígenas", "Dancinhas constrangedoras do TikTok",
    "O peso das minhas próprias escolhas", "Um Wi-Fi que cai toda hora",
    "O apocalipse zumbi", "Comer pizza fria no café da manhã", "Uma capivara raivosa",
    "Fingir que não viu a pessoa na rua", "Mensagens de áudio de 5 minutos"
];

// ESTADO DO JOGO
let cartaSelecionada = null;
let perguntaAtual = "";

// Função rápida para sortear qualquer lista
const sortear = (lista) => lista[Math.floor(Math.random() * lista.length)];

// LÓGICA PRINCIPAL

function novaRodada() {
    cartaSelecionada = null;
    document.getElementById('controles-acao').style.display = 'none';
    document.getElementById('hand').style.overflowX = 'auto';

    // Sorteia a pergunta preta e exibe
    perguntaAtual = sortear(cartasPretas);
    const campoPergunta = document.getElementById('black-text');
    campoPergunta.innerHTML = perguntaAtual.replace('___', '<strong>___</strong>');

    // Limpa a mesa e sorteia 5 respostas brancas
    const areaCartas = document.getElementById('hand');
    areaCartas.innerHTML = ''; 

    for (let i = 0; i < 5; i++) {
        let textoResposta = sortear(cartasBrancas);
        let divCarta = document.createElement('div');
        divCarta.className = 'card white-card';
        divCarta.innerHTML = `${textoResposta}.<br><span class="footer-text">Respostas</span>`;
        
        // Adiciona a ação de clique direto na carta
        divCarta.onclick = () => selecionarCarta(divCarta, textoResposta);
        areaCartas.appendChild(divCarta);
    }
}

function selecionarCarta(cartaClicada, texto) {
    // Se já confirmou a jogada, ignora novos cliques
    if (document.querySelector('.selecionada')) return;

    // Deixa todas opacas e tira a pré-seleção
    document.querySelectorAll('.white-card').forEach(carta => {
        carta.classList.remove('pre-selecionada');
        carta.classList.add('opaca');
    });

    // Destaca apenas a que foi clicada
    cartaClicada.classList.remove('opaca');
    cartaClicada.classList.add('pre-selecionada');
    
    // Salva a escolha
    cartaSelecionada = { elemento: cartaClicada, texto: texto };
    document.getElementById('controles-acao').style.display = 'block';
}

function cancelarEscolha() {
    cartaSelecionada = null;
    document.getElementById('controles-acao').style.display = 'none';
    
    // Restaura o visual normal de todas as cartas
    document.querySelectorAll('.white-card').forEach(carta => {
        carta.classList.remove('pre-selecionada', 'opaca');
    });
}

function confirmarEscolha() {
    if (!cartaSelecionada) return;

    document.getElementById('controles-acao').style.display = 'none';
    document.getElementById('hand').style.overflowX = 'visible';

    // Esconde as cartas rejeitadas e foca na escolhida
    document.querySelectorAll('.white-card').forEach(carta => {
        carta.classList.remove('pre-selecionada', 'opaca');
        if (carta === cartaSelecionada.elemento) {
            carta.classList.add('selecionada');
        } else {
            carta.classList.add('escondida');
        }
    });

    // Preenche a carta preta com a resposta (com animação de 300ms)
    const campoPergunta = document.getElementById('black-text');
    const visualResposta = `<strong style="color: #ffffff; text-decoration: underline;">${cartaSelecionada.texto}</strong>`;

    setTimeout(() => {
        if (perguntaAtual.includes('___')) {
            campoPergunta.innerHTML = perguntaAtual.replace('___', visualResposta);
        } else {
            campoPergunta.innerHTML = `${perguntaAtual}<br><br>${visualResposta}.`;
        }
    }, 300);
}

// Inicia o jogo automaticamente ao abrir o arquivo no navegador
window.onload = novaRodada;