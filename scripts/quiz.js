// Get the number of required questions from sessionStorage
let qCount = sessionStorage.getItem('qCount');
// Get an array of random question numbers based on the total number of questions available
// (mcqs.length) and the number of requested questions (qCount).
let qSelect = getRandomNumbers(mcqs.length, qCount);
// Loop through the array of questions (JSON) and add the selected questions to the
// selectedMcqs array. This array will be used to present the questions to the user.
let selectedMcqs = [];
for (let i = 0; i < qSelect.length; i++) {
    selectedMcqs.push(mcqs[qSelect[i]]);
}
// The list of selected questions will be displayed in the console.
console.log(selectedMcqs);

let currentQuestionIndex = 0;
let correctCount = 0;
let incorrectCount = 0;


// Get the time limit for each question from sessionStorage set in ‘welcome.html’
let timeLimit = sessionStorage.getItem('timeLimit');
// Stores the reference to the countdown timer we’ll create in the startTimer() function.
let timer;

document.addEventListener("DOMContentLoaded", function () {
    console.log(`Player Name: ${sessionStorage.getItem("playerName")}`);
    console.log(`Time Limit: ${sessionStorage.getItem("timeLimit")}`);
    console.log(`Question Count: ${sessionStorage.getItem("qCount")}`);
    displayQuestion();
});

function getRandomNumbers(range, num) {
    let numbers = []; //Empty array to store random numbers
    while (numbers.length < num) {
        let randomNum = Math.floor(Math.random() * range);
        if (!numbers.includes(randomNum)) {
            numbers.push(randomNum);
        }
    }
    return numbers;
}


function displayQuestion() {
    // Checks to see if all questions have been presented, if so endGame()
    if (currentQuestionIndex >= selectedMcqs.length) {
        endGame();
        return; // This ensures the function stops executing if the game is over.
    }
    // Gets the question to be displayed from the slectedMcqs array.
    let questionData = selectedMcqs[currentQuestionIndex];
    // Prints the question text to the questionContainer <div>
    document.getElementById("questionContainer").innerHTML =
        `<h2>${questionData.question}</h2>`;
    // Prints the MCQ options to the optionsContainer (right column).
    // Note the embedded onclick event handlers inside the <button> elements
    document.getElementById("optionsContainer").innerHTML = `
    <button onclick="checkAnswer('A')">${questionData.optionA}</button>
    <button onclick="checkAnswer('B')">${questionData.optionB}</button>
    <button onclick="checkAnswer('C')">${questionData.optionC}</button>
    <button onclick="checkAnswer('D')">${questionData.optionD}</button>
    <div id="timerContainer"></div>
    <div id="qCountContainer">Question: ${currentQuestionIndex + 1} / ${selectedMcqs.length}
    </div>`;
    // Comment these out for now – we’ll add the question timer in later.
    clearInterval(timer);
    startTimer();
}



function startTimer() {
    // sets the time limit for each question based on the users preferences.
    let timeRemaining = timeLimit;

    //Prints the time remaining to the timerContainer <div> created in displayQuestion().
    document.getElementById("timerContainer").innerHTML = `Time left: ${timeRemaining}s`;

    // Assigns the interval instance reference to the timer variable.
    timer = setInterval(function () {
        timeRemaining--;
        document.getElementById("timerContainer").innerHTML =
            `Time left: ${timeRemaining}s`; // Prints countdown to timerContainer <div>
        if (timeRemaining <= 0) { // if the timer has reached 0
            clearInterval(timer); //stop the timer
            checkAnswer(null); // send a null value to checkAnswer.
        }
    }, 1000); // execute every second.
}

function checkAnswer(selected) {
    //We’ll come back when implementing the question timer. Leave commented for now.
    clearInterval(timer);
    //Get the current question being completed by the user.
    let questionData = selectedMcqs[currentQuestionIndex];
    // Append user response and correctness flag to the JSON entry.
    // If a key (variable) doesn’t exist, it is automatically created and appended.
    questionData.userResponse = selected;
    // Checks to see if the selected answer and correct answer match
    // A true Boolean value is stored if correct; false if incorrect.
    questionData.isCorrect = (selected === questionData.correctAnswer);
    // Update score tallys
    if (questionData.isCorrect) {
        correctCount++;
    } else {
        incorrectCount++;
    }
    // Now that the question answer has been evaluated, the quiz is moved
    // to the next question
    currentQuestionIndex++;
    displayQuestion();
}


function endGame() {
    // Store results for use in ‘results.html’
    sessionStorage.setItem('quizResults', JSON.stringify(selectedMcqs));
    sessionStorage.setItem('correctCount', correctCount);
    sessionStorage.setItem('incorrectCount', incorrectCount);
    // Redirect to ‘results.html’
    window.location.href = "spaceQuizResults.html";
}