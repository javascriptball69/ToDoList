const inputTask = document.querySelector("#input-task");
const addBtn = document.querySelector("#add-btn");
const taskContainer = document.querySelector("#task-container");
const click = document.querySelector("#click");

let listNumber = 1;
const MAX_LIST_AMOUNT = 10;

addBtn.addEventListener("click", () => {
  click.play();
  if (inputTask.value.length > 0 && listNumber <= MAX_LIST_AMOUNT) {
    const li = document.createElement("li");
    li.id = listNumber;
    li.textContent = `${listNumber}. ${inputTask.value}`;
    inputTask.value = '';
    taskContainer.appendChild(li);
    listNumber++;
  }
});
