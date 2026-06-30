/********************************************************************
Personal Task List
app.js
********************************************************************/

//----------------------------------------------------
// Data
//----------------------------------------------------

let tasks = [];
let currentTask = null;
let nextID = 1001;

//----------------------------------------------------
// Cached Controls
//----------------------------------------------------

const listPage = document.getElementById("listPage");
const editPage = document.getElementById("editPage");

const taskList = document.getElementById("taskList");

const btnNew = document.getElementById("btnNew");
const btnBack = document.getElementById("btnBack");
const btnSave = document.getElementById("btnSave");
const btnDelete = document.getElementById("btnDelete");

const lblID = document.getElementById("lblID");

const txtTask = document.getElementById("txtTask");
const cmbStatus = document.getElementById("cmbStatus");
const cmbPriority = document.getElementById("cmbPriority");
const txtNotes = document.getElementById("txtNotes");
const chkShowAll = document.getElementById("chkShowAll");

//----------------------------------------------------
// Startup
//----------------------------------------------------

initialize();

function initialize() {

    loadTasks();

    hookEvents();

chkShowAll.checked = false;

    showList();

}

//----------------------------------------------------
// Events
//----------------------------------------------------

function hookEvents() {

    btnNew.onclick = newTask;

    btnBack.onclick = showList;

    btnSave.onclick = saveTask;

    btnDelete.onclick = deleteTask;

chkShowAll.onchange = refreshTaskList;

}

//----------------------------------------------------
// Storage
//----------------------------------------------------

function loadTasks() {

    const json = localStorage.getItem("tasks");

    if (json) {

        tasks = JSON.parse(json);

    }

    determineNextID();

}

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

//----------------------------------------------------
// Next ID
//----------------------------------------------------

function determineNextID() {

    nextID = 1001;

    tasks.forEach(function (task) {

        if (task.id >= nextID)
            nextID = task.id + 1;

    });

}

//----------------------------------------------------
// Pages
//----------------------------------------------------

function showList() {

    editPage.classList.add("hidden");

    listPage.classList.remove("hidden");

    refreshTaskList();

}

function showEditor() {

    listPage.classList.add("hidden");

    editPage.classList.remove("hidden");

}


//----------------------------------------------------
// Refresh Task List
//----------------------------------------------------

//----------------------------------------------------
// Refresh Task List
//----------------------------------------------------

//----------------------------------------------------
// Refresh Task List
//----------------------------------------------------

function refreshTaskList() {

    taskList.innerHTML = "";

    const showAll = chkShowAll.checked;

    tasks.forEach(function (task) {

        const status = (task.status || "").trim().toLowerCase();

        if (!showAll && status === "closed") {
            return;
        }

        createTaskCard(task);

    });

}

//----------------------------------------------------
// Create Task Card
//----------------------------------------------------

function createTaskCard(task) {

    const card = document.createElement("div");

    card.className = "taskCard";

    card.innerHTML =
        "<div class='taskID'>#" + task.id + "</div>" +
        "<div class='taskTitle'>" + escapeHTML(task.task || "(No Task)") + "</div>" +
        "<div class='taskStatus'>" + task.status + "</div>" +
        "<div class='taskPriority'>" + task.priority + "</div>";

    card.onclick = function () {

        editTask(task.id);

    };

    taskList.appendChild(card);

}

//----------------------------------------------------
// New Task
//----------------------------------------------------

function newTask() {

    currentTask = {

        id: nextID++,

        task: "",

        status: "Open",

        priority: "Medium",

        notes: ""

    };

   displayTask();

showEditor();

setTimeout(function () {

    txtTask.focus();

}, 50);

}

//----------------------------------------------------
// Edit Task
//----------------------------------------------------

function editTask(id) {

    const task = tasks.find(function (t) {

        return t.id === id;

    });

    if (!task)
        return;

    // Make a copy so Cancel/Back doesn't modify the list

    currentTask = {

        id: task.id,
        task: task.task,
        status: task.status,
        priority: task.priority,
        notes: task.notes

    };

    displayTask();

    showEditor();

}

//----------------------------------------------------
// Display Task
//----------------------------------------------------

function displayTask() {

    lblID.textContent = "Task #" + currentTask.id;

    txtTask.value = currentTask.task;

    cmbStatus.value = currentTask.status;

    cmbPriority.value = currentTask.priority;

    txtNotes.value = currentTask.notes;

}

//----------------------------------------------------
// Read Screen
//----------------------------------------------------

function readScreen() {

    currentTask.task = txtTask.value.trim();

    currentTask.status = cmbStatus.value;

    currentTask.priority = cmbPriority.value;

    currentTask.notes = txtNotes.value;

}

//----------------------------------------------------
// Save Task
//----------------------------------------------------

function saveTask() {

    readScreen();

    const index = tasks.findIndex(function (t) {

        return t.id === currentTask.id;

    });

    if (index >= 0) {

        tasks[index] = currentTask;

    }
    else {

        tasks.push(currentTask);

    }

    saveTasks();

    currentTask = null;

    showList();

}

//----------------------------------------------------
// Delete Task
//----------------------------------------------------

function deleteTask() {

    if (!currentTask)
        return;

    if (!confirm("Delete this task?"))
        return;

    tasks = tasks.filter(function (t) {

        return t.id !== currentTask.id;

    });

    saveTasks();

    currentTask = null;

    showList();

}

//----------------------------------------------------
// HTML Encode
//----------------------------------------------------

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}