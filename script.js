function addTask(){

let input=document.getElementById("taskInput");
let task=input.value;

if(task===""){
alert("Enter task");
return;
}

let li=document.createElement("li");

let span=document.createElement("span");
span.textContent=task;

let buttons=document.createElement("div");
buttons.className="task-buttons";

let completeBtn=document.createElement("button");
completeBtn.textContent="Complete";

completeBtn.onclick=function(){
span.classList.toggle("completed");
};

let updateBtn=document.createElement("button");
updateBtn.textContent="Update";

updateBtn.onclick=function(){
let newTask=prompt("Update task:",span.textContent);
if(newTask!==null && newTask!==""){
span.textContent=newTask;
}
};

let deleteBtn=document.createElement("button");
deleteBtn.textContent="Delete";

deleteBtn.onclick=function(){
li.remove();
};

buttons.appendChild(completeBtn);
buttons.appendChild(updateBtn);
buttons.appendChild(deleteBtn);

li.appendChild(span);
li.appendChild(buttons);

document.getElementById("taskList").appendChild(li);

input.value="";
}



document.getElementById("contactForm").addEventListener("submit",function(e){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;

if(name===""||email===""){
alert("Please fill all fields");
e.preventDefault();
}

let pattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(pattern)){
alert("Enter valid email");
e.preventDefault();
}

});