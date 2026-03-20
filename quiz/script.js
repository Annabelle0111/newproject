 let currentQuestion = 0;
let score = 0;

showQuestion(currentQuestion);

function checkAnswer(selected) {
    if (selected === questions[currentQuestion].correct) {
        score++;
    }
}

document.getElementById("nextButton").onclick = function () {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        showQuestion(currentQuestion);
    } else {
        document.getElementById("quizContainer").innerHTML = "Quiz Finished!";
        document.getElementById("finalScore").textContent = "Score: " + score;
        saveScore(score);
    }
};