const inputBox =document.getElementById("input-box");
const listContainer =document.getElementById("list-container");

function addTask(){
    if(inputBox.value ===''){
        alert("You must write something!");
    }
    else{
        let li = document.createElement("li"); //html elt with tag name storing elt in li variablr
        li.innerHTML = inputBox.value;//setting inner html of li to input box value; adding input into li
        listContainer.appendChild(li); //appending li to list container; displayed
        let span = document.createElement("span"); //creating span elt
        span.innerHTML ="\u00d7"; //adding multiplication sign to span inner html
        li.appendChild(span); //appending span to li
    }
    inputBox.value =""; //clearing input box after adding task
    saveData(); //calling save data function
}

listContainer.addEventListener("click", function(e){
    if(e.target.tagName ==="LI"){ //if clicked target is li elt
        e.target.classList.toggle("checked"); //toggle checked class
        saveData(); //calling save data function
    }
    else if(e.target.tagName ==="SPAN"){ //if clicked target is span elt
        e.target.parentElement.remove(); //remove parent of span elt
        saveData()
    }
}, false);

function saveData(){
    localStorage.setItem("data", listContainer.innerHTML); //stored in browser in data; storing list container inner html in local storage with key data
}
function showTask(){
    listContainer.innerHTML = localStorage.getItem("data"); //displaying the data when it is opened in browser from data; getting data from local storage and setting it to list container inner html
}
showTask(); //calling show task function
