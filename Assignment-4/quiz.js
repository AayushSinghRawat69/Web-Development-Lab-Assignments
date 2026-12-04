const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answer: ["hypertext markup language"]
    },
    {
        question: "Which language is used for styling web pages?",
        answer: ["css", "cascading style sheets"]
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: ["let", "const", "var"]
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        answer: ["//", "double forward slash"]
    },
    {
        question: "Which method converts a string into lowercase?",
        answer: ["tolowercase()", "tolowercase"]
    },
    {
        question: "Which function displays a message box in JavaScript?",
        answer: ["alert()", "alert"]
    },
    {
        question: "Which loop is used to repeat code multiple times?",
        answer: ["for", "for loop"]
    },
    {
        question: "Which method removes extra spaces from a string?",
        answer: ["trim()", "trim"]
    },
    {
        question: "Which data structure stores multiple values?",
        answer: ["array", "an array"]
    },
    {
        question: "Which function is used to take input from the user?",
        answer: ["prompt()", "prompt"]
    }
];
function runQuiz() {
    let score = 0;
    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);
        userAnswer = (userAnswer || "")
            .toLowerCase()
            .trim()
            .replace(/[.`]/g, "");
        let correctAnswers = quizQuestions[i].answer;
        let isCorrect = correctAnswers.some(answer =>
            userAnswer === answer.toLowerCase().replace(/[.`]/g, "")
        );
        if (isCorrect) {
            score++;
            alert("Correct Answer! Well done.");
        } else {
            alert(
                "Incorrect Answer!\nCorrect Answer: " +
                correctAnswers[0]
            );
        }
    }
    alert(
        "Quiz Completed!\n\nYour Final Score: " +
        score + " out of " + quizQuestions.length
    );
    if (score >= 8) {
        alert("Excellent Performance!");
    } else if (score >= 5) {
        alert("Good Job! Keep Practicing.");
    } else {
        alert("Keep Learning and Try Again!");
    }
}
runQuiz();