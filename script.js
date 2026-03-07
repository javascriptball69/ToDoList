const inputTask = document.querySelector("#input-task");
const addBtn = document.querySelector("#add-btn");
const taskTemplate = document.querySelector("#task-template");
const taskContainer = document.querySelector("#task-container");
const click = document.querySelector("#click");

let listNumber = 1;
const MAX_LIST_AMOUNT = 10;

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
    date : nowDate,
    taskSnapshot : '',
  }
} else {
  todayTodolist = savedState;
}

function loadTodolistTask() {
  // Check to see if its not empty
  if (todayTodolist.taskSnapshot.length !== 0) taskContainer.innerHTML = todayTodolist.taskSnapshot;
}

function saveTaskSnapshot() {
  const currentTaskSnapshot = taskContainer.innerHTML;
  todayTodolist.taskSnapshot = currentTaskSnapshot;
  saveTodolistState();
}

function addTask() {
  const text = inputTask.value.trim();
  if (!text || listNumber > MAX_LIST_AMOUNT) return;

  const task = taskTemplate.content.cloneNode(true);
  task.id = listNumber;
  task.querySelector("label").appendChild(document.createTextNode(" " + text));
  taskContainer.appendChild(task);

  saveTaskSnapshot();
  inputTask.value = '';
  listNumber++;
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
  click.play();
  const element = event.target;
  console.log(element.tagName);
  if (element.tagName === "LABEL") {
    element.parentElement.classList.toggle("checked");
  } else if (element.tagName === "INPUT") {
    element.parentElement.parentElement.classList.toggle("checked");
  } else if (element.tagName === "I") {
    element.parentElement.remove();
    saveTaskSnapshot();
  }
});

// Load the save sessions if it exist
loadTodolistTask();
