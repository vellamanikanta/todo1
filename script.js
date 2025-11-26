
let unorderList=document.getElementById("todo-unorder-list");
let addtodoButton = document.getElementById("addTodoButton");

addtodoButton.onclick=function(){
    addTodo()
}

let todoList=[
    {text:"Learn HTML",
        uniqueNo:1
    },
    {text:"Learn CSS",
        uniqueNo:2},
    {text:"Learn Javascript",
        uniqueNo:3},
    {text:"learn Java",
        uniqueNo:4}
]


function onTodoStatusChanged(checkboxId, labelId){
    let checkboxEl = document.getElementById(checkboxId);
    let labelEl = document.getElementById(labelId);
    labelEl.classList.toggle("checked");
    
}
function onDeleteIcon(todoId){
    let todoEl = document.getElementById(todoId);
    unorderList.removeChild(todoEl);
}

function createAndAppendTodo(todo){
    let checkboxId = "checkbox"+todo.uniqueNo;
    let labelId = "label"+todo.uniqueNo;
    let todoId = "todo"+todo.uniqueNo;
    

    let listItem = document.createElement("li");
    listItem.classList.add("list-type", "d-flex", "flex-row");
    listItem.id = todoId;
    unorderList.appendChild(listItem);

    let input = document.createElement("input");
    input.type="checkbox";
    input.classList.add("check-box");
    input.id=checkboxId;
    input.onclick=function(){
        onTodoStatusChanged(checkboxId, labelId)
    }
    
    listItem.appendChild(input);

    let labelContainer = document.createElement("div");
    labelContainer.classList.add("label-container", "d-flex", "flex-row");
    listItem.appendChild(labelContainer);

    let labelElement = document.createElement("label");
    labelElement.setAttribute("for", checkboxId);
    labelElement.classList.add("label-element");
    labelElement.textContent=todo.text;
    labelElement.id = labelId;
    labelContainer.appendChild(labelElement);

    let deletecontainer=document.createElement("div");
    deletecontainer.classList.add("delete-container");
    labelContainer.appendChild(deletecontainer)


    let deleteIcon = document.createElement("i");
    deleteIcon.classList.add("far", "fa-trash-alt", "delete-icon");
    deleteIcon.onclick=function(){
        onDeleteIcon(todoId)
    }
    
    deletecontainer.appendChild(deleteIcon);

    


   

}

function addTodo(){
    let inputElement = document.getElementById("inputText");
    let inputValue = inputElement.value;

    if(inputValue===""){
        alert("Enter valid text");
        return
    }

    let todoCount = todoList.length+1;
    let newTodo ={
        text:inputValue,
        uniqueNo:todoCount
    }

    createAndAppendTodo(newTodo);
    inputElement.value="";

}
for(let todoItem of todoList){
    createAndAppendTodo(todoItem);
}



