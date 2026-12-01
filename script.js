
const TaskName = document.getElementById('nomeTare');
const btnTask = document.getElementById('btnTare');

const Total = document.getElementById('NumTotal');
const completed = document.getElementById('NumConc');
const pending = document.getElementById('numpend');

const Cards = document.getElementById('tareCrds');

let tasks = [];


btnTask.addEventListener("click", function () {

    let nome = TaskName.value.trim();

    if (nome === "") {
        alert("Digite uma tarefa!");
        return;
    }

    tasks.push({
        id: Date.now(),
        nome: nome,
        concluida: false
    });

    TaskName.value = "";

    mostrarTasks();

});


function mostrarTasks() {

    Cards.innerHTML = "";

    for (let index = 0; index < tasks.length; index++) {

        Cards.innerHTML += `
            <div class="cardTarefa">

                <p class="nomeTask">
                    ${tasks[index].concluida ? "<s>" + tasks[index].nome + "</s>" : tasks[index].nome}
                </p>

                <div class="botoesTask">

                    <button onclick="concluirTask(${tasks[index].id})">
                        ${tasks[index].concluida ? "Desfazer" : "Concluir"}
                    </button>

                    <button onclick="excluirTask(${tasks[index].id})">
                        Excluir
                    </button>

                </div>

            </div>
        `;
    }

    atualizarContadores();

}


function concluirTask(id) {

    for (let index = 0; index < tasks.length; index++) {

        if (tasks[index].id === id) {
            tasks[index].concluida = !tasks[index].concluida;
        }

    }

    mostrarTasks();

}


function excluirTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    mostrarTasks();

}


function atualizarContadores() {

    Total.textContent = tasks.length;

    completed.textContent = tasks.filter(task => task.concluida).length;

    pending.textContent = tasks.filter(task => !task.concluida).length;

}


mostrarTasks();
