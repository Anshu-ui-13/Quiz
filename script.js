const progressBar = document.querySelector(".progress-bar"),
    progressText = document.querySelector(".progress-text");

 const progress=(value) =>{
    const percentage = (value /time)* 100;
    progressBar.style.width = `${percentage}%`;
    progressText.innerText = `${value}`;
 };

 let questions = [],
  time=30,
  score =0,
  currentquestion,
  timer;

  const startBtn = document.querySelector(".start"),
    numQuestions = document.querySelector("#num-questions"),
    category = document.querySelector("#category"),
    difficulty = document.querySelector("#difficulty"),
    timePerQuestion = document.querySelector("#time"),
    quiz = document.querySelector(".quiz"),
    startscreen = document.querySelector(".start-screen");

const startQuiz = () =>{
    const num = numQuestions.value;
    cat = category.value;
    diff = difficulty.value;

    const url=  `https://opentdb.com/api.php?amount=${num}&category=${cat}&difficulty=${diff}&type=multiple`;
    fetch(url)
    .then(response => response.json())
    .then(data => {
        questions = data.results;
        startscreen.classList.add("hide");
        quiz.classList.remove("hide");
        currentquestion = 1;
        showQuestion(questions[0]);
    });
};

startBtn.addEventListener("click",startQuiz);
const submitBtn = document.querySelector(".submit"),
 nextBtn = document.querySelector(".next");

const showQuestion = (question) =>{
    const questionText = document.querySelector(".question"),
    answersWrapper = document.querySelector(".answer-wrapper"),
    questionNumber = document.querySelector(".number");
    questionText.innerHTML = question.question;

    const answers= [
        ...question.incorrect_answers, 
        question.correct_answer.toString(),
     ];


answers.sort(() => Math.random() - 0.5);
answersWrapper.innerHTML = "";
answers.forEach(answer => {
    answersWrapper.innerHTML += `
                   <div class="answer ">
                        <span class="text">${answer}</span>
                        <span class="checkbox">
                            <span class="icon"> &#10003;</span>
                        </span>
                    </div>
    `;

   });

questionNumber.innerHTML = `
Question <span class ="current"> ${questions.indexOf(question) +1} 
</span><span class="total">/${questions.length}</span> `;

//for answer selection
const answersDiv = document.querySelectorAll(".answer");
answersDiv.forEach((answer) => {
  answer.addEventListener("click", () => {

    // if answer is not checked then only allow selection
   if(!answer.classList.contains("checked")){
    answersDiv.forEach((answer)=>{
        //remove selected class from all answers
        answer.classList.remove("selected");
    });
      // add selected class to current answer
      answer.classList.add("selected");
      
      // after selecting an answer enable submit button
      submitBtn.disabled = false;
}
});
});

//after updating question start timer
time = timePerQuestion.value;
startTimer(time);
};

const startTimer=(time) =>{
    timer = setInterval(()=>{
     if(time>=0){
        //if time more then 0 then update progress
        //move the progress bar
        progress(time);
        time--;
     }else{
        //if time finishs means less then 0
        checkanswer();

     }
    },1000);
};

submitBtn.addEventListener("click",()=>{
    checkanswer();
});

const checkanswer = () =>{
    //first stop the timer
clearInterval(timer);

const selectedAnswer = document.querySelector(".answer.selected");
//any answer selected
if(selectedAnswer){
    const answer = selectedAnswer.querySelector(".text");
    if(answer.innerHTML === questions[currentquestion -1].correct_answer){
        // if answer matched with correct answer
        // increase score
        score++;
        // add correct class to selected answer
        selectedAnswer.classList.add("correct");
    }
    else{  
        selectedAnswer.classList.add("wrong");
        //if answer is wrong
        const correctAnswer = document.
        querySelectorAll(".answer").
        forEach((answer)=>{
            if(
                answer.querySelector(".text").innerHTML === 
                questions[currentquestion -1].correct_answer
            ) {
                answer.classList.add("correct");
        }
    });
}
}
// disable submit button after checking answer
else{
    const correctAnswer = document.
        querySelectorAll(".answer").
        forEach((answer)=>{
            if(
                answer.querySelector(".text").innerHTML === 
                questions[currentquestion -1].correct_answer
            ) {
                answer.classList.add("correct");
        }
    });
}
// disable submit button after checking answer
const answersDiv = document.querySelectorAll(".answer");
answersDiv.forEach((answer)=>{
    answer.classList.add("checked");
    //add checked class to all answers to prevent selection
});

//after checking answer enable next button
submitBtn.style.display ="none";
nextBtn.style.display ="block";
};

//on next btn click show next question
nextBtn.addEventListener("click",()=>{
    nextQuestion();
    //also show submit button and hide next button
    submitBtn.style.display ="block";
    nextBtn.style.display ="none";
});
const nextQuestion = () =>{
    // if there is remaining question show next question
    if(currentquestion < questions.length){
        currentquestion++;
        showQuestion(questions[currentquestion -1]);
    }
    else{
showScore();
    }
    };


const endScreen = document.querySelector(".end-screen"),
finalScore = document.querySelector(".final-score"),
totalScore = document.querySelector(".total-score");

const showScore = () =>{
    endScreen.classList.remove("hide");
    quiz.classList.add("hide");
    finalScore.innerHTML = score;
    totalScore.innerHTML = `/${questions.length}`;
};

const restartBtn = document.querySelector(".restart");
restartBtn.addEventListener("click",()=>{
    window.location.reload();
});

