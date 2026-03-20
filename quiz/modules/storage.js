function saveScore(score) {
    localStorage.setItem("quizScore", score);
}

function getScore() {
    return localStorage.getItem("quizScore") || 0;
}