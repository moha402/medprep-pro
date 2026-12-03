// Constants for HTML elements
const quizData = [
    {
        question: "",
        options: ["", "", "", ""],
        answer: "",
        explanation: "",
        image: "" // Path to the image
    },
   
   {
        question: "",
        options: ["", "", "", ""],
        answer: "",
        explanation: "",
        image: "" // Path to the image
    },
  
  
    // Add more questions here...
];
const questionContainer = document.getElementById('question-container');
const optionsContainer = document.getElementById('options');
const explanationContainer = document.getElementById('explanation'); // Added
const imageContainer = document.getElementById('image-container'); // Added
const nextButton = document.getElementById('next-btn');
const resultContainer = document.getElementById('result');
const tryAgainButton = document.getElementById('try-again-btn');
const startButton = document.getElementById('start-btn');
const quizExplanation = document.getElementById('quiz-explanation');
const timerContainer = document.getElementById('timer-container');
const timerDisplay = document.getElementById('timer');
const toggleTimerButton = document.getElementById('toggle-timer-btn');

// Variables for quiz state and timer
let currentQuestionIndex = 0;
let score = 0;
let timerInterval;
let isTimerPaused = false;
let answeredQuestions = []; // Array to store indices of answered questions

// Function to load question
function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    const questionNumber = currentQuestionIndex + 1; // Add 1 to index to start from 1
    questionContainer.textContent = `Question ${questionNumber}: ${currentQuestion.question}`;
    optionsContainer.innerHTML = '';
    explanationContainer.innerHTML = ''; // Clear the explanation
    imageContainer.innerHTML = ''; // Clear the image

    // Hide the explanation initially
    explanationContainer.style.display = 'none';

    // Parse explanation text to identify URLs
    const explanationText = currentQuestion.explanation;
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const explanationParts = explanationText.split(urlRegex);
    explanationParts.forEach(part => {
        if (part.match(urlRegex)) {
            // If part is a URL, create an anchor element
            const url = part;
            const link = document.createElement('a');
            link.href = url;
            link.textContent = url;
            link.target = '_blank'; // Open link in new tab
            explanationContainer.appendChild(link);
        } else {
            // If part is not a URL, just append it as text
            explanationContainer.appendChild(document.createTextNode(part));
        }
    });

    currentQuestion.options.forEach(option => {
        const choice = document.createElement('div');
        choice.textContent = option;
        choice.classList.add('choice');
        choice.addEventListener('click', () => {
            if (!choice.classList.contains('answered')) { // Check if not already answered
                checkAnswer(option, choice);
                choice.classList.add('answered'); // Add answered class to disable further clicks
                // Disable event listener for all other choices
                currentQuestion.options.forEach(o => {
                    if (o !== option) {
                        const otherChoice = optionsContainer.querySelector(`.choice:contains(${o})`);
                        otherChoice.removeEventListener('click', checkAnswer);
                        otherChoice.classList.add('disabled');
                    }
                });
                // Display explanation after choosing an answer
                displayExplanation(currentQuestion);
            }
        });
        optionsContainer.appendChild(choice);
    });
    nextButton.disabled = true;

    // Check if the question has been answered before
    if (answeredQuestions.includes(currentQuestionIndex)) {
        // Mark the question as answered and disable interaction
        const answeredChoice = optionsContainer.querySelector(`.choice:contains(${quizData[currentQuestionIndex].answer})`);
        answeredChoice.classList.add('answered');
        optionsContainer.querySelectorAll('.choice').forEach(choice => {
            choice.removeEventListener('click', checkAnswer);
        });
    }
}

// Function to display the explanation and image
function displayExplanation(currentQuestion) {
    console.log('Displaying explanation...');
    // Clear previous content
    explanationContainer.innerHTML = '';
    imageContainer.innerHTML = ''; // Clear the image container

    // Display explanation text
    const explanationText = currentQuestion.explanation;
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const explanationParts = explanationText.split(urlRegex);
    explanationParts.forEach(part => {
        if (part.match(urlRegex)) {
            // If part is a URL, create an anchor element
            const url = part;
            const link = document.createElement('a');
            link.href = url;
            link.textContent = url;
            link.target = '_blank'; // Open link in new tab
            explanationContainer.appendChild(link);
        } else {
            // If part is not a URL, just append it as text
            explanationContainer.appendChild(document.createTextNode(part));
        }
    });

    // Display the explanation container
    explanationContainer.style.display = 'block';

    // Display the image if available
    if (currentQuestion.image) {
        const img = document.createElement('img');
        img.src = currentQuestion.image;
        img.alt = 'Explanation Image';
        imageContainer.appendChild(img);
        imageContainer.style.display = 'block'; // Show image container
    } else {
        imageContainer.style.display = 'none'; // Hide image container
    }
}

