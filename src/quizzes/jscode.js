import "../style.css"
// JS starts here
const quiz1 = {
    question1: {
        headline: 'What is the primary reason we use the "const" keyword in Javascript?',
        choice1: 'It allows the variable to be accessible to all files.',
        choice2: 'It converts the data type into a constant string.',
        choice3: 'prevents the variable from being reassigning a new value.',
        choice4: 'It allows access to unique elements in the DOM.'
    },
    question2: {
        headline: "What is the output of console.log(5 + '5')?",
        choice1: '55 (Number)',
        choice2: 'Error',
        choice3: '10',
        choice4: '"55" (String)'
    },
    question3: {
        headline: "What is the use of '!==' in JS",
        choice1: 'It checks if two values are mathematically equal.',
        choice2: 'It assigns a negative value to the variable.',
        choice3: 'It checks if two values does not have the same data type.',
        choice4: 'It checks if two values are not equal in value or datatype.'
    },
    question4: {
        headline: 'How do you locate the first item in the array name "colors"',
        choice1: 'colors[0]',
        choice2: 'colors[1]',
        choice3: 'colors.first',
        choice4: 'colors.Array(1)'
    },
    question5: {
        headline: 'What is a function in Javascript.',
        choice1: 'A stylesheet that changes how the web page looks.',
        choice2: "A database that stores the user's variables securely.",
        choice3: "Executes different blocks of code if certain conditions are true.",
        choice4: "A reusable block of code designed to perform tasks."
        
    }
}
const myData = {
    title: "Javascript Quiz",
    total: 5,
    correct: 0,
    incorrect: 0,
    skipped: 0,
}
const CorrectAnswers = [undefined, "choice3", "choice4", "choice4", "choice1", "choice4"]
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