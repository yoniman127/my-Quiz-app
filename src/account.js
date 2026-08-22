import './style.css'
// JS starts here//
const signupBtn = document.getElementById("signupBtn")
const loginBtn = document.getElementById("loginBtn")
const inputLog = document.getElementById("inputLog")
const inputSign = document.getElementById("inputSign")
const loginNow = document.getElementById("login")
const signupNow = document.getElementById("signup")
const svg = document.getElementById("svg")
const agreement = document.getElementById("agreement")


let lognums = 0
let signnums = 0
let checkbox = false
let users = JSON.parse(localStorage.getItem("myUsers")) || ["example123", "yonathan1"]

function saveUsers(){
    localStorage.setItem("myUsers", JSON.stringify(users))
}
saveUsers()
inputLog.addEventListener("input", ()=>{
    const myUser = inputLog.value.trim()
    lognums = myUser.length
    if(myUser && signnums == 0 || lognums == 0){
        inputSign.classList.remove("invalid")

        signupBtn.classList.add("hidden")
        loginBtn.classList.remove("hidden")
    }
    if(signnums != 0){
        inputLog.classList.add("invalid")
    }

})
inputSign.addEventListener("input", ()=>{
    const newUser = inputSign.value.trim()
    signnums = newUser.length
    if(newUser && lognums == 0 || signnums == 0){
        inputLog.classList.remove("invalid")
        loginBtn.classList.add("hidden")
        signupBtn.classList.remove("hidden")
    }
    if(lognums != 0){
        inputSign.classList.add("invalid")
    }
})


svg.addEventListener("click", ()=>{
    svg.classList.toggle("check")
    loginBtn.classList.toggle("shine") 
    signupBtn.classList.toggle("shine")
    checkbox = !checkbox
})
loginNow.addEventListener("submit", (event)=>{ 
    event.preventDefault()
    const User = inputLog.value.trim()
    if(!users.includes(User)){
        agreement.textContent = "Username does not exist in our database"
        agreement.classList.remove("hidden")
    }
    if(users.includes(User) && Submitted(User)){
        localStorage.setItem("currentUser", User)
        loginNow.submit()
    }
})
signupNow.addEventListener("submit",(event)=>{
    event.preventDefault()
    const User = inputSign.value.trim()
    if(users.includes(User)){
        agreement.textContent = "The username already exists in our database"
        agreement.classList.remove("hidden")
    }
    if(!users.includes(User) && Submitted(User)){
        users.push(User)
        localStorage.setItem("currentUser", User)
        saveUsers()
        signupNow.submit()
    }
} )
function Submitted(myUser){
    if(myUser.length < 8 || !/\d+/.test(myUser)){
        agreement.textContent = "Username needs atleast 8 characters and 1 digit"
        agreement.classList.remove("hidden")
    }
    else if(checkbox === false){
        agreement.textContent = "User must agree to our terms"
        agreement.classList.remove("hidden")      
    }else{
        return true
    }
}

