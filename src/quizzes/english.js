import "../style.css"
// JS starts here
const quiz1 = {
    question1: {
        headline: 'The defense attorney argued that the evidence was purely ________ and could not prove guilt.',
        choice1: 'circumstantial',
        choice2: 'subversive',
        choice3: 'dogmatic',
        choice4: 'imperative'
    },
    question2: {
        headline: 'Which of the following sentences uses a semicolon correctly?',
        choice1: 'She loved to read historical fiction; because it made the past feel alive.',
        choice2: 'The storm knocked out the power; consequently, we had to light candles.',
        choice3: 'Make sure to pack the essentials; a jacket, water, and map.',
        choice4: 'Although he trained for months; he still felt nervous before the marathon.'
    },
    question3: {
        headline: 'Choose the word that describes someone who is universally praised or highly respected.',
        choice1: 'notorious',
        choice2: 'venerated',
        choice3: 'ostentatious',
        choice4: 'capricious'
    },
    question4: {
        headline: 'Identify the grammatical error in this sentence: Walking down the street, the shiny new skyscraper caught my attention.',
        choice1: 'Dangling modifier',
        choice2: 'Run-on sentence',
        choice3: 'Subject-verb agreement error',
        choice4: 'Pronoun-antecedent disagreement'
    },
    question5: {
        headline: 'What is the tone of a passage where the author uses words like "unprecedented," "monumental," and "historic"?',
        choice1: 'Cynical',
        choice2: 'Objective',
        choice3: 'Laudatory',
        choice4: 'Apathetic'
    },
    question6: {
        headline: 'Which word is the closest antonym to the word "ephemeral"?',
        choice1: 'Fleeting',
        choice2: 'Permanent',
        choice3: 'Superficial',
        choice4: 'Obscure'
    },
    question7: {
        headline: 'Identify the sentence that correctly utilizes active voice.',
        choice1: 'The championship trophy was won by the underdog team.',
        choice2: 'Mistakes were made by the committee during the vote.',
        choice3: 'The chef carefully prepared the signature dish.',
        choice4: 'A loud noise was heard throughout the entire building.'
    },
    choice8: { // Note: matching your pattern of keeping keys sequential
        headline: 'If an author uses "anecdotal evidence" to support a claim, what are they relying on?',
        choice1: 'Statistical data from scientific studies',
        choice2: 'Expert testimony from industry leaders',
        choice3: 'Personal stories or individual observations',
        choice4: 'Historical archives and documentation'
    },
    question9: {
        headline: 'Choose the sentence that corrects the comma splice error.',
        choice1: 'The bell rang, the students ran out.',
        choice2: 'The bell rang; and the students ran out.',
        choice3: 'The bell rang, so the students ran out.',
        choice4: 'The bell rang the students ran out.'
    },
    question10: {
        headline: 'What does the word "superfluous" mean in the context of writing an essay?',
        choice1: 'Essential and highly critical to the main argument',
        choice2: 'Unnecessary or more than what is needed',
        choice3: 'Logically flawed or misleading',
        choice4: 'Deeply emotional and expressive'
    }
};

const myData = {
    title: "English Quiz",
    total: 10,
    correct: 0,
    incorrect: 0,
    skipped: 0,
}
const CorrectAnswers = [undefined, "choice1", "choice2", "choice2", "choice1", "choice3", "choice2", "choice3", "choice3", "choice3", "choice2"];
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