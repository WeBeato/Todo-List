const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const addBtn = document.querySelector("#addBtn");

let tasks = [];

function renderTask() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");
        li.textContent = task.title;

        const liButtons = document.createElement("div")
        li.appendChild(liButtons);

        const removeBtn = document.createElement("button");
        removeBtn.className = "removeBtn";
        removeBtn.textContent = "حذف";
        liButtons.appendChild(removeBtn);
        removeBtn.addEventListener("click", function () {
            tasks.splice(index, 1);
            renderTask();
        });

        const doneBtn = document.createElement("button");
        doneBtn.className = "doneBtn";
        doneBtn.textContent = "انجام";
        liButtons.appendChild(doneBtn);
        doneBtn.addEventListener("click", function () {
            task.done = true;
            renderTask();
        });

        if (task.done) {
            li.className = "taskDone";
            doneBtn.textContent = "(انجام شد)";
            doneBtn.style.backgroundColor = "#000";
            li.style.color = "#fff";
            // removeBtn.remove();
        }


        taskList.appendChild(li);

    });
    if (tasks.every(task => task.done)) {
        taskList.innerHTML = "<h2>!!! همه کارها انجام شدند !!!</h2>";
    }
}

function addTask() {
    if (taskInput.value != "") {

        tasks.push({ title: taskInput.value, done: false });

        taskInput.value = "";

        renderTask();

    }
    else {
        alert("وظیفه‌ای وارد نشد!");
    }
}

addBtn.addEventListener("click", function () {
    addTask();
});
taskInput.addEventListener("keydown", function (event) {
    if (event.key == "Enter") {
        addTask();
    }
});


