const todolistTaskList = document.querySelector("#todolist-task-list");
const taskTemplate = document.querySelector("#todolist-task-template");
const addBtn = document.querySelector(".fa-plus");
const click = document.querySelector("#click");

let taskNumber = 1;

function createTask() {
  if (taskNumber >= 10) return;

  taskNumber++;
  const taskClone = taskTemplate.content.cloneNode(true);
  todolistTaskList.appendChild(taskClone);
}

addBtn.addEventListener("click", () => {
  click:play();
});
