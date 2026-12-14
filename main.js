var input = document.getElementById("input");
var taskContainer = document.getElementById("taskContainer");
var countTasks = document.getElementById("tasksCount");
var countCompleted = document.getElementById("completedCount");

var x = JSON.parse(localStorage.getItem("tasks")) || [];


// 1- Add Task
function addTask() {

    if (input.value.trim() === "") {
        alert("Please Enter a Task");
        return;
    }

    x.push({
        name: input.value,
        done: false
    });

    localStorage.setItem("tasks", JSON.stringify(x));

    alert("You Added New Task!");

    displayTasks();

    input.value = "";
}


// 2- Display Tasks
function displayTasks() {

    taskContainer.innerHTML = "";

    if (x.length === 0) {

        taskContainer.innerHTML =
            '<p class="empty">No Tasks To Show</p>';

    }

    for (var i = 0; i < x.length; i++) {

        var div = document.createElement("div");
        div.className = "d-flex justify-content-between align-items-center mb-3 p-2 bg-light";

        var p = document.createElement("p");
        p.textContent = x[i].name;

        // Check if task is completed
        if (x[i].done === true) {
            p.style.textDecoration = "line-through";
        }

        var deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "btn btn-danger";

        // 3- Delete One Task
        deleteBtn.addEventListener("click", function () {

            var index = Array.from(taskContainer.children).indexOf(div);

            x.splice(index, 1);

            localStorage.setItem("tasks", JSON.stringify(x));

            alert("You Deleted This Tasks");

            displayTasks();

        });

        div.appendChild(p);
        div.appendChild(deleteBtn);

        taskContainer.appendChild(div);

    }

    // Tasks Counter
    countTasks.textContent = x.length;

    // Completed Counter
    var completed = 0;

    for (var j = 0; j < x.length; j++) {

        if (x[j].done === true) {
            completed++;
        }

    }

    countCompleted.textContent = completed;

}


// 4- Finish All Tasks
function finish() {

    if (x.length === 0) {
        alert("No Tasks To Finish");
        return;
    }

    for (var i = 0; i < x.length; i++) {

        x[i].done = true;

    }

    localStorage.setItem("tasks", JSON.stringify(x));

    alert("You Finished All Tasks!");

    displayTasks();

}


// 5- Delete All Tasks
function deleteAllTasks() {

    if (x.length === 0) {
        alert("No Tasks To Delete");
        return;
    }

    x = [];

    localStorage.setItem("tasks", JSON.stringify(x));

    alert("You Deleted All Tasks");

    displayTasks();

}


// Display Tasks When Page Opens
displayTasks();