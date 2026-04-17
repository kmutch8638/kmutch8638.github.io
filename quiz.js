const quizContainer = document.getElementById('quiz');

const resultsContainer = document.getElementById('results');

const submitButton = document.getElementById('submit');

const quizQuestions = [
    {
        question: "Kate is researching ____ in relation to the mining process?",
        answers: {
            a: "Critical Mineral Recovery",
            b: "Environmentally Sustainable Practices",
            c: "By-Products of Mine/Tailings Waste",
            d: "All of the above"
        },
        correctAnswer: "d"
    },

    {
        question: "Which key metallurgy group is this research focused on?",
        answers: {
            a: "Pyrometallurgy",
            b: "Hydrometallurgy",
            c: "Electrochemical Metallurgy",
            d: "Biochemical Metallurgy"
        },
        correctAnswer: "b"
    },

    {
        question: "What is the MAIN interest of this research?",
        answers: {
            a: "By-products of waste production",
            b: "High-Vis coloured uniforms",
            c: "Sustainable mining practices and critical mineral recovery",
            d: "Emotional impact of mining"
        },
        correctAnswer: "c"
    },

    {
        question: "This research project IS in conjunction with industry partners?",
        answers: {
            a: "True",
            b: "False"
        },
        correctAnswer: "a"
    }
];
function buildQuiz(){
    const output = [];

    for (i = 0; i < quizQuestions.length; i++) {
        const answers = []; 

        for (letter in quizQuestions[i].answers) {
            answers.push(
                '<label>'
                + '<input type="radio" name="question' + i + '" value="' + letter + '">'
                + letter + ': '
                + quizQuestions[i].answers[letter]
                + '</label>'
            );
        }

        output.push(
            '<div class="question">' + quizQuestions[i].question + '</div>'
            + '<div class="answers">' + answers.join('') + '</div>'
        );
    }

    quizContainer.innerHTML = output.join('');
    }
    function showResults() {
    var answerContainers = quizContainer.querySelectorAll('.answers');
    var numCorrect = 0;
    for (i = 0; i <quizQuestions.length; i++) {
        userAnswer = (answerContainers[i].querySelector('input[name=question' + i + ']:checked') || {}).value;
        if (userAnswer === quizQuestions[i].correctAnswer) {
            numCorrect++;
            answerContainers[i].style.color = 'lightgreen';
        } else {
            answerContainers[i].style.color = 'red';
        }
    }
    if (numCorrect === 0) {
    resultsContainer.innerHTML = "That wasn’t your best effort — you didn’t get a single answer correct.";
  }
  if (numCorrect === 1) {
    resultsContainer.innerHTML = "There’s room for improvement there! You only got one correct answer.";
  }
  if (numCorrect === 2) {
    resultsContainer.innerHTML = "That was okay! You got a score of 2 out of 4. Have another go to improve.";
  }
  if (numCorrect === 3) {
    resultsContainer.innerHTML = "Congratulations! You got a good score of 3 out of 4.";
  }
  if (numCorrect === 4) {
    resultsContainer.innerHTML = "Congratulations! You got a perfect score of 4 out of 4.";
  }
}

buildQuiz();

submitButton.onclick = function () {
    showResults();
};

const feedbackEl = document.querySelector("#feedback");

function updateFeedback(message) {
  feedbackEl.textContent = message;
}

