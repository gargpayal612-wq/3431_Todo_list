const inputBox = document.getElementById("input");
const addTask = document.getElementById("button");
const list = document.getElementById("ul");

// Load data from localStorage
let todo = JSON.parse(localStorage.getItem("todo")) || [];


function saveTodo() {
    localStorage.setItem("todo", JSON.stringify(todo));
}


function addTodo() {

    const task = inputBox.value.trim();

    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    todo.push({
        text: task,
        completed: false
    });

    inputBox.value = "";

    saveTodo();

    renderTodo();
}


function createTodo(item, index) {

    const li = document.createElement("li");

    const left = document.createElement("div");
    left.className = "left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.completed;

    const span = document.createElement("span");
    span.innerText = item.text;

    if (item.completed) {
        span.classList.add("completed");
    }

    checkbox.addEventListener("change", () => {

        todo[index].completed = checkbox.checked;

        saveTodo();

        renderTodo();

    });

    left.appendChild(checkbox);
    left.appendChild(span);

    const actions = document.createElement("div");
    actions.className = "actions";

   
    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";

    editBtn.addEventListener("click", () => {

        let updatedTask = prompt("Edit Task", item.text);

        if (updatedTask === null) {
            return;
        }

        updatedTask = updatedTask.trim();

        if (updatedTask === "") {
            alert("Task cannot be empty.");
            return;
        }

        todo[index].text = updatedTask;

        saveTodo();

        renderTodo();

    });

    
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.addEventListener("click", () => {

        deleteTodo(index);

    });

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(left);
    li.appendChild(actions);

    return li;
}


function deleteTodo(index) {

    todo.splice(index, 1);

    saveTodo();

    renderTodo();

}


function renderTodo() {

    list.innerHTML = "";

    todo.forEach((item, index) => {

        const li = createTodo(item, index);

        list.appendChild(li);

    });

}


addTask.addEventListener("click", addTodo);


inputBox.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        addTodo();

    }

});

// Load saved tasks
renderTodo();