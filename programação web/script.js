const conteudo = document.getElementById('conteudo');
const botao = document.querySelector('.botao');


class Personagem {
    constructor(imagem, nome, descricao) {
        this.imagem = imagem;
        this.nome = nome;
        this.descricao = descricao;
        this.pontuacao = 0;
    }

    adicionarPonto(pontos) {
        this.pontuacao += pontos;
    }

    resetarPontos() {
        this.pontuacao = 0;
    }
}


class Questionario {
    constructor(perguntas) {
        this.perguntas = perguntas;
        this.perguntaAtual = 0;
    }

    pegarPerguntaAtual() {
        return this.perguntas[this.perguntaAtual];
    }

    avancarPergunta() {
        this.perguntaAtual++;
    }

    temProximasPerguntas() {
        return this.perguntaAtual < this.perguntas.length;
    }
}


class Quiz {
    constructor(questionario, personagens) {
        this.questionario = questionario;
        this.personagens = personagens;
    }

    iniciarJogo() {
        this.personagens.forEach(p => p.resetarPontos());
        this.questionario.perguntaAtual = 0;
        this.mostrarPergunta();
    }

    mostrarPergunta() {
        if (this.questionario.temProximasPerguntas()) {
            const perguntaAtual = this.questionario.pegarPerguntaAtual();
            conteudo.innerHTML = `
                <h2>${perguntaAtual.texto}</h2>
                <div id="opcoes"></div>
            `;

            const opcoesDiv = document.getElementById('opcoes');
            perguntaAtual.opcoes.forEach((opcao, index) => {
                const button = document.createElement('button');
                button.innerText = opcao.texto;
                button.addEventListener('click', () => this.processarResposta(index));
                opcoesDiv.appendChild(button);
            });
        } else {
            this.mostrarResultado();
        }
    }

    processarResposta(indiceOpcao) {
        const perguntaAtual = this.questionario.pegarPerguntaAtual();
        const pontuacoes = perguntaAtual.opcoes[indiceOpcao].pontuacoes;

        this.personagens.forEach((personagem, index) => {
            personagem.adicionarPonto(pontuacoes[index]);
        });

        this.questionario.avancarPergunta();
        this.mostrarPergunta();
    }

    mostrarResultado() {
        const vencedor = this.personagens.reduce((a, b) => (a.pontuacao > b.pontuacao ? a : b));

        conteudo.innerHTML = `
            <h2>Você é: ${vencedor.nome}</h2>
            <img src="${vencedor.imagem}" alt="${vencedor.nome}" style="max-width: 200px;">
            <p>${vencedor.descricao}</p>
            <button class="botao"   onclick="location.reload()">Jogar Novamente</button>
        `;
    }
}

const perguntas = [
    {
        texto: "O que você mais gosta de fazer no tempo livre?",
        opcoes: [
            { texto: "Fritar hambúrgueres de siri ", pontuacoes: [3, 1, 2] },
            { texto: "Tocar clarinete ", pontuacoes: [1, 3, 1] },
            { texto: "Dormir sob uma pedra ", pontuacoes: [2, 1, 3] }
        ]
    },
    {
        texto: "Qual é sua reação quando alguém te chama para trabalhar?",
        opcoes: [
            { texto: "Sim, senhor! ", pontuacoes: [3, 1, 2] },
            { texto: "Aff, de novo não... ", pontuacoes: [1, 3, 1] },
            { texto: "Posso ir depois de cochilar? ", pontuacoes: [2, 1, 3] }
        ]
    },
    {
        texto: "Qual dessas comidas você prefere?",
        opcoes: [
            { texto: "Hambúrguer de Siri ", pontuacoes: [3, 1, 2] },
            { texto: "Salada sem graça ", pontuacoes: [1, 3, 1] },
            { texto: "Sorvete derretido ", pontuacoes: [2, 1, 3] }
        ]
    },
    {
        texto: "Qual dessas frases mais combina com você?",
        opcoes: [
            { texto: "Estou pronto! Estou pronto! ", pontuacoes: [3, 1, 2] },
            { texto: "Odeio segunda-feira. ", pontuacoes: [1, 3, 1] },
            { texto: "Vamos fazer nada o dia inteiro! ", pontuacoes: [2, 1, 3] }
        ]
    },
    {
        texto: "Qual é sua habilidade especial?",
        opcoes: [
            { texto: "Cozinhar como um mestre ", pontuacoes: [3, 1, 2] },
            { texto: "Tocar instrumentos musicais ", pontuacoes: [1, 3, 1] },
            { texto: "Pensar fora da... pedra ", pontuacoes: [2, 1, 3] }
        ]
    },
    {
        texto: "Como você reage ao ver água-vivas?",
        opcoes: [
            { texto: "Caço com minha rede e dou risada ", pontuacoes: [3, 1, 2] },
            { texto: "Corro pra casa resmungando ", pontuacoes: [1, 3, 1] },
            { texto: "Tento comer uma ", pontuacoes: [2, 1, 3] }
        ]
    },
    {
        texto: "Onde você gostaria de morar?",
        opcoes: [
            { texto: "Em um abacaxi ", pontuacoes: [3, 1, 2] },
            { texto: "Em uma casa moderna com arte ", pontuacoes: [1, 3, 1] },
            { texto: "Debaixo de uma pedra ", pontuacoes: [2, 1, 3] }
        ]
    },
    {
        texto: "Como seria seu dia perfeito?",
        opcoes: [
            { texto: "Trabalhar com amigos e sorrir ", pontuacoes: [3, 1, 2] },
            { texto: "Ficar sozinho ouvindo jazz ", pontuacoes: [1, 3, 1] },
            { texto: "Dormir, comer, dormir ", pontuacoes: [2, 1, 3] }
        ]
    },
    {
        texto: "Como você se diverte?",
        opcoes: [
            { texto: "Fazendo bolhas com amigos ", pontuacoes: [3, 1, 2] },
            { texto: "Lendo um livro chato ", pontuacoes: [1, 3, 1] },
            { texto: "Caindo do nada e rindo disso ", pontuacoes: [2, 1, 3] }
        ]
    },
    {
        texto: "Qual seu lema de vida?",
        opcoes: [
            { texto: "Sempre feliz, sempre pronto! ", pontuacoes: [3, 1, 2] },
            { texto: "A vida é um tédio. ", pontuacoes: [1, 3, 1] },
            { texto: "A vida é curta, cochile mais. ", pontuacoes: [2, 1, 3] }
        ]
    }
];

// Personagens
const personagens = [
    new Personagem("bob.png", "Bob Esponja", "Você é animado, otimista e sempre vê o melhor nas pessoas!"),
    new Personagem("lula.png", "Lula Molusco", "Você é sério, artístico e valoriza sua paz e tranquilidade."),
    new Personagem("patrick.png", "Patrick Estrela", "Você é divertido, espontâneo e vive o momento com alegria!")
];

// Inicializa o jogo
const questionario = new Questionario(perguntas);
const jogo = new Quiz(questionario, personagens);

// Botão da página inicial
botao.addEventListener('click', () => {
    jogo.iniciarJogo();
});