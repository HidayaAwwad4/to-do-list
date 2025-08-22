let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");

let currentFilter = "all";

const generateId = () => '_' + Math.random().toString(36).substr(2, 9);

const renderTasks = (filter = currentFilter) => {
  taskList.innerHTML = "";

  let sortedTasks = tasks.slice().sort((a, b) => a.completed - b.completed);
  if(filter === "active") sortedTasks = sortedTasks.filter(t => !t.completed);
  if(filter === "completed") sortedTasks = sortedTasks.filter(t => t.completed);

  sortedTasks.forEach(task => {
    const card = document.createElement("div");
    card.className = "task-card";

    card.innerHTML = `
      <div class="d-flex align-items-center">
        <input type="checkbox" ${task.completed ? "checked" : ""} class="form-check-input me-3">
        <span class="task-text ${task.completed ? "completed" : ""}">${task.name}</span>
      </div>
      <div class="btn-group">
        <button class="btn-edit btn btn-sm btn-primary"><i class="bi bi-pencil"></i></button>
        <button class="btn-delete btn btn-sm btn-danger"><i class="bi bi-trash3"></i></button>
      </div>
    `;

    const checkbox = card.querySelector("input[type='checkbox']");
    const text = card.querySelector(".task-text");
    const editBtn = card.querySelector(".btn-edit");
    const deleteBtn = card.querySelector(".btn-delete");

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      text.classList.toggle("completed");
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks();
    });

    editBtn.addEventListener("click", () => {
      const newName = prompt("Edit task:", task.name);
      if(newName === null) return; // تم إلغاء التعديل
      const trimmed = newName.trim();
      if(!trimmed) { alert("Task cannot be empty!"); return; }
      task.name = trimmed;
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks();
    });


    deleteBtn.addEventListener("click", () => {
      tasks = tasks.filter(t => t !== task);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks();
    });

    taskList.appendChild(card);
  });
};

addTaskBtn.addEventListener("click", () => {
  const taskName = taskInput.value.trim();
  if(!taskName) { alert("Task cannot be empty!"); return; }
  if(tasks.some(t => t.name === taskName)) { alert("Task already exists!"); return; }

  tasks.push({ id: generateId(), name: taskName, completed: false });
  taskInput.value = "";
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
});

taskInput.addEventListener("keypress", e => {
  if(e.key === "Enter") addTaskBtn.click();
});

// الفلاتر
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.id;
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderTasks();
  });
});

renderTasks();
