//----------------------------------- contactDetails.js ---------------------------------------
let loginName=document.getElementById("loginNameC")
let ContactDetailsD=document.getElementById("ContactDetails")
function moveContactDetails(){
    getCurrentUser()
    if (currentUser) {
        if (loginName.innerText === " "){
            loginName.innerText= loginName.innerText+ "שלום, "+currentUser["username"];
        }
    }
    ContactDetailsD.style.display = "inline"
} 
function moveLoginPageCon() {
    xhr.open("PUT" , "my.url.com/currentUser") // user loged in and need the currentUser updated =PUT
    xhr.send(null)
    loginName.innerText = " "
    ContactDetailsD.style.display = "none"
    let login_contentN = document.getElementById("LOGIN")
    clon = login_contentN.content.cloneNode(true)
    document.body.appendChild(clon)
}

let addButt = document.getElementById("add");
let searchButt = document.getElementById("search");
let editButt = document.getElementById("edit");
let deleteButt = document.getElementById("delete");
let buttons = [addButt, searchButt, editButt,deleteButt];

var name1 = document.getElementById('username1');
var tel1 = document.getElementById('tel1');
var email1 = document.getElementById('email1');
let inputs = [name1, tel1, email1];
var name1 , tel1 , email1;
var gridTable = document.getElementById("grid");
var details = document.getElementById("details");

function hideButt(){
    for(let b=0; b<4; b++){
        buttons[b].className="hide";
    }
}
function hideInputs(){
    for(let i=0; i<3; i++){
        inputs[i].className="hide";
    }
}

function renderHTML1(){
    if(gridTable.className === "hide")
    {
        gridTable.className ="";
        details.className ="";
        var htmlString= "";
        getCurrentUser()
        if(currentUser.contacts.length>0){
            for (let i=0; i<currentUser.contacts.length; i++){
                htmlString += "<tr>"
                htmlString += "<td><p>" + currentUser.contacts[i].nameC + "</p></td>" 
                htmlString += "<td><p>" + currentUser.contacts[i].telC + "</p></td>"
                htmlString += "<td><p>" + currentUser.contacts[i].mailC + "</p></td>"
                htmlString += "</tr>"
                
            }
            details.innerHTML = htmlString;
            hideInputs();
            hideButt();
        }
        else{
            alert("you dont have any contacts");
        }
    }  
    else{
        gridTable.className = "hide";
        details.className = "hide";
    }
}

function addToLocal1(){
    let indexContacts = findIndexTel1(tel1.value)
    if(indexContacts === -1){
        let person = {nameC: name1.value,telC:tel1.value, mailC:email1.value}
        xhr.open("POST", "my.url.com/currentUser")
        xhr.send(person)
        getCurrentUser()
        getListUser()
        gridTable.className = "hide";
        renderHTML1();
    }
    else{   
        alert("This phone number already exists");    
    }
}

function findIndexTel1(telToEdit){
    for (let index = 0; index < currentUser.contacts.length; index++) 
    if (currentUser.contacts[index].telC === telToEdit)
        return index;    
    return -1;
}


function addContact1(){
    if( name1.className==="hide"){
        name1.className = "";
        tel1.className = "";
        email1.className ="";
        addButt.className = "";
    }
    else{
        hideButt();
        hideInputs(); 
    }
}

function editContact1(){
    if (tel1.className === "hide" ){
        tel1.className = "";
        searchButt.className = "";
    }
    else {
        hideButt();
        hideInputs(); 
    }
}
function editFunc1(){
    searchButt.className="hide";
    let indexContacts = findIndexTel1(tel1.value);
        if(indexContacts===-1){
            alert("there is no such a number");
            hideButt();
            hideInputs(); 
            editContact1();
        }
        else{
            tel1.className="";
            name1.className="";
            email1.className="";
            editButt.className="";
        }
}

function change(){
    let person = {nameC: name1.value,telC:tel1.value, mailC:email1.value}
    let url= "my.url.com/currentUser/"+ tel1.value
    xhr.open("PUT" , url)
    xhr.send(person)
    getCurrentUser()
    getListUser()
    gridTable.className = "hide";
    renderHTML1();
}


function deleteContact1(){
    if(tel1.className === "hide"){
        tel1.className = "";
        deleteButt.className = "";
    }
    else{
        hideButt();
        hideInputs();
    }
}

function delFunc1(){
    let url= "my.url.com/currentUser/"+ tel1.value
    xhr.open("DELETE" , url)
    xhr.send()
    if (xhr.responseText === "NOT FOUND 404"){
        alert(`${xhr.responseText} : there is no such a number`);
        hideButt();
        hideInputs();
    }
    else{
        console.log(currentUser.contacts); 
        getCurrentUser()
        getListUser()
        gridTable.className = "hide";
        renderHTML1();
    }
}