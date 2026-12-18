
var express = require('express');
var router = express.Router();

var tasks = require('../data/tasks-store');

/* GET Tasks page. */
router.get('/', function (req, res, next) {
    res.render('tasks', {
        title: 'Task Manager',
        tasks: tasks
    });
});

//router to add new task to the tasks array in the server
router.post('/', function (req, res, next) {
    const newTask = req.body;

    tasks.push(newTask);

    console.log('New task received:', newTask);
    console.log('All saved tasks:', tasks);

    res.status(201).json({
        message: 'Task created successfully',
        task: newTask
    });
});

// router to update an existing task
router.patch('/:id', function (req, res, next) {
    //access the id of the task through req.params.id and convert it to a number since they are stored as numbers in the array
    const taskId = parseInt(req.params.id);

    //find task whose id matches the selected task id
    const task = tasks.find(function (task) {
        return task.id === taskId;
    });

    if (!task) { //if task is not found
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    const updatedTask = req.body.name; //get the name of the new task passed

    //validate the type of input
    if (typeof updatedTask !== 'string' || updatedTask.trim() === "") {
        return res.status(400).json({
            message: 'Task name cannot be empty'
        })
    }

    task.name = updatedTask.trim();

    console.log('Updated task: ', task);

    res.status(200).json({
        message: 'Task updated successfully',
        task: task
    })
})

//router to DELETE a selected task
router.delete('/:id', function (req, res) {
    //get id of selected task
    const selectedTaskId = parseInt(req.params.id, 10);

    const taskIndex = tasks.findIndex(task => task.id === selectedTaskId)

    if (taskIndex === -1) { //if task index is not found
        return res.status(404).json({
            error: 'Selected Task not found'
        });
    } else {
        tasks.splice(taskIndex, 1);
    }

    res.status(200).json({
        message: 'Task deleted successfully',
    });
})

module.exports = router;
