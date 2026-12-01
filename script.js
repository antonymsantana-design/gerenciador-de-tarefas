const TaskName = document.getElementById('nomeTare')
const btnTask = document.getElementById('btnTare')

const Total = document.getElementById('NumTotal')
const completed = document.getElementById('NumConc')

const Cards = document.getElementById('tareCrds')

let tasks = [];

btnTask.addEventListener("click", function () {
    tasks.push({
        id: Date.now(),
        nome: TaskName.value
    });
    for (let index = 0; index < tasks.length; index++) {
        Cards.innerHTML += `
<div class="cardTarefa">
    <p class="nomeTask">${tasks[index].nome}</p>

    <div class="botoesTask">
        <button class="btnConcluir">Concluir</button>
        <button class="btnExcluir">Excluir</button>
    </div>
</div>`

    }
})

