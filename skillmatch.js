// Perfil do candidato (Objeto literal, chaves e valores)
const candidato = {
    nome: "Ana",
    area: "Front-End",
    habilidades: ["JavaScript", "GitHub", "Lógica de Programação", "Kanban"],
    experienciaMeses: 3
};

// POO: Classe principal
class Vaga {
    constructor(empresa, cargo, requisitos, salario, modalidade) {
        this.empresa = empresa;
        this.cargo = cargo;
        this.requisitos = requisitos;
        this.salario = salario;
        this.modalidade = modalidade;
    }

    exibirResumo() {
        return `${this.cargo} na empresa ${this.empresa}`;
    }
}

// POO: Classe herdada (Herança e uso do this)
class VagaFrontEnd extends Vaga {
    constructor(empresa, cargo, requisitos, salario, modalidade, nivel) {
        super(empresa, cargo, requisitos, salario, modalidade);
        this.nivel = nivel;
    }

    exibirNivel() {
        return `Nível da vaga: ${this.nivel}`;
    }
}

// Arrays populados com instâncias da classe
const bancoDadosVagas = [
    new VagaFrontEnd("TechStart", "Desenvolvedor Front-End Júnior", ["JavaScript", "GitHub", "Lógica de Programação"], 2800, "Remoto", "Junior"),
    new VagaFrontEnd("CodeLab", "Estágio Front-End", ["JavaScript", "Kanban", "GitHub"], 1800, "Híbrido", "Estágio"),
    new VagaFrontEnd("WebSolutions", "Programador JavaScript Júnior", ["JavaScript", "Arrays", "Objetos", "Funções"], 3000, "Presencial", "Junior")
];

// Promises: Simulação de busca em servidor
function buscarVagasSimuladas() {
    return new Promise((resolve) => {
        console.log("Carregando vagas do servidor...");
        setTimeout(() => {
            resolve(bancoDadosVagas);
        }, 1000);
    });
}

// Closures: Contador de checagens interno
function criarContadorDeAnalises() {
    let total = 0;
    return function() {
        total++;
        return total;
    };
}
const contador = criarContadorDeAnalises();

// Callbacks: Processamento e finalização de logs
function finalizarAnalise(nomeCandidato, callback) {
    console.log("\nAnálise finalizada!");
    callback(nomeCandidato);
}

function exibirMensagemFinal(nome) {
    console.log(`${nome}, revise suas habilidades faltantes e atualize seu plano de estudos.\n`);
}

// Função de Processamento Principal
function motorTriagem(candidato, listaVagas) {
    let todasHabilidadesFaltantes = [];

    // Métodos de Array: map e filter aplicados com Arrow Functions
    const resultadosVagas = listaVagas.map(vaga => {
        const habilidadesEncontradas = candidato.habilidades.filter(hab => vaga.requisitos.includes(hab));
        const habilidadesFaltantes = vaga.requisitos.filter(hab => !candidato.habilidades.includes(hab));
        
        habilidadesFaltantes.forEach(hab => {
            if (!todasHabilidadesFaltantes.includes(hab)) {
                todasHabilidadesFaltantes.push(hab);
            }
        });

        contador(); 

        const compatibilidade = Math.round((habilidadesEncontradas.length / vaga.requisitos.length) * 100);

        // Condicionais (if-else) e operadores matemáticos
        let classificacao = "";
        if (compatibilidade >= 80 && compatibilidade <= 100) {
            classificacao = "Alta compatibilidade";
        } else if (compatibilidade >= 50 && compatibilidade <= 79) {
            classificacao = "Média compatibilidade";
        } else {
            classificacao = "Baixa compatibilidade";
        }

        return { vagaObj: vaga, compatibilidade, habilidadesEncontradas, habilidadesFaltantes, classificacao };
    });

    console.log(`\n==================================================`);
    console.log(`   SISTEMA SKILLMATCH JS - RELATÓRIO DE TRIAGEM   `);
    console.log(`==================================================`);
    
    // Laço de Repetição obrigatório (for clássico)
    for (let i = 0; i < resultadosVagas.length; i++) {
        const res = resultadosVagas[i];
        console.log(`Empresa: ${res.vagaObj.empresa}`);
        console.log(`Cargo: ${res.vagaObj.cargo} (${res.vagaObj.exibirNivel()})`);
        console.log(`Compatibilidade: ${res.compatibilidade}%`);
        console.log(`Habilidades encontradas: ${res.habilidadesEncontradas.join(", ") || "Nenhuma"}`);
        console.log(`Habilidades faltantes: ${res.habilidadesFaltantes.join(", ") || "Nenhuma"}`);
        console.log(`Classificação: ${res.classificacao}`);
        console.log(`--------------------------------------------------`);
    }

    // Método de Array: reduce
    const melhorResultado = resultadosVagas.reduce((max, atual) => atual.compatibilidade > max.compatibilidade ? atual : max, resultadosVagas);

    console.log(`Vaga mais compatível:`);
    console.log(`${melhorResultado.vagaObj.exibirResumo()}`);
    console.log(`Compatibilidade: ${melhorResultado.compatibilidade}%`);
    console.log(`--------------------------------------------------`);

    console.log(`Recomendação de estudo:`);
    if (todasHabilidadesFaltantes.length > 0) {
        console.log(`Priorize estudar ${todasHabilidadesFaltantes.join(", ")}, pois esses conteúdos aparecem nas vagas analisadas.`);
    }

    console.log(`--------------------------------------------------`);
    console.log(`Total de checagens na Closure: ${contador() - 1}`);
    console.log(`==================================================`);

    finalizarAnalise(candidato.nome, exibirMensagemFinal);
}

// Async/Await para gerenciar a busca assíncrona
async function iniciarSistema() {
    const vagasCarregadas = await buscarVagasSimuladas();
    console.log("Vagas carregadas com sucesso!");
    motorTriagem(candidato, vagasCarregadas);
}

// Execução inicial do script
iniciarSistema();
