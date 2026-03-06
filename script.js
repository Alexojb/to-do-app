// Get references to the DOM elements
const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim(); // Get input value and remove whitespace

    // Validate input
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    const li = document.createElement('li'); // Create a new list item
    li.textContent = taskText;

    // Create a delete button
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.onclick = function () {
        taskList.removeChild(li); // Remove the task when clicked
    };
    
    // Add event to mark task as completed
    li.onclick = function () {
        li.classList.toggle('completed'); // Toggle completed class
    };

    li.appendChild(deleteButton); // Append delete button to list item
    taskList.appendChild(li); // Append list item to task list

    taskInput.value = ''; // Clear input field
}

// Add task on button click
addTaskButton.onclick = addTask;

// Add task on pressing Enter key
taskInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        addTask();
    }
});