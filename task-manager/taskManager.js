
// Adds a new task to the task list
function addTask(tasks, task){
    return tasks.push(task);
}

//Logs all tasks to the console.
function listTasks(tasks){
    console.log(tasks);
}

module.exports = {addTask,listTasks} ;