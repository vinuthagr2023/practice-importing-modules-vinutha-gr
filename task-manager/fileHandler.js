const fs = require("fs");
const { json } = require("stream/consumers");

//Writes the tasks to a file in JSON format.

function saveTasks(filePath, tasks){
    fs.writeFileSync(filePath,JSON.stringify(tasks));
}


//Reads and parses the tasks from the file.If the file doesn’t exist, return an empty array.

function loadTasks(filePath){
    if(!fs.existsSync(filePath))
        return [];
    else
    return JSON.parse(fs.readFileSync(filePath,"utf8"));
}

module.exports ={ saveTasks,loadTasks };