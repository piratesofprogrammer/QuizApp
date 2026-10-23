const startBtn = document.querySelector('.start-btn');
const popupInfo = document.querySelector('.popup-info');
const exitBtn = document.querySelector('.exit-btn');
const main = document.querySelector('.main');
const continueBtn = document.querySelector('.continue-btn');
const quizSection = document.querySelector('.quiz-section');
const quizBox = document.querySelector('.quiz-box');
const resultBox = document.querySelector('.result-box');
const restartBtn = document.querySelector('.restart-btn');
const quitBtn = document.querySelector('.quit-btn');
const questionType = document.querySelector('#questionType');
let questions = [];


Object.keys(quizQuestions).forEach((e)=>{
    questionType.innerHTML += `<option value="${e}">${e}</option>`
})

startBtn.onclick = () => {
    popupInfo.classList.add('active');
    main.classList.add('active');
}

exitBtn.onclick = () => {
    popupInfo.classList.remove('active');
    main.classList.remove('active');
}

continueBtn.onclick = () => {
    quizSection.classList.add('active');
    quizBox.classList.add('active');
    popupInfo.classList.remove('active');
    main.classList.remove('active');
    questions = quizQuestions[questionType.value].sort((a, b)=>{
                        return Math.random() - 0.5;
                });

    document.querySelector(".quiz-section-title").textContent = questionType.value + " Quiz";
    showQuestions(0);
    questionCounter(1); 
    headerScore();
}

restartBtn.onclick = () => {
    
    resultBox.classList.remove('active');
    resultBox.style.zIndex = '';

    quizSection.classList.add('active');
    quizBox.classList.add('active');
    nextBtn.classList.remove('active');

    questionCount = 0;
    questionNumb = 1;
    userScore = 0;

    showQuestions(questionCount);
    questionCounter(questionNumb);
    headerScore();
}

quitBtn.onclick = () => {
    window.location.reload();
}

let questionCount = 0;
let questionNumb = 1;
let userScore = 0;

const nextBtn = document.querySelector('.next-btn');

nextBtn.onclick = () => {
    //questionCount++;
    if (questionCount < questions.length -1) {
        questionCount++;
        showQuestions(questionCount); 
        questionNumb ++;
        questionCounter(questionNumb);

        nextBtn.classList.remove('active');
    } else {
        // quizSection.classList.remove('active');
        showResultBox();
    }
};

const optionList = document.querySelector('.option-list');

//getting questions and options from array
function showQuestions(index){
    const questionText = document.querySelector('.question-text');
    questionText.textContent = `${index+1}. ${questions[index].question}`;
    optionList.innerHTML = ""
    questions[index].options.sort((a, b)=> Math.random() - 0.5).forEach((e,i)=>{
        optionList.innerHTML+=`<div class="option"><span>${e}</span></div>`
     })

     const option = document.querySelectorAll('.option');
     for(let i=0; i< option.length; i++){
        option[i].setAttribute('onclick', 'optionSelected(this)');
    }
}

function optionSelected(answer){
    let userAnswer = answer.querySelector("span").innerHTML;
    let correctAnswer = questions[questionCount].answer;
    let allOptions = optionList.children.length;
    
    if(userAnswer == correctAnswer){
       // console.log('answer is correct');
        answer.classList.add('correct');
        userScore += 1;
        headerScore();
    }else{
       // console.log('answer is wrong');
        answer.classList.add('incorrect');

        //if answer is incorrect then show the correct answer
        for(let i=0; i< allOptions; i++){
            if(optionList.children[i].textContent == correctAnswer){
                optionList.children[i].classList.add('correct');
            }
        }
    }
    //once user selects an option then disabled all options
    for(let i=0; i< allOptions; i++){
        optionList.children[i].classList.add('disabled');
    }

    nextBtn.classList.add('active');
};

function questionCounter(index){
    const questionTotal = document.querySelector('.question-total');
    questionTotal.textContent = `${index} of ${questions.length} Questions`;
} 


function headerScore(){
    const headerScore = document.querySelector('.header-score');
    headerScore.textContent = `Score: ${userScore} / ${questions.length}`;
}


function showResultBox(){
    // quizSection.classList.remove('active');
    quizBox.classList.remove('active');
    resultBox.classList.add('active');

    resultBox.style.zIndex = 9999;

    const scoreText = document.querySelector('.score-text');
    scoreText.textContent = `You scored ${userScore} out of ${questions.length}`;

    const circularProgress = document.querySelector('.circular-progress');
    const progressValue = document.querySelector('.progress-value');

    let progressStartValue = -1;
    let progressEndValue = (userScore / questions.length) * 100;
    let speed = 20;

    let progress = setInterval(() => {
        progressStartValue++;
        progressValue.textContent = `${progressStartValue} %`;
        circularProgress.style.background = `conic-gradient(#4d5bf9 ${progressStartValue * 3.6}deg, #cadcff ${progressStartValue * 3.6}deg)`;

        if(progressStartValue >= progressEndValue){
            clearInterval(progress);
        }
    }, speed);  
    
}