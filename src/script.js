  // === BANCO DE DADOS DAS CARTAS ===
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

        let mao = [];
        let cartaAtual = null; 

        // Sorteia um item aleatório
        function sortearItem(array) {
            return array[Math.floor(Math.random() * array.length)];
        }

        // Dá 5 cartas aleatórias ao jogador
        function embaralharMao() {
            mao = [];
            for(let i = 0; i < 5; i++) {
                mao.push(sortearItem(cartasBrancas));
            }
        }

        // Atualiza a tela com as cartas da rodada
        function renderizar() {
            cartaAtual = null; 
            document.getElementById('controles-acao').style.display = 'none'; 
            document.getElementById('hand').style.overflowX = 'auto';

            // 1. Sorteia a carta preta
            let textoPreto = sortearItem(cartasPretas);
            const blackTextEl = document.getElementById('black-text');
            
            blackTextEl.dataset.original = textoPreto;

            if (textoPreto.includes('___')) {
                blackTextEl.innerHTML = textoPreto.replace('___', '<strong>___</strong>');
            } else {
                blackTextEl.innerHTML = textoPreto;
            }

            // 2. Arruma as cartas brancas
            const handDiv = document.getElementById('hand');
            handDiv.innerHTML = ''; 

            mao.forEach(cartaTexto => {
                const cardEl = document.createElement('div');
                cardEl.className = 'card white-card';
                cardEl.dataset.texto = cartaTexto; 
                
                cardEl.innerHTML = `
                    <span>${cartaTexto}.</span>
                    <span class="footer-text">Respostas</span>
                `;
                
                // 3. Pré-seleção da carta (agora com borda preta)
                cardEl.onclick = () => {
                    if (document.querySelector('.selecionada')) return;

                    const todasCartas = document.querySelectorAll('.white-card');
                    todasCartas.forEach(c => {
                        c.classList.remove('pre-selecionada');
                        c.classList.add('opaca');
                    });

                    cardEl.classList.remove('opaca');
                    cardEl.classList.add('pre-selecionada');
                    
                    cartaAtual = cardEl;
                    document.getElementById('controles-acao').style.display = 'block';
                };
                
                handDiv.appendChild(cardEl);
            });
        }

        // Função do botão VOLTAR
        function cancelarEscolha() {
            cartaAtual = null;
            document.getElementById('controles-acao').style.display = 'none'; 

            const todasCartas = document.querySelectorAll('.white-card');
            todasCartas.forEach(c => {
                c.classList.remove('pre-selecionada');
                c.classList.remove('opaca');
            });
        }

        // Função do botão CONFIRMAR
        function confirmarEscolha() {
            if (!cartaAtual) return;

            document.getElementById('controles-acao').style.display = 'none'; 
            document.getElementById('hand').style.overflowX = 'visible';

            const todasCartas = document.querySelectorAll('.white-card');
            todasCartas.forEach(c => {
                c.classList.remove('pre-selecionada');
                c.classList.remove('opaca');

                if (c === cartaAtual) {
                    c.classList.add('selecionada'); 
                } else {
                    c.classList.add('escondida'); 
                }
            });

            const blackTextEl = document.getElementById('black-text');
            const textoOriginal = blackTextEl.dataset.original;
            const textoResposta = cartaAtual.dataset.texto;
            
            // Texto em branco e negrito
            const respostaDestacada = `<strong style="color: #ffffff; text-decoration: underline;">${textoResposta}</strong>`;

            setTimeout(() => {
                if (textoOriginal.includes('___')) {
                    blackTextEl.innerHTML = textoOriginal.replace('___', respostaDestacada);
                } else {
                    blackTextEl.innerHTML = textoOriginal + '<br><br>' + respostaDestacada + '.';
                }
            }, 300);

            cartaAtual = null; 
        }

        // Reseta o jogo
        function novaRodada() {
            embaralharMao();
            renderizar();
        }

        // Inicia automaticamente
        window.onload = novaRodada();