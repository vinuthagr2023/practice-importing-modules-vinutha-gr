//Import the custom modules (taskManager.js and fileHandler.js)
//and the path built-in module.

const taskManager = require('./taskManager');
const fileHandler = require('./fileHandler');
const path = require('path');

// __dirname is a special Node.js variable that contains the directory of the current file.

const filePath = path.join(__dirname, "tasks.json");

//Load existing tasks from a file named tasks.json.

let tasks = fileHandler.loadTasks(filePath);

// Add new tasks to the list.
taskManager.addTask(tasks,"eat cake");
taskManager.addTask(tasks,"clean up at the end");

// List all tasks.
taskManager.listTasks(tasks);

// Save the updated task list back to the file
fileHandler.saveTasks(filePath,tasks);

