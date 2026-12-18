
/*
const tasks = [];

const taskSubmitForm = document.getElementById("task-submit-form");

taskSubmitForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const taskInputElmt = document.getElementById("task-input");
    const taskText = taskInputElmt.value.trim();

    if (taskText === "") {
        return alert("Please enter a task");
    }

    const newTask = {
        id: Date.now(),
        name: taskText,
        completed: false
    };

    try {
        const response = await fetch('/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newTask)
        });

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        const result = await response.json();

        console.log('Created:', result);

        window.location.reload();

    } catch (error) {
        console.error('Error sending task to server:', error);
    }
});
*/

//const { name } = require("ejs");

const taskSubmitForm = document.getElementById("task-submit-form");//the form that has the input
const taskInput = document.getElementById("task-input"); // The <input> element
const submitBtn = taskSubmitForm.querySelector('button[type="submit"]'); //The button that submits the inputs

//store the id of the currently being edited task
let editingTaskId = null; //null means a new task is being created not a task being updated

// Task creation and Updating
taskSubmitForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const taskText = taskInput.value.trim(); //get the text entered in the input by user

    //validate type of input entered
    if (taskText === "") {
        return alert("Please enter a task");
    }

    const isEditing = editingTaskId !== null; //If there is an id

    try {
        let response;

        if (isEditing) {
            response = await fetch(`/tasks/${editingTaskId}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: taskText
                })
            });

        } else {

            const newTask = {
                id: Date.now(),
                name: taskText,
                completed: false
            };

            response = await fetch('/tasks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newTask),
            });
        }

        if (!response.ok) {
            new error(`Request failed: ${response.status}`);
        }

        const result = await response.json();

        console.log(isEditing ? 'Updated:' : 'Created:', result);

        editingTaskId = null;
        taskSubmitForm.reset();
        submitBtn.textContent = 'Add Task';

        window.location.reload();

    } catch (error) {
        console.error('Error processing task:', error);
    }

});



/**Toggle the color of the check icon button when clicked */
const checkIcon = document.querySelectorAll('.icon-btn.check');

checkIcon.forEach(function (button) {
    button.addEventListener('click', function () {
        button.classList.toggle('completed');
    });
});

//Handle task editing 
const editButtons = document.querySelectorAll('.icon-btn.edit');

editButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        //task element associated with clicked button
        const taskItem = button.closest('.task-item'); // Select the whole task item with all the buttons

        //get task information
        const taskText = taskItem.querySelector('.task-text');

        //retrieve task id
        editingTaskId = taskItem.dataset.taskId;

        //put existing task name into the input
        taskInput.value = taskText.textContent.trim();

        console.log(`This is the currently selected task text: ${taskText.textContent}`);

        //check if the selected task text changed and proceed to change the selected task's text to the new text

        taskText.textContent = taskInput.value;

        //change submitbutton text
        submitBtn.textContent = 'Save changes';

        taskInput.focus();
        //taskSubmitForm.reset();
    })
})

//Handle task deletion
const deleteButtons = document.querySelectorAll('.icon-btn.delete');

deleteButtons.forEach(function(button) {
    button.addEventListener('click', async function () {
        const taskItem = button.closest('.task-item'); // the task item container for the selected task
        const taskId = taskItem.dataset.taskId;
       
        //Send the request to the server
        try {
            const response = await fetch(`tasks/${taskId}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                throw new error (`Delete request failed: ${request.status}`)
            }

            taskItem.remove();

        } catch (error) {
            console.error('Error deleting task:', error);
            alert('Could not delete the task. Please try again.');
        }
        
    })
})

