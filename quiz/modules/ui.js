function showQuestion(index) {
    const q = questions[index];
    document.getElementById("questionText").textContent = q.question;
    document.getElementById("questionNumber").textContent = "Question " + (index + 1) + " of " + questions.length;

    const answerDiv = document.getElementById("answerButtons");
    answerDiv.innerHTML = "";

    q.answers.forEach((ans, i) => {
        const btn = document.createElement("button");
        btn.textContent = ans;

        btn.onclick = function () {
            checkAnswer(i);
            // disable all buttons after an answer is clicked
            const allBtns = answerDiv.querySelectorAll("button");
            allBtns.forEach(b => b.disabled = true);
        };

        answerDiv.appendChild(btn);
    });
}