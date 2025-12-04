// Elementos DOM
const placarDisplay = document.getElementById('placar');
const cronometroDisplay = document.getElementById('cronometro');
const casas = document.querySelectorAll('.casa');
const iniciarBtn = document.getElementById('iniciar-btn');
const gameOverTela = document.getElementById('game-over-tela');
const pontuacaoFinalDisplay = document.getElementById('pontuacao-final');
const jogarNovamenteBtn = document.getElementById('jogar-novamente-btn');

// Variáveis de Estado do Jogo
let pontuacao = 0;
let tempoRestante = 30; // 30 segundos de jogo
let jogoAtivo = false;
let intervaloTempo;
let intervaloAlvo;
let alvoAtual; // Para saber qual casa tem o alvo

// Constantes de Jogo (Para controle de dificuldade)
const tempoTotal = 30; // Segundos
let intervaloMin = 1000; // Tempo mínimo para aparecer um alvo (em ms)
let intervaloMax = 1500; // Tempo máximo

// ------------------------------------------------------------------
// LÓGICA DO JOGO
// ------------------------------------------------------------------

/**
 * Função principal para iniciar o jogo.
 */
function iniciarJogo() {
    // Resetar estado
    pontuacao = 0;
    tempoRestante = tempoTotal;
    jogoAtivo = true;
    placarDisplay.textContent = pontuacao;
    cronometroDisplay.textContent = `${tempoRestante}s`;
    gameOverTela.classList.remove('ativo');
    
    // Esconder o botão de iniciar/reiniciar
    iniciarBtn.style.display = 'none';

    // Iniciar contadores
    iniciarCronometro();
    iniciarAlvos();
}

/**
 * Controla a contagem regressiva do tempo.
 */
function iniciarCronometro() {
    intervaloTempo = setInterval(() => {
        tempoRestante--;
        cronometroDisplay.textContent = `${tempoRestante}s`;

        if (tempoRestante <= 0) {
            finalizarJogo();
        }
    }, 1000); // Executa a cada 1 segundo
}

/**
 * Controla o aparecimento e desaparecimento dos alvos.
 */
function iniciarAlvos() {
    // Limpar o alvo anterior, se houver
    limparAlvo();

    // 1. Escolhe uma casa aleatória
    const casaAleatoria = casas[Math.floor(Math.random() * casas.length)];
    
    // 2. Adiciona a classe 'alvo' para fazê-lo aparecer
    casaAleatoria.classList.add('alvo');
    alvoAtual = casaAleatoria; // Armazena o alvo atual

    // 3. Define o tempo aleatório para o próximo alvo
    const tempoProximoAlvo = Math.random() * (intervaloMax - intervaloMin) + intervaloMin;
    
    // 4. Aumenta a dificuldade com o tempo
    aumentarDificuldade();

    // 5. Agenda a próxima aparição
    intervaloAlvo = setTimeout(iniciarAlvos, tempoProximoAlvo);
}

/**
 * Remove o alvo de todas as casas.
 */
function limparAlvo() {
    casas.forEach(casa => {
        casa.classList.remove('alvo');
    });
}

/**
 * Aumenta a dificuldade do jogo reduzindo o tempo entre alvos.
 */
function aumentarDificuldade() {
    // A cada 5 segundos, reduz o tempo máximo de aparição
    if (tempoRestante % 5 === 0 && tempoRestante !== tempoTotal && intervaloMax > 500) {
        intervaloMax -= 50; // Reduz o tempo máximo em 50ms
        intervaloMin -= 25; // Reduz o tempo mínimo em 25ms
        if (intervaloMin < 300) intervaloMin = 300; // Limite mínimo
    }
}


/**
 * Executa quando uma casa é clicada.
 * @param {Event} e - O evento de clique.
 */
function handleCliqueCasa(e) {
    if (!jogoAtivo) return; // Se o jogo não estiver ativo, ignore o clique

    const casaClicada = e.currentTarget;

    if (casaClicada.classList.contains('alvo')) {
        // Se acertou o alvo
        pontuacao++;
        placarDisplay.textContent = pontuacao;

        // Limpa o alvo e reinicia o ciclo
        clearTimeout(intervaloAlvo); // Cancela o setTimeout atual
        limparAlvo(); // Limpa a classe alvo
        iniciarAlvos(); // Inicia o próximo alvo imediatamente
    } 
    // Se errou, não há penalidade, mas o jogo continua
}

/**
 * Finaliza o jogo e mostra a tela de Game Over.
 */
function finalizarJogo() {
    // Limpar todos os timers
    clearInterval(intervaloTempo);
    clearTimeout(intervaloAlvo);
    
    jogoAtivo = false;
    limparAlvo(); // Garante que o alvo desapareça

    // Mostrar tela de Game Over
    pontuacaoFinalDisplay.textContent = pontuacao;
    gameOverTela.classList.add('ativo');

    // Mudar texto do botão principal para "Reiniciar"
    iniciarBtn.textContent = 'Novo Jogo';
    iniciarBtn.style.display = 'none'; // Continua escondido, o botão da tela de Game Over será usado.
}


// ------------------------------------------------------------------
// LISTENERS DE EVENTOS
// ------------------------------------------------------------------

// Listener para o botão Iniciar
iniciarBtn.addEventListener('click', iniciarJogo);
jogarNovamenteBtn.addEventListener('click', iniciarJogo);

// Listener para as casas do tabuleiro
casas.forEach(casa => {
    casa.addEventListener('click', handleCliqueCasa);
});

// Inicialização: Mostra a pontuação inicial
document.addEventListener('DOMContentLoaded', () => {
    placarDisplay.textContent = '0';
    cronometroDisplay.textContent = `${tempoTotal}s`;
    
    // Esconder a tela de game over no início
    gameOverTela.classList.remove('ativo');
});