// Get elements
const addBtn = document.getElementById("addBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

// --- Load saved todos from localStorage ---
window.addEventListener("DOMContentLoaded", loadTodos);

function loadTodos() {
  const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
  savedTodos.forEach(todo => renderTodo(todo.text, todo.completed));
}

// --- Save todos to localStorage ---
function saveTodos() {
  const todos = [];
  document.querySelectorAll("#todoList li").forEach(li => {
    todos.push({
      text: li.querySelector("span").textContent,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("todos", JSON.stringify(todos));
}

// --- Add new todo ---
function addTodo(task) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = task;
  span.addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTodos();
  });

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", () => {
    const newTask = prompt("Edit your task:", span.textContent);
    if (newTask !== null && newTask.trim() !== "") {
      span.textContent = newTask;
      saveTodos();
    }
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete");
  deleteBtn.addEventListener("click", () => {
    li.remove();
    saveTodos();
  });

  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  todoList.appendChild(li);
  saveTodos();
}

// Button click se add
addBtn.addEventListener("click", () => {
  const task = todoInput.value.trim();
  if (task === "") {
    alert("Please enter a task!");
    return;
  }
  addTodo(task);
  todoInput.value = "";
});

// --- Enter key press se add ---
todoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addBtn.click();
  }
});

// --- Delete all todos ---
deleteAllBtn.addEventListener("click", () => {
  todoList.innerHTML = "";
  saveTodos();
});

// --- Render todo when loading ---
function renderTodo(task, completed = false) {
  const li = document.createElement("li");
  if (completed) li.classList.add("completed");

  const span = document.createElement("span");
  span.textContent = task;
  span.addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTodos();
  });

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", () => {
    const newTask = prompt("Edit your task:", span.textContent);
    if (newTask !== null && newTask.trim() !== "") {
      span.textContent = newTask;
      saveTodos();
    }
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete");
  deleteBtn.addEventListener("click", () => {
    li.remove();
    saveTodos();
  });

  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  todoList.appendChild(li);
}
