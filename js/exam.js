
// ==========================================
// 1. STUDENT SESSION & QUESTIONS
// ==========================================

const student = JSON.parse(localStorage.getItem("currentStudent") || "null");
const questions = window.questions || [];

if (!student || !Array.isArray(questions) || questions.length === 0) {
    alert("Student session ya questions available nahi hain.");
    window.location.href = "index.html";
    throw new Error("Student session or questions missing.");
}

// ==========================================
// 2. EXAM SETTINGS
// ==========================================

let currentIndex = 0;

let answers = JSON.parse(
    localStorage.getItem("examAnswers") || "{}"
);

const TOTAL_SECONDS = 90 * 60;
const QUESTION_SECONDS = 30;

let totalRemaining = TOTAL_SECONDS;
let questionRemaining = QUESTION_SECONDS;

let examInterval = null;
let examFinished = false;

// ==========================================
// 3. HTML ELEMENTS
// ==========================================

const studentName = document.getElementById("studentName");
const studentRoll = document.getElementById("studentRoll");

const overallTimer = document.getElementById("overallTimer");
const questionTimer = document.getElementById("questionTimer");

const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");

const questionNumber = document.getElementById("questionNumber");
const progressBar = document.getElementById("progressBar");

const nextBtn = document.getElementById("nextBtn");
const skipBtn = document.getElementById("skipBtn");
const submitBtn = document.getElementById("submitBtn");

// ==========================================
// 4. STUDENT INFORMATION
// ==========================================

studentName.textContent = student.name || "Student";

studentRoll.textContent =
    "Roll Number: " + (student.rollNumber || "N/A");

// ==========================================
// 5. SAVE ANSWERS
// ==========================================

function saveAnswers() {
    localStorage.setItem(
        "examAnswers",
        JSON.stringify(answers)
    );
}

// ==========================================
// 6. TIME FORMAT
// ==========================================

function formatTime(seconds) {

    seconds = Math.max(0, seconds);

    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return String(minutes).padStart(2, "0") +
        ":" +
        String(remaining).padStart(2, "0");
}

// ==========================================
// 7. RENDER QUESTION
// ==========================================

function renderQuestion() {

    if (examFinished) return;

    const question = questions[currentIndex];

    if (!question) {
        finishExam();
        return;
    }

    questionNumber.textContent =
        `Question ${currentIndex + 1} / ${questions.length}`;

    questionText.textContent =
        `Q${currentIndex + 1}. ${question.question}`;

    progressBar.style.width =
        ((currentIndex + 1) / questions.length * 100) + "%";

    questionTimer.textContent = questionRemaining;

    optionsContainer.innerHTML = "";

    question.options.forEach((option, index) => {

        const label = document.createElement("label");

        label.className = "option";

        if (answers[question.id] === option) {
            label.classList.add("selected");
        }

        const radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "answer";
        radio.value = option;

        radio.checked = answers[question.id] === option;

        const text = document.createElement("span");

        text.textContent =
            String.fromCharCode(65 + index) + ". " + option;

        radio.addEventListener("change", function () {

            answers[question.id] = option;

            saveAnswers();

            // Update selected option UI
            optionsContainer.querySelectorAll(".option")
                .forEach(item => item.classList.remove("selected"));

            label.classList.add("selected");

        });

        label.appendChild(radio);
        label.appendChild(text);

        optionsContainer.appendChild(label);

    });

    nextBtn.textContent =
        currentIndex === questions.length - 1
        ? "Save & Finish"
        : "Save & Next";

}

// ==========================================
// 8. NEXT QUESTION
// ==========================================

function nextQuestion() {

    if (examFinished) return;

    saveAnswers();

    if (currentIndex >= questions.length - 1) {
        finishExam();
        return;
    }

    currentIndex++;

    questionRemaining = QUESTION_SECONDS;

    renderQuestion();
}

// ==========================================
// 9. SKIP QUESTION
// ==========================================

function skipQuestion() {

    if (examFinished) return;

    // Skip without selecting an answer
    nextQuestion();
}

skipBtn.addEventListener("click", skipQuestion);

// ==========================================
// 10. SAVE & NEXT BUTTON
// ==========================================

nextBtn.addEventListener("click", nextQuestion);

// ==========================================
// 11. OVERALL & QUESTION TIMER
// ==========================================

function startTimer() {

    if (examInterval) {
        clearInterval(examInterval);
    }

    examInterval = setInterval(function () {

        if (examFinished) return;

        totalRemaining--;
        questionRemaining--;

        overallTimer.textContent =
            formatTime(totalRemaining);

        questionTimer.textContent =
            Math.max(0, questionRemaining);

        // Overall exam timer
        if (totalRemaining <= 0) {

            finishExam();

            return;
        }

        // Individual question timer
        if (questionRemaining <= 0) {

            nextQuestion();

        }

    }, 1000);

}

// ==========================================
// 12. SUBMIT EXAM
// ==========================================

submitBtn.addEventListener("click", function () {

    if (examFinished) return;

    const confirmSubmit = confirm(
        "Kya aap exam submit karna chahte hain?"
    );

    if (confirmSubmit) {
        finishExam();
    }

});

// ==========================================
// 13. FINISH EXAM & CALCULATE RESULT
// ==========================================

function finishExam() {

    if (examFinished) return;

    examFinished = true;

    if (examInterval) {
        clearInterval(examInterval);
    }

    saveAnswers();

    // Correct answers
    const correct = questions.filter(function (q) {
        return answers[q.id] === q.answer;
    }).length;

    // Attempted questions
    const attempted = questions.filter(function (q) {
        return answers[q.id] !== undefined &&
               answers[q.id] !== "";
    }).length;

    // Incorrect answers
    const incorrect = attempted - correct;

    // Unattempted questions
    const unattempted = questions.length - attempted;

    // Percentage
    const percentage =
        questions.length > 0
        ? (correct / questions.length) * 100
        : 0;

    // ==========================================
    // RESULT OBJECT
    // ==========================================

    const result = {

        name: student.name,

        rollNumber: student.rollNumber,

        syllabus: student.syllabus || "IT Tools",

        totalQuestions: questions.length,

        attempted: attempted,

        correct: correct,

        incorrect: incorrect,

        unattempted: unattempted,

        percentage: percentage.toFixed(2),

        score: correct,

        startTime: student.startTime || Date.now(),

        submittedAt: Date.now()

    };

    // ==========================================
    // SAVE EXAM RECORDS
    // ==========================================

    const records = JSON.parse(
        localStorage.getItem("examRecords") || "[]"
    );

    const exists = records.some(function (r) {

        return r.rollNumber &&
               student.rollNumber &&
               r.rollNumber.toLowerCase() ===
               student.rollNumber.toLowerCase();

    });

    if (!exists) {

        records.push(result);

    }

    localStorage.setItem(
        "examRecords",
        JSON.stringify(records)
    );

    // ==========================================
    // SAVE CURRENT RESULT
    // ==========================================

    localStorage.setItem(
        "currentResult",
        JSON.stringify(result)
    );

    // ==========================================
    // CLEAR EXAM SESSION
    // ==========================================

    localStorage.removeItem("examAnswers");

    localStorage.removeItem("currentStudent");

    // ==========================================
    // REDIRECT
    // ==========================================

    window.location.href = "result.html";

}

// ==========================================
// 14. INITIALIZE EXAM
// ==========================================

overallTimer.textContent = formatTime(totalRemaining);

questionTimer.textContent = questionRemaining;

renderQuestion();

startTimer();
