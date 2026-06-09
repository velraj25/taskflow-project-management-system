const API = "/tasks";

async function loadTasks() {

    const response = await fetch(API);

    const tasks = await response.json();
    const searchText =
document.getElementById("search")?.value.toLowerCase() || "";
    document.getElementById("todoCount").innerText =
    tasks.filter(task => task.status === "TODO").length;

    document.getElementById("progressCount").innerText =
    tasks.filter(task => task.status === "IN_PROGRESS").length;

    document.getElementById("doneCount").innerText =
    tasks.filter(task => task.status === "DONE").length;
    document.getElementById("todo").innerHTML = "";
    document.getElementById("progress").innerHTML = "";
    document.getElementById("done").innerHTML = "";

    tasks
.filter(task =>
    task.title.toLowerCase().includes(searchText)
)
.forEach(task => {

        const card = document.createElement("div");

        card.className = "task-card";

        card.innerHTML = `
            <h5>${task.title}</h5>
            <p>${task.description}</p>
            <p>
<b>Priority:</b>
<span class="${
    task.priority === "HIGH"
        ? "badge bg-danger"
        : task.priority === "MEDIUM"
        ? "badge bg-warning text-dark"
        : "badge bg-success"
}">
${task.priority}
</span>
</p>
            <p><b>Due:</b> ${task.dueDate}</p>

            <button onclick="moveTask(${task.id},'TODO')" class="btn btn-warning btn-sm">
                Todo
            </button>

            <button onclick="moveTask(${task.id},'IN_PROGRESS')" class="btn btn-info btn-sm">
                Progress
            </button>

            <button onclick="moveTask(${task.id},'DONE')" class="btn btn-success btn-sm">
                Done
            </button>
            <button onclick="editTask(${task.id})"
            class="btn btn-secondary btn-sm">
            Edit
            </button>
            <button onclick="deleteTask(${task.id})" class="btn btn-danger btn-sm">
                Delete
            </button>
        `;

        if(task.status === "TODO")
            document.getElementById("todo").appendChild(card);

        else if(task.status === "IN_PROGRESS")
            document.getElementById("progress").appendChild(card);

        else
            document.getElementById("done").appendChild(card);

    });
}

async function addTask(){

    const title = document.getElementById("title").value;

    const description =
        document.getElementById("description").value;

    const priority =
        document.getElementById("priority").value;

    const dueDate =
        document.getElementById("dueDate").value;
    if(title.trim() === ""){
    alert("Task title is required");
    return;
}
    await fetch(API,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            title,
            description,
            priority,
            dueDate,
            status:"TODO"
        })
    });
document.getElementById("title").value = "";
document.getElementById("description").value = "";
document.getElementById("priority").value = "LOW";
document.getElementById("dueDate").value = "";

    loadTasks();
}

async function moveTask(id,status){

    await fetch(`${API}/${id}`,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({status})
    });

    if(status === "DONE"){

        confetti({
            particleCount:100,
            spread:70,
            origin:{ y:0.6 }
        });

        showCelebration();
    }

    loadTasks();
}

async function deleteTask(id){

    const confirmDelete =
    confirm("Are you sure you want to delete this task?");

    if(!confirmDelete){
        return;
    }

    await fetch(`${API}/${id}`,{
        method:"DELETE"
    });

    loadTasks();
}

loadTasks();
async function editTask(id){

    const title =
    prompt("Enter new title");

    if(!title) return;

    const description =
    prompt("Enter new description");

    const priority =
    prompt("Priority (LOW/MEDIUM/HIGH)");

    const dueDate =
    prompt("Due Date (YYYY-MM-DD)");
    const dateObj = new Date(dueDate);

if(isNaN(dateObj.getTime())){
    alert("Please enter a valid date");
    return;
}
    const validPriorities = ["LOW","MEDIUM","HIGH"];

if(!validPriorities.includes(priority.toUpperCase())){
    alert("Priority must be LOW, MEDIUM, or HIGH");
    return;
}
    await fetch(`/tasks/edit/${id}`,{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
    title,
    description,
    priority: priority.toUpperCase(),
    dueDate
})

    });

    loadTasks();

}
function showCelebration(){

    const toast =
    document.getElementById("toastMessage");

    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    },3000);
}