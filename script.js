const inputTask = document.querySelector("#input-task");
const addBtn = document.querySelector("#add-btn");
const taskTemplate = document.querySelector("#task-template");
const taskContainer = document.querySelector("#task-container");
const click = document.querySelector("#click");

let listNumber = 1;
const MAX_LIST_AMOUNT = 10;

function addTask() {
  const text = inputTask.value.trim();
  if (!text || listNumber > MAX_LIST_AMOUNT) return;

  const task = taskTemplate.content.cloneNode(true);
  task.id = listNumber;
  task.querySelector("label").appendChild(document.createTextNode(" " + text));
  taskContainer.appendChild(task);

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
  if (element.tagName === "LABEL") {
    element.parentElement.classList.toggle("checked");
  }
});
