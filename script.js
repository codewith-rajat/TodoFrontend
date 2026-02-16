const BASE_URL = "http://localhost:8080";

/* =========================
   TOKEN HELPERS
========================= */
function getToken() {
  return localStorage.getItem("token");
}

function getAuthHeaders() {
  return {
    "Content-Type": "application/json",
    "Authorization": "Bearer " + getToken()
  };
}

/* =========================
   LOGIN
========================= */
async function login() {

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  if (!response.ok) {
    alert("Login failed");
    return;
  }

  const data = await response.json();
  localStorage.setItem("token", data.token);

  window.location.href = "dashboard.html";
}

/* =========================
   REGISTER
========================= */
async function register() {

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  if (!response.ok) {
    alert("Registration failed");
    return;
  }

  const data = await response.json();
  localStorage.setItem("token", data.token);

  window.location.href = "dashboard.html";
}

/* =========================
   ADD TASK
========================= */
async function addTask() {

  const taskInput = document.getElementById("taskInput");
  const task = taskInput.value;

  if (!task) return;

  const response = await fetch(`${BASE_URL}/addtask`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ task })
  });

  if (!response.ok) {
    alert("Failed to add task");
    return;
  }

  taskInput.value = "";
  loadTasks();
}

/* =========================
   LOAD TASKS
========================= */
async function loadTasks() {

  const token = getToken();
  if (!token) {
    window.location.href = "index.html";
    return;
  }

  const response = await fetch(`${BASE_URL}/tasks`, {
    method: "GET",
    headers: getAuthHeaders()
  });

  if (!response.ok) {
    alert("Failed to fetch tasks");
    return;
  }

  const tasks = await response.json();
  const tasksDiv = document.getElementById("tasks");

  tasksDiv.innerHTML = "";

  tasks.forEach(task => {

    const div = document.createElement("div");
    div.className =
      "p-2 mt-2 bg-gray-200 rounded flex justify-between items-center";

    div.innerHTML = `
      <span>${task.task}</span>
      <button onclick="deleteTask('${task.id}')"
        class="text-red-600 font-bold">
        X
      </button>
    `;

    tasksDiv.appendChild(div);
  });
}

/* =========================
   DELETE TASK
========================= */
async function deleteTask(id) {

  const response = await fetch(`${BASE_URL}/delete/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders()
  });

  if (!response.ok) {
    alert("Delete failed");
    return;
  }

  loadTasks();
}

/* =========================
   LOGOUT
========================= */
function logout() {
  localStorage.removeItem("token");
  window.location.href = "index.html";
}

/* =========================
   AUTO LOAD TASKS
========================= */
if (window.location.pathname.includes("dashboard.html")) {
  loadTasks();
}
