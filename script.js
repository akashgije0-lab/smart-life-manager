
// Load saved tasks when the application starts
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById("taskInput");
    const taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: taskName,
        completed: false
    });

    input.value = "";
    saveTasks();
    displayTasks();
}

function displayTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const name = document.createElement("span");
        name.textContent = task.name;

        if (task.completed) {
            name.style.textDecoration = "line-through";
        }

        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Complete";

        completeBtn.onclick = () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.style.marginLeft = "8px";

        deleteBtn.onclick = () => {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        };

        li.append(name, completeBtn, deleteBtn);
        taskList.appendChild(li);
    });

    document.getElementById("totalTasks").textContent = tasks.length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.completed).length;
}

// Display saved tasks immediately
displayTasks();

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function addExpense() {
    const name = document.getElementById("expenseName").value.trim();
    const amount = Number(document.getElementById("expenseAmount").value);
    const type = document.getElementById("expenseType").value;

    if (name === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid description and amount!");
        return;
    }

    expenses.push({
        name: name,
        amount: amount,
        type: type
    });

    localStorage.setItem("expenses", JSON.stringify(expenses));

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";

    displayExpenses();
}

function displayExpenses() {
    const list = document.getElementById("expenseList");
    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    expenses.forEach((item, index) => {
        if (item.type === "income") {
            income += item.amount;
        } else {
            expense += item.amount;
        }

        const li = document.createElement("li");
        li.textContent = `${item.name} - ₹${item.amount} (${item.type})`;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.style.marginLeft = "10px";

        deleteBtn.onclick = () => {
            expenses.splice(index, 1);
            localStorage.setItem("expenses", JSON.stringify(expenses));
            displayExpenses();
        };

        li.appendChild(deleteBtn);
        list.appendChild(li);
    });

    document.getElementById("totalIncome").textContent = "₹" + income;
    document.getElementById("expenseTotal").textContent = "₹" + expense;
    document.getElementById("balance").textContent = "₹" + (income - expense);
document.getElementById("totalExpenses").textContent = "₹" + expense;


}
updateChart();


displayExpenses();


function updateChart() {
    const canvas = document.getElementById("expenseChart");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const income = expenses
        .filter(item => item.type === "income")
        .reduce((sum, item) => sum + item.amount, 0);

    const expense = expenses
        .filter(item => item.type === "expense")
        .reduce((sum, item) => sum + item.amount, 0);

    const width = canvas.clientWidth;
    const height = 300;

    canvas.width = width;
    canvas.height = height;

    ctx.clearRect(0, 0, width, height);

    const max = Math.max(income, expense, 100);
    const barWidth = Math.min(100, width / 4);

    function drawBar(x, value, color, label) {
        const barHeight = (value / max) * 190;

        ctx.fillStyle = color;
        ctx.fillRect(
            x,
            230 - barHeight,
            barWidth,
            barHeight
        );

        ctx.fillStyle = "#ffffff";
        ctx.font = "14px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            "₹" + value,
            x + barWidth / 2,
            215 - barHeight
        );

        ctx.fillText(
            label,
            x + barWidth / 2,
            255
        );
    }

    ctx.strokeStyle = "#555555";
    ctx.beginPath();
    ctx.moveTo(20, 230);
    ctx.lineTo(width - 20, 230);
    ctx.stroke();

    drawBar(width * 0.25, income, "#D4AF37", "Income");
    drawBar(width * 0.60, expense, "#B85C5C", "Expenses");
   
}

 updateChart();

// Register Service Worker for PWA
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then(registration => {
                console.log(
                    "Service Worker registered successfully!",
                    registration.scope
                );
            })
            .catch(error => {
                console.log(
                    "Service Worker registration failed:",
                    error
                );
            });
    });
}
