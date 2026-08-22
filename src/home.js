import './style.css'
// JS starts here//
const myName = document.getElementById("myName")
const currentUser = localStorage.getItem("currentUser")

if(currentUser){
    myName.textContent = currentUser
}
else{
    window.location.href = "index.html"
}

const quizLinks = document.querySelectorAll(".start-quiz");

quizLinks.forEach((link) => {
  link.addEventListener("click", () => {
    sessionStorage.setItem("quizAccess", "true");
  });
});