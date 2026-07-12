
tsParticles.load("points",{
      fullScreen:{
      enable:false
    },
  particles:{
    number:{
        value:90
    },

    color:{
        value: "#ffffff"
    },

    size:{
        value:{
        min:1,
        max:3
        }
    },
    
    move:{
        enable:true,
        speed:0.6
    },

    opacity:{
      value:0.5
    }
    
  }

})

const progressFill =document.getElementById("progressFill")
const taskInput =document.getElementById("taskInput")
const addBtn =document.getElementById("addBtn")
const message =document.getElementById("message")
const taskList =document.getElementById("taskList")
const taskCount =document.getElementById("taskCount")
const completedCount =document.getElementById("completedCount")
const filterBtn =document.querySelectorAll(".filter-btn")
const emptyState=document.getElementById("emptyState")
let currentFilter ="all"
let tasks =[]
const STORAGE_KEY = "todoTasks";

const savedTasks = localStorage.getItem(STORAGE_KEY);

if(savedTasks){
    tasks = JSON.parse(savedTasks);
}

function saveTasks(){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}


function showTasks(){
    let filteredTasks=tasks
    if(currentFilter=="all"){
        filteredTasks=tasks
    }else if(currentFilter=="active"){
         filteredTasks= tasks.filter(function(task){
         return task.completed===false
    })
    }else if(currentFilter=="completed"){
        filteredTasks= tasks.filter(function(task){
        return task.completed===true
    })
    }
        taskList.innerHTML=""
        filteredTasks.forEach(function(item,index){
            const li =document.createElement("li")

            const deletebutton =document.createElement("button")

            const span = document.createElement("span")
            const content = document.createElement("div")
            content.classList.add("task-content")
            span.textContent = item.Text
            span.classList.add("task-text")
            content.appendChild(span)
            li.classList.add("task-item")

            taskList.appendChild(li)

            deletebutton.textContent="🗑"

            

            deletebutton.classList.add("delete-btn")

            const completeSIgn=document.createElement("input")
            completeSIgn.type="checkbox"
            completeSIgn.checked = item.completed
            completeSIgn.classList.add("task-check")
            li.appendChild(completeSIgn)
            li.appendChild(content)
            li.appendChild(deletebutton)

            deletebutton.addEventListener("click",function(){
                tasks.splice(index,1)
                showTasks()
                saveTasks()
             })

             completeSIgn.addEventListener("change",function(){
                item.completed = !item.completed;
                showTasks()
                saveTasks()
             }) 
             
            if(item.completed===true){
                li.classList.add("done")
            }else{
                li.classList.remove("done")
             }

        })

        taskCount.textContent = tasks.length;

        const done =tasks.filter(function(item){
            return item.completed
        })
        completedCount.textContent=done.length


        if(tasks.length === 0){
           progressFill.style.width = "0%";
        }else{
             progressFill.style.width = (done.length / tasks.length) * 100 + "%";
        }

        if(tasks.length===0){
            emptyState.classList.add("show")
        }else{
            emptyState.classList.remove("show")
        }           
    }

showTasks()

 filterBtn.forEach(function(button){

    button.addEventListener("click",function(){
        filterBtn.forEach(function(active){
            active.classList.remove("active")
        })

      currentFilter = button.dataset.filter;
        button.classList.add("active")
        showTasks()

    })

})


addBtn.addEventListener("click",function(e){
    e.preventDefault()

    let taskvalue =taskInput.value.trim()
    if(taskvalue===""){
        message.textContent="Please enter your task"
        taskInput.classList.add("error")
        message.classList.add("error")
    } else{
        tasks.push({
            Text:taskvalue,
            completed:false
        })
        taskInput.classList.remove("error")
        message.textContent="your task added succefully"
        message.classList.remove("error")
        message.classList.add("success")
        taskInput.value=""
        showTasks()
        saveTasks()
    }
})







