# gerenciador-de-tarefas
gerenciador de tarefas


* {
    font-family: Arial, sans-serif;
    padding: 0px;
    margin: 0px;
}

header {
    text-align: center;
    padding-top: 20px;
    margin-bottom: 60px;
    font-size: 28px;
}

.cima {
    width: 80%;
    margin: 30px auto;
    border-radius: 10px;
}

.cimaInput {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 30px;
}

.quantDiv {
    display: flex;
    justify-content: space-between;
    width: 90%;
    margin: 0 auto;
}


.nomeTare {
    flex: 1;
    padding: 12px;
    border-radius: 5px;
    border: 1px solid gray;
}

.btnTare {
    padding: 12px;
    border-radius: 5px;
    border: 1px solid black;
    background-color: black;
    color: white;
    cursor: pointer;
    transition: 0.3s ease;

}

.btnTare:hover {
    background-color: rgb(63, 63, 63);
}

.TotalTare {
    border: 1px solid gray;
    border-radius: 10px;
    width: 20vw;
    height: 10vh;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 10px;
}

.listTare {
    width: 75%;
    margin: 70px auto;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    border: 1px solid gray;
    border-radius: 10px;
}

.tareCrds {
    padding: 15px;
    border-radius: 5px;
}

.h1List{
    padding: 10px;
    border-bottom: 1px gray solid;
    margin-bottom: 40px;
}

.NumTotal{
    font-size: 20px;
}

.ConcTare{
    color: green;
    font-size: 20px;
}

.numpend{
    color: red;
    font-size: 20px;
}

@media (max-width: 768px) {

    header {
        font-size: 22px;
        margin-bottom: 30px;
    }

    .cima {
        width: 90%;
    }

    .quantDiv {
        width: 100%;
        gap: 15px;
        flex-wrap: wrap;
    }

    .TotalTare {
        width: 40%;
        height: 100px;
    }

    .listTare {
        width: 85%;
        margin-top: 40px;
    }
}

@media (max-width: 480px) {

    header {
        font-size: 18px;
        margin-bottom: 20px;
    }

    .cima {
        width: 95%;
    }

    .cimaInput {
        padding: 15px 5px;
        gap: 10px;
    }

    .nomeTare {
        min-width: 0;
        width: 100%;
    }

    .btnTare {
        padding: 12px 18px;
    }

    .quantDiv {
        flex-direction: column;
        align-items: center;
        gap: 12px;
    }

    .TotalTare {
        width: 90%;
        height: 90px;
    }

    .listTare {
        width: 90%;
        margin: 35px auto;
    }

    .h1List {
        margin-bottom: 20px;
        font-size: 22px;
    }

}     ****  const TaskName = document.getElementById('nomeTare').value
const btnTask = document.getElementById('btnTare')

const Total = document.getElementById('NumTotal')
const completed = document.getElementById('NumConc')

const Cards = document.getElementById('tareCrds')

let tasks = [];



***** <!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
    <script src="script.js" defer></script>
</head>
<header>
    <h1>TO DO LIST</h1>
</header>

<body>
    <div class="cima" id="cima">
        <div class="cimaInput" id="cimaInput">
            <input type="text" class="nomeTare" id="nomeTare" placeholder="What needs to be done?">
            <button class="btnTare" id="btnTare">Add</button>
        </div>
        <div class="quantDiv">
            <div class="TotalTare" id="TotalTare">
                <h2>Total Tasks</h2>
                <p id="NumTotal" class="NumTotal">0</p>
            </div>
            <div class="TotalTare" id="ConcTare">
                <h2>Completed tasks</h2>
                <p id="NumConc" class="ConcTare">0</p>
            </div>
            <div class="TotalTare">
                <h2>Tasks pending</h2>
                <p id="numpend" class="numpend">0</p>
            </div>
        </div>
    </div>

    <div class="listTare" id="listTare">
        <h1 class="h1List">List</h1>

        <div class="tareCrds" id="tareCrds">
            <p>no tasks</p>
        </div>
    </div>
</body>

</html>
