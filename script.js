const inputTask = document.querySelector("#input-task");
const addBtn = document.querySelector("#add-btn");
const taskTemplate = document.querySelector("#task-template");
const taskContainer = document.querySelector("#task-container");
const click = document.querySelector("#click");

const MAX_LIST_AMOUNT = 5;

function saveTodolistState() {
  localStorage.setItem("todayTodolist", JSON.stringify(todayTodolist));
}

// Reset state (Copy and paste into console):
// localStorage.setItem("todayTodolist", JSON.stringify());

function loadTodolistState() {
  try {
    return JSON.parse(localStorage.getItem("todayTodolist"));
  } catch {
    return null;  // Fallback if corrupted
  }
}

let todayTodolist;
let savedState = loadTodolistState();
let nowDate = new Date().toISOString().split("T")[0];

if (!savedState || savedState.date !== nowDate) {
  todayTodolist = {
    date: nowDate,
    tasks: [],
  }
} else {
  todayTodolist = savedState;
}

function saveTask() {
  const tasks = [...taskContainer.querySelectorAll(".task-item")].map(task => ({
    text: task.querySelector("label").innerText.trim(),
    checked: task.classList.contains("checked"),
  }));
  todayTodolist.tasks = tasks;
  saveTodolistState();
}

function createTask(text) {
  const task = taskTemplate.content.cloneNode(true);
  task.querySelector("label").appendChild(document.createTextNode(" " + text));
  return task;
}

function loadTodolistTask() {
  if (!todayTodolist.tasks) return;
  taskContainer.innerHTML = '';
  todayTodolist.tasks.forEach(taskObj => {
    const task = createTask(taskObj.text);
    if (taskObj.checked) task.querySelector(".task-item").classList.add("checked");
    taskContainer.appendChild(task);
  });
}

function addTask() {
  const text = inputTask.value.trim();
  if (!text || todayTodolist.tasks.length >= MAX_LIST_AMOUNT) return;

  const task = createTask(text);
  taskContainer.appendChild(task);
  
  saveTask();
  inputTask.value = '';
}

addBtn.addEventListener("click", () => {
  click.play();
  addTask();
});

document.addEventListener("keydown", (event) => {
  if (event.key == "Enter") {
    event.preventDefault();
    click.play();
    addTask();
  }
});

taskContainer.addEventListener("click", (event) => {
  const element = event.target;
  if (element.tagName === "INPUT") {
    click.play();
    element.closest(".task-item").classList.toggle("checked");
  } else if (element.tagName === "I") {
    click.play();
    element.parentElement.remove();
    saveTask();
    loadTodolistTask();
  }
});

// Load the save sessions if it exist
loadTodolistTask();
