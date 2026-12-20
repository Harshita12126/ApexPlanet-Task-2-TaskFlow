
// Select the contact form
const contactForm = document.getElementById("contactForm");

// Select all input fields
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");

// Select error message elements
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const subjectError = document.getElementById("subjectError");
const messageError = document.getElementById("messageError");

// Select the main feedback message
const formMessage = document.getElementById("formMessage");


// Check email format
function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);
}


// Form submission event
contactForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get values and remove extra spaces
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    // Clear previous error messages
    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    formMessage.textContent = "";

    // Track validation status
    let isValid = true;
    let firstInvalidField = null;


    // Validate name
    if (name === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
        firstInvalidField ||= nameInput;
    }

    // Validate email
    if (email === "") {
        emailError.textContent = "Please enter your email.";
        isValid = false;
        firstInvalidField ||= emailInput;
    }
    else if (!isValidEmail(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
        firstInvalidField ||= emailInput;
    }

    // Validate subject
    if (subject === "") {
        subjectError.textContent = "Please enter a subject.";
        isValid = false;
        firstInvalidField ||= subjectInput;
    }

    // Validate message
    if (message === "") {
        messageError.textContent = "Please enter your message.";
        isValid = false;
        firstInvalidField ||= messageInput;
    }


    // Stop submission if validation fails
    if (!isValid) {
        formMessage.textContent = "Please correct the errors above.";
        firstInvalidField.focus();
        return;
    }


    // Display success message
    formMessage.textContent =
        "Your message has been submitted successfully!";

    // Reset all form fields
    contactForm.reset();

});

// ==================================
// DYNAMIC TO-DO LIST
// ==================================

// Select HTML elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const emptyMessage = document.getElementById("emptyMessage");

// Load saved tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("taskflowTasks")) || [];


// Save tasks in browser storage
function saveTasks() {
    localStorage.setItem("taskflowTasks", JSON.stringify(tasks));
}


// Update task statistics
function updateStats() {
    totalTasks.textContent = tasks.length;

    completedTasks.textContent =
        tasks.filter(task => task.completed).length;

    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";
}


// Display tasks on the webpage
function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach(task => {

        // Create a list item
        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        // Create task content
        const content = document.createElement("div");
        content.className = "task-content";

        // Create checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Mark task completed");

        // Create task text
        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        // Mark task completed or incomplete
        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        // Create delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        // Delete task
        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(item => item.id !== task.id);
            saveTasks();
            renderTasks();
        });

        // Add elements to the webpage
        content.appendChild(checkbox);
        content.appendChild(span);

        li.appendChild(content);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

    updateStats();
}


// Add new task
taskForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    const taskText = taskInput.value.trim();

    // Check empty input
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create new task object
    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    // Add task to array
    tasks.push(newTask);

    // Save and display tasks
    saveTasks();
    renderTasks();

    // Clear input field
    taskInput.value = "";
    taskInput.focus();

});


// Display previously saved tasks
renderTasks();

// ==================================
// DARK MODE / LIGHT MODE
// ==================================

// Select theme button
const themeToggle = document.getElementById("themeToggle");

// Load previously selected theme
const savedTheme = localStorage.getItem("taskflowTheme");

// Apply saved theme when website opens
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Light Mode";
} else {
    document.body.classList.remove("dark-mode");
    themeToggle.textContent = "🌙 Dark Mode";
}

// Switch between themes
themeToggle.addEventListener("click", function() {

    // Toggle dark mode class
    document.body.classList.toggle("dark-mode");

    // Check current theme
    const isDarkMode = document.body.classList.contains("dark-mode");

    // Update button text
    if (isDarkMode) {
        themeToggle.textContent = "☀️ Light Mode";

        // Save dark mode preference
        localStorage.setItem("taskflowTheme", "dark");

    } else {
        themeToggle.textContent = "🌙 Dark Mode";

        // Save light mode preference
        localStorage.setItem("taskflowTheme", "light");
    }

});
