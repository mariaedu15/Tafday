
const campoTarefa = document.getElementById("campoTarefa");
const botaoAdicionar = document.getElementById("botaoAdicionar");
const listaTarefas = document.getElementById("listaTarefas");
const prioridadeTarefa = document.getElementById("prioridadeTarefa");
const dataTarefa = document.getElementById("dataTarefa");

// Elementos das estatísticas
const totalTarefas = document.getElementById("totalTarefas");
const tarefasPendentes = document.getElementById("tarefasPendentes");
const tarefasConcluidas = document.getElementById("tarefasConcluidas");

// Recuperar tarefas salvas
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

// Filtro selecionado
let filtroAtual = "todas";

// Identificar tarefa que está sendo editada
let indiceEdicao = null;


// SALVAR TAREFAS
function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}


// ATUALIZAR ESTATÍSTICAS
function atualizarEstatisticas() {

    const total = tarefas.length;

    const concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;

    const pendentes = total - concluidas;

    totalTarefas.textContent = total;
    tarefasConcluidas.textContent = concluidas;
    tarefasPendentes.textContent = pendentes;

}


// MOSTRAR TAREFAS
function mostrarTarefas() {

    listaTarefas.innerHTML = "";

    const tarefasFiltradas = tarefas.filter(tarefa => {

        if (filtroAtual === "pendentes") {
            return !tarefa.concluida;
        }

        if (filtroAtual === "concluidas") {
            return tarefa.concluida;
        }

        return true;

    });

    tarefasFiltradas.forEach(function(tarefa) {

        const item = document.createElement("li");

        const nomeTarefa = document.createElement("span");

        nomeTarefa.textContent = tarefa.texto;

        if (tarefa.concluida) {
            nomeTarefa.classList.add("concluida");
        }
        // Informações adicionais da tarefa
const informacoes = document.createElement("div");
informacoes.classList.add("informacoes-tarefa");

// Prioridade
const prioridade = document.createElement("span");

const nivelPrioridade = tarefa.prioridade || "media";

prioridade.textContent = "Prioridade: " + nivelPrioridade;
prioridade.classList.add("prioridade", nivelPrioridade);

// Data de entrega
const data = document.createElement("span");

if (tarefa.data) {
    const partes = tarefa.data.split("-");
    data.textContent = "Entrega: " + partes[2] + "/" + partes[1] + "/" + partes[0];
} else {
    data.textContent = "Sem data de entrega";
}

informacoes.appendChild(prioridade);
informacoes.appendChild(data);

        // Marcar como concluída
        nomeTarefa.addEventListener("click", function() {

            tarefa.concluida = !tarefa.concluida;

            salvarTarefas();
            mostrarTarefas();

        });
        // Botão editar
        const botaoEditar = document.createElement("button");

        botaoEditar.textContent = "Editar";
        botaoEditar.classList.add("editar");

        botaoEditar.addEventListener("click", function() {

        const indice = tarefas.indexOf(tarefa);

        editarTarefa(indice);

        });

        // Botão excluir
        const botaoExcluir = document.createElement("button");

        botaoExcluir.textContent = "Excluir";
        botaoExcluir.classList.add("excluir");

        botaoExcluir.addEventListener("click", function() {

            const indice = tarefas.indexOf(tarefa);

            tarefas.splice(indice, 1);

            salvarTarefas();
            mostrarTarefas();

        });

      item.appendChild(nomeTarefa);
      item.appendChild(informacoes);
      item.appendChild(botaoEditar);
      item.appendChild(botaoExcluir);

        listaTarefas.appendChild(item);

    });

    atualizarEstatisticas();

}


function adicionarTarefa() {

    const texto = campoTarefa.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    if (indiceEdicao !== null) {

        tarefas[indiceEdicao].texto = texto;
        tarefas[indiceEdicao].prioridade = prioridadeTarefa.value;
        tarefas[indiceEdicao].data = dataTarefa.value;

        indiceEdicao = null;

        botaoAdicionar.textContent = "Adicionar tarefa";

    } else {

        const novaTarefa = {
            texto: texto,
            concluida: false,
            prioridade: prioridadeTarefa.value,
            data: dataTarefa.value
        };

        tarefas.push(novaTarefa);

    }

    salvarTarefas();
    mostrarTarefas();

    campoTarefa.value = "";
    prioridadeTarefa.value = "media";
    dataTarefa.value = "";

}

// EDITAR TAREFA
function editarTarefa(indice) {

    const tarefa = tarefas[indice];

    campoTarefa.value = tarefa.texto;
    prioridadeTarefa.value = tarefa.prioridade || "media";
    dataTarefa.value = tarefa.data || "";

    indiceEdicao = indice;

    botaoAdicionar.textContent = "Salvar alterações";
}

// EVENTO DO BOTÃO ADICIONAR
botaoAdicionar.addEventListener("click", adicionarTarefa);


// ADICIONAR COM ENTER
campoTarefa.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        adicionarTarefa();
    }

});


// FILTROS
const botoesFiltro = document.querySelectorAll(".filtro");

botoesFiltro.forEach(function(botao) {

    botao.addEventListener("click", function() {

        filtroAtual = botao.dataset.filtro;

        // Atualizar botão ativo
        botoesFiltro.forEach(function(outroBotao) {
            outroBotao.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        mostrarTarefas();

    });

});


// INICIALIZAR
mostrarTarefas();