// Function to start the quiz
function startQuiz() {
    // Hide search bar, toggle timer button, and start button initially
    const questionSearchForm = document.getElementById('question-search-form');
    questionSearchForm.style.display = 'none';
    toggleTimerButton.style.display = 'none';
    startButton.style.display = 'none';
    // Show quiz explanation
    quizExplanation.style.display = 'block';
    // Start loading the first question
    loadQuestion();
    // Show the Next button, timer container, and toggle timer button
    nextButton.style.display = 'block';
    timerContainer.style.display = 'block';
    toggleTimerButton.style.display = 'block';
    questionSearchForm.style.display = 'block';
    // Start the timer
    startTimer();
    // Hide quiz explanation after a delay
    setTimeout(() => {
        quizExplanation.style.display = 'none';
    }, 50); // Adjust delay (in milliseconds) as needed
}

// Function to start the timer
function startTimer(remainingTime = 7200) {
    updateTimerDisplay(remainingTime);
    timerInterval = setInterval(() => {
        remainingTime--;
        updateTimerDisplay(remainingTime);
        if (remainingTime === 0) {
            clearInterval(timerInterval);
            showResult();
        }
    }, 1000);
}

// Function to update the timer display
function updateTimerDisplay(timeLeft) {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    timerDisplay.textContent = formattedTime;
}

// Function to toggle the timer (pause/resume)
function toggleTimer() {
    if (isTimerPaused) {
        resumeTimer();
        toggleTimerButton.textContent = 'Pause Timer';
    } else {
        pauseTimer();
        toggleTimerButton.textContent = 'Resume Timer';
    }
    isTimerPaused = !isTimerPaused;
}

// Function to pause the timer
function pauseTimer() {
    clearInterval(timerInterval);
}

// Function to resume the timer
function resumeTimer() {
    const remainingTime = timerDisplay.textContent.split(":");
    const minutes = parseInt(remainingTime[0]);
    const seconds = parseInt(remainingTime[1]);
    const totalTimeInSeconds = minutes * 60 + seconds;
    startTimer(totalTimeInSeconds);
}

// Function to check the selected answer
function checkAnswer(selectedOption, selectedChoice) {
    const currentQuestion = quizData[currentQuestionIndex];
    const correctOption = currentQuestion.answer;

    const options = Array.from(document.querySelectorAll('.choice'));
    options.forEach(option => option.classList.remove('correct', 'incorrect'));

    if (selectedOption === correctOption) {
        score++;
        selectedChoice.classList.add('correct');
    } else {
        selectedChoice.classList.add('incorrect');
        const correctChoice = options.find(option => option.textContent === correctOption);
        correctChoice.classList.add('correct');
    }

    // Disable all options for this question
    options.forEach(option => {
        option.classList.add('answered');
        option.removeEventListener('click', checkAnswer);
    });

    nextButton.disabled = false;

    // Display explanation and image after choosing an answer
    displayExplanation(currentQuestion);
}

// Function to show the next question
function showNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

// Function to display the score popup
function displayScorePopup() {
    const popup = document.createElement('div');
    popup.classList.add('popup');

    const closeButton = document.createElement('button');
    closeButton.textContent = 'Exit';
    closeButton.addEventListener('click', () => {
        popup.remove();
    });

    const scorePercentage = Math.round((score / quizData.length) * 100);
    const scoreText = document.createElement('p');
    scoreText.textContent = `Your Score: ${scorePercentage}%`;
    popup.appendChild(scoreText);

    const messageText = document.createElement('p');
    messageText.textContent = scorePercentage >= 50 ? "Congratulations you passed 🎉" : "Sorry you failed 😔";
    popup.appendChild(messageText);

    popup.appendChild(closeButton);
    document.body.appendChild(popup);

    popup.addEventListener('click', (event) => {
        if (event.target === popup) {
            popup.remove();
        }
    });
}

// Function to show the quiz result
function showResult() {
    clearInterval(timerInterval);
    const percentage = Math.round((score / quizData.length) * 100);
    resultContainer.textContent = `Your Score: ${percentage}%`;
    displayScorePopup();
    tryAgainButton.style.display = 'block';
    // Reset the answeredQuestions array
    answeredQuestions = [];
}

// Function to reset the quiz
function resetQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    loadQuestion();
    resultContainer.textContent = '';
    tryAgainButton.style.display = 'none';
    startTimer();
    // Reset the toggle timer button text and state
    isTimerPaused = false;
    toggleTimerButton.textContent = 'Pause Timer';
}

// Event listeners
startButton.addEventListener('click', startQuiz);
nextButton.addEventListener('click', showNextQuestion);
tryAgainButton.addEventListener('click', resetQuiz);
toggleTimerButton.addEventListener('click', toggleTimer);

// Event listener for the form submission
const questionSearchForm = document.getElementById('question-search-form');
questionSearchForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent form submission
    const questionNumber = parseInt(document.getElementById('question-search-input').value);
    if (!isNaN(questionNumber) && questionNumber >= 1 && questionNumber <= quizData.length) {
        currentQuestionIndex = questionNumber - 1; // Adjust index to start from 0
        loadQuestion();
    } else {
        alert('Please enter a valid question number.');
    }
});