// BANCO DE CARTAS
const cartasPretas = [
  "Igor é um ___",
  "Icaro usa muito ___",
  "Python é ___",
  "Thais torce pro ___",
  "Quando acordo eu penso em ___",
  "Na aula de Introdução ao computador tem muito ___",
  "Em mundo de dados eu só quero ___",
  "Nossa turma é tão ___ que até o professor se assusta",
  "O que não pode faltar no meu café da manhã é ___",
  "O que eu mais odeio é ___",
  "___ é a melhor coisa do mundo"
];

const cartasBrancas = [
  "paz",
  "melhor linguagem",
  "jacaré",
  "gêmeo",
  "jogador de basquete",
  "o coisa do quarteto fantástico",
  "shampoo francês chique",
  "roblox",
  "Fluminense",
  "Vasco da Gama",
  "Grêmio",
  "Tuff",
  "banheiro",
  "panela de pressão",
  "Sandália kenner",
  "Freddy fazbear",
  "Péssimo gamer",
  "entendimento de alto nível",
  "Inteligência artificial F.C",
  "naruto shippuden",
  "Goku",
  "Laranja mecânica",
  "Calvo aos 15",
  "Minecraft sem mods",
  "Explosão solar",
  "Café solúvel",
  "Chines mestre do kung fu",
  "Cabra da peste",
  "G.O.A.T da silva",
  "Botafogo da paraíba",
  "Bumblebee",
  "Inteligência Manual",
  "Primo do Jeff bezos",
  "Inimigo mortal do elon musk sem carros",
  "cabeça de melancia",
  "manteiga de cacau",
  "sport clube do recife o leão do nordeste",
  "Canva",
  "Lebron James do agreste",
  "unha encravada",
  "siso podre",
  "dor de ouvido",
  "Escoliose severa",
  "Destruição em massa da camada de ozonio",
  "Proteção aos animais extintos",
  "explorar a australia",
  "tem medo severo do escuro",
  "cabeças de bonecas barbies"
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