// =========================
// Firebase Setup
// =========================
var firebaseConfig = {
  apiKey: "AIzaSyAqeRwoyqyiDDtz8UyddYvqi2sezDOpHoY",
  authDomain: "todoapplication1-bb5f1.firebaseapp.com",
  databaseURL: "https://todoapplication1-bb5f1-default-rtdb.firebaseio.com", // ✅ IMPORTANT for Realtime DB
  projectId: "todoapplication1-bb5f1",
  storageBucket: "todoapplication1-bb5f1.firebasestorage.app",
  messagingSenderId: "431166015841",
  appId: "1:431166015841:web:cd273aa06c1f19d3ca5d20"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
var database = firebase.database();

// =========================
// DOM Elements
// =========================
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// =========================
// Add Task
// =========================
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return alert("Please enter a task");

  const newTaskRef = database.ref("tasks").push(); // Create unique key
  const task = {
    id: newTaskRef.key,
    text: taskText,
    completed: false,
    createdAt: Date.now()
  };

  newTaskRef.set(task)
    .then(() => {
      taskInput.value = "";
    })
    .catch(err => console.error("Error adding task:", err));
}

// =========================
// Display Tasks in Real Time
// =========================
database.ref("tasks").on("value", snapshot => {
  taskList.innerHTML = ""; // Clear old list
  snapshot.forEach(childSnapshot => {
    const task = childSnapshot.val();
    addTaskToDOM(task);
  });
});

// =========================
// Add Task to DOM
// =========================
function addTaskToDOM(task) {
  const li = document.createElement("li");
  li.setAttribute("data-id", task.id);

  const span = document.createElement("span");
  span.textContent = task.text;
  if (task.completed) li.classList.add("completed");

  // Toggle complete
  span.addEventListener("click", () => toggleComplete(task.id, !task.completed));

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = "🗑️";
  deleteBtn.addEventListener("click", () => deleteTask(task.id));

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

// =========================
// Delete Task
// =========================
function deleteTask(id) {
  database.ref("tasks/" + id).remove();
}

// =========================
// Toggle Complete
// =========================
function toggleComplete(id, completed) {
  database.ref("tasks/" + id).update({ completed });
}
