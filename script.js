document.getElementById("travelForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    let name =
    document.getElementById("name").value.trim();

    let email =
    document.getElementById("email").value.trim();

    let destination =
    document.getElementById("destination").value.trim();

    let error =
    document.getElementById("error");

    error.textContent = "";

    let emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name === ""){
        error.textContent =
        "Please enter traveler name";
        return;
    }

    if(!emailPattern.test(email)){
        error.textContent =
        "Please enter valid email";
        return;
    }

    if(destination === ""){
        error.textContent =
        "Please enter destination";
        return;
    }

    alert("Trip Booked Successfully!");
});

function addTask(){

    let taskInput =
    document.getElementById("taskInput");

    let task =
    taskInput.value.trim();

    if(task === ""){
        return;
    }

    let li =
    document.createElement("li");

    li.innerHTML = `
        ${task}
        <button onclick="this.parentElement.remove()">
        Remove
        </button>
    `;

    document.getElementById("taskList")
    .appendChild(li);

    taskInput.value = "";
}