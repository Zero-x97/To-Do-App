let button = document.querySelector(".add-btn");
let input = document.querySelector(".input");
let data = document.querySelector(".data");

let array = [];

get();

button.onclick = function () {
  if (input.value == "") {
    data.innerHTML = "Please Enter A Valid Input";
  } else {
    const tasks = {
      id: new Date(),
      title: input.value,
    };

    array.push(tasks);
    set();

    // Loop And Show
    loop();
  }
};

// Loop On Data
function loop() {
  data.innerHTML = "";
  array.forEach((task) => {
    // Main Div
    let mainDiv = document.createElement("div");
    mainDiv.className = "task";
    mainDiv.appendChild(document.createTextNode(task.title));

    // The Delete Span
    let span = document.createElement("span");
    span.classList = "delete";
    span.appendChild(document.createTextNode("Delete"));
    // Span Click
    span.onclick = function () {
      // Remove From Page
      mainDiv.remove();

      // Remove From Local
      deleteFromLocal(task.id);

      // Set To Local
      set();
    };

    // Append All To Parent Divs
    mainDiv.appendChild(span);
    data.appendChild(mainDiv);
  });
  input.value = "";
}

/* Local Storage */

// Save Data To Local Storage
function set() {
  window.localStorage.setItem("tasks", JSON.stringify(array));
}

// Get Item From Local Storage
function get() {
  let storedData = window.localStorage.getItem("tasks");

  if (storedData) {
    array = JSON.parse(storedData);

    loop();
  }
}

// Delete From LocalStorage
function deleteFromLocal(tasksId) {
  array = array.filter((task) => task.id != tasksId);
}
