var input=document.getElementById("inone");
var popup=document.querySelector(".popup");
var backgrd=document.querySelector(".backgrd");
var taskscontainer=document.querySelector(".taskscontainer")
var completed=document.querySelector(".completed");
var popadd=document.getElementById("popadd")
var editor=false
var celement=null
var numoftasks=document.querySelector(".num-of-tasks")
var ntasks=0
var mtask=taskscontainer.children.length
var x=mtask-ntasks
numoftasks.textContent=`No.Of.Tasks :${x}`

function popupu(){
    popup.style.display="flex";
    backgrd.style.display="flex";
}
function canceler(){
    popup.style.display="none";
    backgrd.style.display="none";
}
var date=document.getElementById("date");
var time=document.getElementById("time");
function adder(){
    var div=document.createElement("div");
    div.setAttribute("class","tasks")
    div.innerHTML=` <h3 class="todoone">${input.value}</h3>
            <h4 class="todotwo">${date.value}</h4>
            <h4 class="todothree">${time.value}</h4>
            <div>
            <button id="complete" class="threebtns" onclick="complete(event)">Completed</button>
            <button id="edit" class="threebtns" onclick="edit(event)">Edit</button>
            <button id="delete" class="threebtns" onclick="del(event)">Delete</button>
        </div>`;
    taskscontainer.append(div)
    popup.style.display="none";
    backgrd.style.display="none";
    input.value=null
    date.value=null
    time.value=null
    mtask=taskscontainer.children.length
    
    x=mtask-ntasks
    numoftasks.textContent=`No.Of.Tasks :${x}`
    if (editor){
        celement.remove();
         mtask=taskscontainer.children.length
    
    x=mtask-ntasks
    numoftasks.textContent=`No.Of.Tasks :${x}`
        editor=false
        console.log(mtask,ntasks,x)
        
       
    }
}
function complete(event){
    if(event.target.textContent=="Completed"){
        event.target.textContent="Incomplete"
        event.target.parentElement.parentElement.style.color="rgb(255, 136, 0)"
        event.target.parentElement.parentElement.style.background="black"
        ntasks=ntasks+1
        mtask=taskscontainer.children.length
        x=mtask-ntasks
        numoftasks.textContent=`No.Of.Tasks :${x}`
    }
    else{
        event.target.textContent="Completed"
        event.target.parentElement.parentElement.style.color="black"
         event.target.parentElement.parentElement.style.background="white"
         ntasks=ntasks-1
        mtask=taskscontainer.children.length
        x=mtask-ntasks
        numoftasks.innerHTML=`No.Of.Tasks :${x}`
    }
   /* if(completed.textContent=="Completed"){
        completed.textContent="Incomplete"
        event.target.parentElement.parentElement.style.color="rgb(255, 136, 0)"
        event.target.parentElement.parentElement.style.background="black"
    }
    else{
        completed.textContent="Completed"
        event.target.parentElement.parentElement.style.color="black"
         event.target.parentElement.parentElement.style.background="white"
    }*/
    }

function del(event){
    event.target.parentElement.parentElement.remove()
    if(event.target.parentElement.parentElement.style.background=="black"){
        ntasks=ntasks-1
    }
    mtask=taskscontainer.children.length
    x=mtask-ntasks
    numoftasks.textContent=`No.Of.Tasks :${x}`
}
function edit(event){
    
    var changeone=event.target.parentElement.parentElement.querySelector(".todoone");
    var changetwo=event.target.parentElement.parentElement.querySelector(".todotwo");
    var changethree=event.target.parentElement.parentElement.querySelector(".todothree");
    popup.style.display="flex";
    backgrd.style.display="flex";
    input.value=changeone.textContent
    date.value=changetwo.textContent
    time.value=changethree.textContent
    editor=true;
    mtask=taskscontainer.children.length
    celement=event.target.parentElement.parentElement
    if(event.target.parentElement.parentElement.style.background=="black"){
        ntasks=ntasks-1
        mtask=taskscontainer.children.length
        numoftasks.innerHTML=`No.Of.Tasks :${x}`
    }
   
    
}
