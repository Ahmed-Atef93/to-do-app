let tasks = JSON.parse(localStorage.getItem("tasks")) || []

function addTask(){
    let input = document.getElementById('taskinput')

    if(input.value.trim() !==""){
        tasks.push({text: input.value , done:false})
        input.value=""
        showTasks()
    }

}

function showTasks(){
    let list = document.getElementById('tasklist')
    list.innerHTML=""
    tasks.forEach((task,index) => {

        list.innerHTML += `
        <li>

        <span class = "${task.done ? "done" : ""}"onclick="toggle(${index})">${task.text}</span>
        <button class="delete" onclick="removetask (${index})">X</button>
        
        </li>
         `
        })
        localStorage.setItem("tasks", JSON.stringify(tasks))
    }

    function toggle(index){
        tasks[index].done = !tasks[index].done 
        showTasks()
    }

    function removetask(index){
        tasks.splice(index, 1)
        showTasks()
    }

    showTasks()
