const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const completedCount = document.getElementById("completed-count");

let tasks = [];
let nextId = 1;

// Atualiza os números exibidos acima da lista.
function updateSummary() {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;

  taskCount.textContent = `${total} ${total === 1 ? "tarefa" : "tarefas"}`;
  completedCount.textContent = `${completed} concluída${completed === 1 ? "" : "s"}`;
}

// Desenha novamente a lista de tarefas na página.
function renderTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    const emptyState = document.createElement("li");
    emptyState.className = "empty-state";
    emptyState.innerHTML = `
      <span class="empty-icon" aria-hidden="true">✓</span>
      <strong>Nenhuma tarefa por enquanto</strong>
      <span>Digite uma tarefa acima para começar.</span>
    `;
    taskList.appendChild(emptyState);
    updateSummary();
    return;
  }

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Marcar ${task.text} como concluída`);
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-button";
    removeButton.textContent = "Remover";
    removeButton.addEventListener("click", () => removeTask(task.id));

    item.append(checkbox, text, removeButton);
    taskList.appendChild(item);
  });

  updateSummary();
}

// Adiciona uma nova tarefa à lista.
function addTask(text) {
  const cleanText = text.trim();

  if (cleanText === "") {
    taskInput.focus();
    return;
  }

  tasks.push({
    id: nextId++,
    text: cleanText,
    completed: false
  });

  renderTasks();
}

// Alterna entre tarefa pendente e concluída.
function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );

  renderTasks();
}

// Remove uma tarefa pelo identificador.
function removeTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  renderTasks();
}

// Captura o envio do formulário sem recarregar a página.
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(taskInput.value);
  taskInput.value = "";
  taskInput.focus();
});

// Mostra o estado inicial da aplicação.
renderTasks();
