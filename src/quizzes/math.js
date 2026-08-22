import "../style.css"
// JS starts here
const quiz1 = {
    question1: {
        headline: 'Solve for x in the equation: 5x - 7 = 3x + 9?',
        choice1: 'x = 1',
        choice2: 'x = 2',
        choice3: 'x = 8',
        choice4: 'x = 16'
    },
    question2: {
        headline: "Find the values of x by factoring the equation: x² - 7x + 12 = 0?",
        choice1: 'x = -3 and x = -4',
        choice2: 'x = 3 and x = 4',
        choice3: 'x = 2 and x = 6',
        choice4: 'x = -2 and x = -6'
    },
    question3: {
        headline: `Solve the system of equations to find the value of 2x + y = 11 and x - y = 1`,
        choice1: 'x = 3',
        choice2: 'x = 4',
        choice3: 'x = 5',
        choice4: 'x = 6'
    },
    question4: {
        headline: 'Solve for x in the exponential equation: 5ˣ ⁺ ² = 125',
        choice1: 'x = 1',
        choice2: 'x = 2',
        choice3: 'x = 3',
        choice4: 'x = 5'
    },
    question5: {
        headline: 'Solve for x in the inequality: 4x + 3 is greater than 15',
        choice1: 'x is greater than 3.',
        choice2: "x is less than 3.",
        choice3: "x is greater than 4.",
        choice4: "x is less than 4."
    },
    question6: {
        headline: 'Which of the following is the simplified version of √288',
        choice1: '6√3',
        choice2: "8√2",
        choice3: "12√2",
        choice4: "8√3"
    },
    question7: {
        headline: 'Which expression is equivalent to 4ˣ ⁺ ¹ * 3²ˣ',
        choice1: '4(12)ˣ',
        choice2: "4(24)ˣ",
        choice3: "4(36)ˣ",
        choice4: "8(12)ˣ"
    }

}
const myData = {
    title: "Algebra Quiz",
    total: 7,
    correct: 0,
    incorrect: 0,
    skipped: 0,
}
const CorrectAnswers = [undefined, "choice3", "choice2", "choice2", "choice1", "choice1", "choice3", "choice3"]
const myName = document.getElementById("myName")
const choiceAnswers = document.querySelectorAll("input[type=radio]")
const currentUser = localStorage.getItem("currentUser")
const quizAccess = sessionStorage.getItem("quizAccess")
const checkBtn = document.getElementById("checkBtn")
const nextBtn = document.getElementById("nextBtn")
const myProgress = document.getElementById("myProgress")
const currentProgress = document.getElementById("currentProgress")
const homePage = document.getElementById("goBack")
const Skip = document.getElementById("Skip")
const myForm = document.getElementById("myquiz")
const message = document.getElementById("message")
const search = document.querySelectorAll('[data-attr]')

let ques = 0
myQuestions()
function update() {
    if (!currentUser) {
        window.location.href = "index.html";
    } 
    else if (!quizAccess) {
        window.location.href = "home.html";
    } 
    else {
        myName.textContent = currentUser;
        sessionStorage.removeItem("quizAccess");
    }
}

update()
homePage.addEventListener("click", ()=>{
    window.location.href = "home.html"
})
Skip.addEventListener("click", ()=>{
    myData.skipped++
    console.log(myData)
    myQuestions()
    pleaseWork()
})

function questionSubmitted(){    
    const selectedAnswer = document.querySelector('input[name="question1"]:checked')
    const corrected = document.querySelector(`input[value='${CorrectAnswers[ques]}']`)
    if(!selectedAnswer){
        message.textContent = "Don't forget to choose an option"
        message.classList.remove("hidden")
        return
    }
    if(selectedAnswer.value !== CorrectAnswers[ques]){
        myData.incorrect++
        console.log(myData)
        message.textContent = "Not quite. Better luck next time."
        message.classList.remove("hidden")
        selectedAnswer.parentElement.classList.replace("bg-orange-400","bg-red-500")
        selectedAnswer.parentElement.querySelector("div").innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg>`
        selectedAnswer.checked = false
        choiceAnswers.forEach(radio => radio.disabled  = true)
        corrected.parentElement.classList.replace("bg-orange-400",`bg-green-500`)
        corrected.parentElement.querySelector("div").innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>`
        checkBtn.classList.add("hidden")
        nextBtn.classList.remove("hidden")
    }
    if(selectedAnswer.value === CorrectAnswers[ques]){
        myData.correct++
        console.log(myData)
        message.textContent = " Boom, That is absolutely correct!"
        message.classList.remove("hidden")
        selectedAnswer.parentElement.classList.replace("bg-orange-400",`bg-green-500`)
        selectedAnswer.parentElement.querySelector("div").innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>`
        selectedAnswer.checked = false
        choiceAnswers.forEach(radio => radio.disabled  = true )
        checkBtn.classList.add("hidden")
        nextBtn.classList.remove("hidden")
    }
    
}

myForm.addEventListener("submit", (event)=>{
    event.preventDefault()
    questionSubmitted()
})

nextBtn.addEventListener("click",()=>{
    myQuestions()
    pleaseWork()
    })
function myQuestions(){
    ques++
    if(ques === Object.keys(quiz1).length){
        nextBtn.textContent = "Submit Quiz ->"
    }
    if(ques > Object.keys(quiz1).length){
        sessionStorage.setItem("quizData", JSON.stringify(myData))
        window.location.href = "summary.html"
        return
    }
    myProgress.value = ques
    currentProgress.textContent = ques
    const currentQuestion = quiz1[`question${ques}`]
    search.forEach(item =>{
        const key = item.getAttribute('data-attr')
        if(currentQuestion[key]){
            item.textContent = currentQuestion[key]   
        }
    })

}
function pleaseWork(){
    message.textContent = ""
    choiceAnswers.forEach(radio => {
        radio.disabled = false
        radio.parentElement.classList.remove("bg-green-500", "bg-red-500")
        radio.parentElement.classList.add("bg-orange-400")
        radio.parentElement.querySelector("div").innerHTML = ``
    })   
    nextBtn.classList.add("hidden")
    checkBtn.classList.remove("hidden")
}