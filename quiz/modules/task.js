const questions = [
    {
        question: "Which keyword declares a variable?",
        answers: ["var", "let", "const"],
        correct: 0
    },
    {
        question: "Which symbol is used for comments?",
        answers: ["//", "/* */", "#"],
        correct: 0
    },
    {
        question: "How do you print something in the console?",
        answers: ["print()", "console.log()", "echo()"],
        correct: 1
    },
    {
        question: "What is the type of `null`?",
        answers: ["object", "null", "undefined"],
        correct: 0
    },
    {
        question: "What does `typeof NaN` return?",
        answers: ["number", "NaN", "undefined"],
        correct: 0
    },
    {
        question: "Double all values in an array: `let arr=[1,2]`",
        answers: ["arr.map(x => x*2)", "arr.forEach(x => x*2)", "arr.reduce((a,b) => a+b*2)"],
        correct: 0
    },
    {
        question: "What is the output of `0.1 + 0.2 === 0.3`?",
        answers: ["true", "false", "undefined"],
        correct: 1
    },
    {
        question: "Which is the correct way to create a promise?",
        answers: [
            "new Promise((resolve, reject) => {})",
            "Promise.create()",
            "Promise.resolve()"
        ],
        correct: 0
    }
];