let todolist=JSON.parse(localStorage.getItem("todolist"))||[];

function AddListItem(){
    let todoinput=document.getElementById("lbltxt").value;
    let tododate=document.getElementById("lbldate").value;

    todolist.push({"item":todoinput,"date":tododate});
    localStorage.setItem("todolist",JSON.stringify(todolist));
     document.getElementById("lbltxt").value="";
    document.getElementById("lbldate").value="";
    display();
    
}

function display(){
    let lbllist=document.getElementById("lbllist");
    let newitem=""
    todolist.map((list,idx)=>{
       newitem+=`
        <div class="li-item">
          <div>
          <span class="to-do">${list.item}</span>
          </div>
        <div>
        <span class="to-do">${list.date}</span>
        </div>
        <div>
        <button class="edit-btn" onclick="handleEdit(${idx})">Edit</button>
        <button class="delete-btn" onclick="handleDelete(${idx})">delete</button>
        </div>
        
        
        </div>
        `
    })
    lbllist.innerHTML=newitem
}
function handleDelete(index){
    todolist.splice(index,1);
    localStorage.setItem("todolist",JSON.stringify(todolist));
     display();
}

function handleEdit(index){
    const newtask=prompt("Update your task",todolist[index].item)
    todolist[index].item=newtask;
    localStorage.setItem("todolist",JSON.stringify(todolist));
    display();
}
display();