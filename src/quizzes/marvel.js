import "../style.css"
// JS starts here
const quiz1 = {
    question1: {
        headline: 'What is the name of Thor\'s hammer, which can only be lifted by those deemed worthy?',
        choice1: 'Gungnir',
        choice2: 'Stormbreaker',
        choice3: 'Mjolnir',
        choice4: 'Aegis'
    },
    question2: {
        headline: 'Which Infinity Stone did the Avengers retrieve from Vision\'s forehead in Avengers: Infinity War?',
        choice1: 'The Space Stone',
        choice2: 'The Mind Stone',
        choice3: 'The Reality Stone',
        choice4: 'The Power Stone'
    },
    question3: {
        headline: 'What is the real name of the Black Panther, king of the hidden nation of Wakanda?',
        choice1: 'M\'Baku',
        choice2: 'T\'Challa',
        choice3: 'N\'Jadaka',
        choice4: 'W\'Kabi'
    },
    question4: {
        headline: 'In the Marvel Cinematic Universe, who is revealed to be the true creator of the artificial intelligence Ultron?',
        choice1: 'Tony Stark and Bruce Banner',
        choice2: 'Hank Pym',
        choice3: 'Howard Stark',
        choice4: 'Stephen Strange'
    },
    question5: {
        headline: 'What metal is bonded to Wolverine\'s skeleton, making him virtually indestructible?',
        choice1: 'Vibranium',
        choice2: 'Uru',
        choice3: 'Adamantium',
        choice4: 'Carbonadium'
    },
    question6: {
        headline: 'Which character serves as the primary ruler of the Dark Dimension and a frequent enemy of Doctor Strange?',
        choice1: 'Mephisto',
        choice2: 'Dormammu',
        choice3: 'Malekith',
        choice4: 'Hela'
    },
    question7: {
        headline: 'What is the name of Peter Parker\'s high school in Spider-Man: Homecoming?',
        choice1: 'Midtown School of Science and Technology',
        choice2: 'Brooklyn Academy of the Arts',
        choice3: 'Queens Science Collegiate',
        choice4: 'Xavier\'s School for Gifted Youngsters'
    },
    question8: {
        headline: 'Before becoming a master of the mystic arts, what was Doctor Stephen Strange\'s medical profession?',
        choice1: 'Cardiothoracic Surgeon',
        choice2: 'Orthopedic Surgeon',
        choice3: 'Neurosurgeon',
        choice4: 'Pediatric Surgeon'
    },
    question9: {
        headline: 'Which character sacrifices themselves on Vormir so that Hawkeye can obtain the Soul Stone?',
        choice1: 'Gamora',
        choice2: 'Nebula',
        choice3: 'Natasha Romanoff',
        choice4: 'Wanda Maximoff'
    },
    question10: {
        headline: 'What is the name of the alien race that invades New York City under Loki\'s command in the first Avengers movie?',
        choice1: 'The Skrulls',
        choice2: 'The Chitauri',
        choice3: 'The Kree',
        choice4: 'The Sovereign'
    }
};

const CorrectAnswers = [undefined, "choice3", "choice2", "choice2", "choice1", "choice3", "choice2", "choice1", "choice3", "choice3", "choice2"];


const myData = {
    title: "Marvel Quiz",
    total: 10,
    correct: 0,
    incorrect: 0,
    skipped: 0,
}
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