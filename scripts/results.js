function printResults() {
    let results = JSON.parse(sessionStorage.getItem('quizResults'));
    console.log(results);
    let correctCount = sessionStorage.getItem('correctCount');
    console.log(`Correct Count: ${correctCount}`);
    let incorrectCount = sessionStorage.getItem('incorrectCount');
    console.log(`Incorrect Count: ${incorrectCount}`);
    document.getElementById("resultsContainer").innerHTML =
        `<h2>Results</h2>
<p>Your score is: ${correctCount}</p>
<p>Well done, ${sessionStorage.getItem('playerName')}!</p>
<br>    
would you like to:  
<button onclick="window.location.href = 'spaceQuizWelcome.html';">Play Again</button> 
or would you like to...
<button onclick="window.location.href = '4.3.html';">Enter The Door</button>`;
    // Store the reviewContainer in a variable for easy access.
    let rc = document.getElementById('reviewContainer');
    // Print a a heading for this section.
    rc.innerHTML += "<h2>Question Overview</h2>";
    // Loop through each question in the results array of JSON objects and print formatted
    // HTML as presented in Figure 1c.
    for (let i = 0; i < results.length; i++) {
        rc.innerHTML += `<hr><p>QUESTION ${i + 1}: ${results[i].question} </p>`;
        rc.innerHTML +=
            `<ul>
<li>A: ${results[i].optionA}</li>
<li>B: ${results[i].optionB}</li>
<li>C: ${results[i].optionC}</li>
<li>D: ${results[i].optionD}</li>
</ul>
<br>
<p>Your Answer:
${results[i].userResponse} (${results[i].isCorrect ? "Correct" : "Incorrect"})
<br>
Correct Answer: ${results[i].correctAnswer}
</p><br>`;
    }
}


document.addEventListener("DOMContentLoaded", function () {
    printResults();
});
