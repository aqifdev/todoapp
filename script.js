const inputBox = document.querySelector("#inp");
const addButton = document.querySelector(".search-bar button");
const containerList = document.getElementById("container-list");

// 1..
function saveTasks() {
  localStorage.setItem("toDoTasks", containerList.innerHTML);
}

// 2.
function loadTasks() {
  containerList.innerHTML = localStorage.getItem("toDoTasks") || "";
}

// 3.
function addTask() {
  const taskText = inputBox.value.trim();
  if (taskText === "") {
    alert("Please Add a Task...");
    inputBox.focus();
    return;
  }
  // ab jab code agr true hai yaha se alert aara hai to return kr jayega to neeche vala chalega hi nhi to is baar else lagane ki need hi nahi hai ..
  const li = document.createElement("li");
  li.textContent = taskText;

  const dlt = document.createElement("span");
  dlt.textContent = "\u00d7"; // ye ek unicode hota hai X button ke liye .
  //   dlt.style.cssText =
  //     "position: absolute; right: 8px; top: 50%; transform: translateY(-50%); height: 30px; width: 30px; border-radius: 50%; text-align: center; line-height: 30px; font-size: 22px;"; ab ye humne css se krddiya
  dlt.classList.add("dlt-btn");

  li.appendChild(dlt);
  containerList.appendChild(li);
  inputBox.value = "";
  inputBox.focus();
  // yaha pr ek fnc call krenge baad mai : abhi humne use nhi banaya hai... ()
  saveTasks();
}
// 4.
addButton.addEventListener("click", function () {
  addTask();
});

// ab chalagea code direct enter key dabake , baar baar mouse click krne ki need nhi hai..
//5.
inputBox.addEventListener("keydown", function (evt) {
  if (evt.key === "Enter") {
    addTask();
  }
});

// 6.  remove and checked....
containerList.addEventListener("click", function (evt) {
  console.log(evt);
  if (evt.target.tagName === "LI") {
    evt.target.classList.toggle("checked");
    saveTasks();
  } else if (evt.target.classList.contains("dlt-btn")) {
    evt.target.parentElement.remove(); // parent elemnt remove hogaa yani hmne sabse pehle upar span ko li ke andar daala, aur span ka parent li hai , to isse poora parent yaani li remove ho jayega .
    saveTasks();
  }
});

loadTasks();
