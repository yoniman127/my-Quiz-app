import "../style.css"
const myData = JSON.parse(sessionStorage.getItem("quizData"))
//Js starts here

const share = document.getElementById("clipboard")
const homePage = document.getElementById("homePage")
const currentUser = localStorage.getItem("currentUser")

const myName = document.getElementById("myName")
const stars = [...document.querySelectorAll(".stars")]
document.getElementById("quizName").textContent = myData.title
const total = document.getElementById("Total").textContent = myData.total
const correct = document.getElementById("Correct").textContent = myData.correct


document.getElementById("Incorrect").textContent = myData.incorrect
document.getElementById("Skipped").textContent = myData.skipped

document.addEventListener("DOMContentLoaded", () => {
  const spiner = document.querySelector("aside");
  const main = document.querySelector("main");
  if(!spiner || !main){ return }
  setTimeout(() => {
    requestAnimationFrame(() => {
      spiner.classList.add("hidden");
      main.classList.remove("hidden");
    });
  }, 2000);
});


const translated = Math.floor((correct/total)*100)
console.log(translated)
function update(){
    if(currentUser){
        myName.textContent = currentUser
    }
    else{
        window.location.href = "index.html"
    }
}update()


function myStars(){
    if(translated < 90 && translated >= 70){
        stars.slice(-1).forEach(star => star.classList.replace("fill-orange-500", "fill-gray-200"))
    }
    if(translated < 70 && translated >= 50){
        stars.slice(-2).forEach(star => star.classList.replace("fill-orange-500", "fill-gray-200"))
    }
    if(translated < 50 && translated >= 30){
        stars.slice(-3).forEach(star => star.classList.replace("fill-orange-500", "fill-gray-200"))
    }
    if(translated < 30){
    stars.slice(-4).forEach(star => star.classList.replace("fill-orange-500", "fill-gray-200"))
    }
}
myStars()


share.addEventListener("click", async ()=>{
    try {
        await navigator.clipboard.writeText(` Congratulations for successfully finishing your ${myData.title}. "${currentUser}" achieved a score of ${correct}/${total}. Its your turn to play on our Quiz App today!`)
        alert("Copied to Clipboard")
    } catch (error) {
        alert("failed:", err)
    }

})

homePage.addEventListener("click", () =>{
    window.location.href = "home.html"
})