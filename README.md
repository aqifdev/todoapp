const inputBox = document.getElementById("inp");
const addButton = document.querySelector(".search-bar button");
const taskList = document.getElementById("container-list");

function saveTasks() {
  localStorage.setItem("todoTasks", taskList.innerHTML);
}

function loadTasks() {
  taskList.innerHTML = localStorage.getItem("todoTasks") || "";
}

function addTask() {
  const taskText = inputBox.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    inputBox.focus();
    return;
  }

  const listItem = document.createElement("li");
  listItem.textContent = taskText;

  const deleteButton = document.createElement("span");
  deleteButton.textContent = "\u00d7";
  deleteButton.style.cssText =
    "position:absolute; right:8px; top:50%; transform:translateY(-50%); width:30px; height:30px; line-height:30px; text-align:center; border-radius:50%; font-size:22px;";

  listItem.appendChild(deleteButton);
  taskList.appendChild(listItem);
  inputBox.value = "";
  inputBox.focus();
  saveTasks();
}

addButton.addEventListener("click", addTask);

inputBox.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

taskList.addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    event.target.classList.toggle("checked");
    saveTasks();
  } else if (event.target.tagName === "SPAN") {
    event.target.parentElement.remove();
    saveTasks();
  }
});

Agar user ne × (<span>) par click kiya:

event.target.parentElement.remove(): Ise teen tukdon me padh:

event.target → wo <span> (×) jis par click hua.

.parentElement → us <span> ka ek step upar wala parent, yaani poora <li> ("Buy groceries ×").

.remove() → us poore <li> ko screen (DOM) se uda deta hai! (Agar .parentElement na likhta, toh sirf × gayab hota aur "Buy groceries" wahin pada rehta.)

saveTasks(): Updated list dubara save karta hai, warna refresh karte hi delete kiya hua task wapas aa jaata.

loadTasks();
