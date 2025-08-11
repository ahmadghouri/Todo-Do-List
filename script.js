let inputBox = document.getElementById("input-box");
let listContainer = document.getElementById("list-container");


function addTask(){
    if(inputBox.value == ''){
        alert('dlnva')
    }
    else{
        let li = document.createElement('li');
        li.innerHTML = inputBox.value;
        listContainer.appendChild (li)
        let span = document.createElement('span');
        span.innerHTML = "\u00d7"
        li.appendChild(span)
    }
    inputBox.value = "";
    ps()
}

listContainer.addEventListener("click" , function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked")
        ps()
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove()
        ps()
    }
})

function ps(){
    localStorage.setItem("date", listContainer.innerHTML)
}
function show(){
    listContainer.innerHTML = localStorage.getItem("date")
}

show()