// Receive the main element (in our case is div) to insert all the content in it. 
let login_content = document.getElementById("LOGIN")
let clon = login_content.content.cloneNode(true)
document.body.appendChild(clon)
let register_content = document.getElementById("REGISTER").content  //sign
let contactDetails_content = document.getElementById("ContactDetails").content
       
function moveLoginPage() {
   document.getElementById('mainSign').remove()
   let login_contentN = document.getElementById("LOGIN")
   clon = login_contentN.content.cloneNode(true)
   document.body.appendChild(clon)
    
}
function moveSignPage(){
    document.getElementById("footer").remove()
    document.getElementById('mainLogin').remove();
    document.body.appendChild(register_content)
}

let listUsers=[]
let currentUser=[]
let xhr= new FXMLHttpRequest()

function getListUser(){ // get the listUsers =GET 
    xhr.open("GET","my.url.com/listUsers")
    xhr.send()
    listUsers=xhr.responseText
}

function getCurrentUser(){ // get the currentUser =GET 
    xhr.open("GET","my.url.com/currentUser")
    xhr.send()
    currentUser=xhr.responseText
}

// ---------------------------- Log.js --------------------------
let flag = false   //flag to check if there is a user that loged in

function checkExist() {
    getListUser()
    const password = document.getElementById("password")
    const username = document.getElementById("username")
   
    if (listUsers !== [])
    {
        for (let index = 0; index < listUsers.length; index++) {
            if (listUsers[index]["username"] === username.value) {
                if(listUsers[index]["password"] === password.value) {
                    const currentUserEnterd = listUsers[index]
                    xhr.open("PUT" , "my.url.com/currentUser") // user loged in and need the currentUser updated =PUT
                    xhr.send(currentUserEnterd)
                    getCurrentUser()
                    flag = true
                    break
                }
            }
        }
    }
}

function bLog() {
    const password = document.getElementById("password")
    const username = document.getElementById("username")
    let logError = document.getElementById("error")

    checkExist()
    if (!flag) {  // if there is not a user
        if (username.value !== "" && password.value !== "") {
            username.value = ""
            password.value = ""
            logError.style.display = "inline"
        }
        else {
            logError.style.display = "none"     
        }
    }
    else {
        document.getElementById("footer").remove()
        document.getElementById('mainLogin').remove()
        moveContactDetails()
    }
}


// -------------------------------- Sign.js -------------------------------

function checkUser() {
    const usernameS = document.getElementById("usernameS")
    const numId = document.getElementById("numId")
    const tel = document.getElementById("tel")
    const email = document.getElementById("email")
    const passwordS = document.getElementById("passwordS")
    const passwordAgain = document.getElementById("passwordAgain")
    let logErrorS = document.getElementById("errorS")

    if(usernameS.value === '' || numId.value === '' || tel.value === '' || email.value === '' || 
    passwordS.value === "" || passwordAgain.value === '') {
        logErrorS.innerHTML = "נא למלא את כל הפרטים"
        logErrorS.style.display = "inline"
        usernameS.value = usernameS.value
        numId.value = numId.value
        tel.value = tel.value
        email.value = email.value
        passwordS.value = passwordS.value
        passwordAgain.value = passwordAgain.value
        return false
    }

    if (passwordS.value !== passwordAgain.value) {
        logErrorS.innerHTML = "הסיסמאות לא תואמות"
        logErrorS.style.display = "inline"
        passwordS.value = ""
        passwordAgain.value = ""
        return false
    }
    return true
}

function addUser() {
    const usernameS = document.getElementById("usernameS")
    const numId = document.getElementById("numId")
    const tel = document.getElementById("tel")
    const email = document.getElementById("email")
    const passwordS = document.getElementById("passwordS")

    if(checkUser()) {
        const currentUser = {
            username: usernameS.value,
            password: passwordS.value,
            numId: numId.value,
            tel: tel.value,
            email: email.value,
            contacts: []
        }
        getListUser()
        listUsers.push(currentUser)
        xhr.open("POST","my.url.com/listUsers") //adding a new record =POST
        xhr.send(currentUser)
        document.getElementById('mainSign').remove()
        moveContactDetails()
    }
}
function bSign() {
    addUser()
}


