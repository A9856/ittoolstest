
const container = document.getElementById("studentDetails");

const params = new URLSearchParams(window.location.search);
const roll = params.get("roll");

const records = JSON.parse(localStorage.getItem("examRecords") || "[]");

const student = records.find(
    r => r.rollNumber === roll
);

if (!student) {

    container.textContent = "Student record not found.";

} else {

    container.innerHTML = `
        <h2>${escapeHTML(student.name)}</h2>
        <p>Roll Number: ${escapeHTML(student.rollNumber)}</p>
        <p>Syllabus: ${escapeHTML(student.syllabus)}</p>

        <div class="details-grid">

            <div class="detail-stat">
                <p>Score</p>
                <h2>${student.score}/${student.totalQuestions}</h2>
            </div>

            <div class="detail-stat">
                <p>Percentage</p>
                <h2>${student.percentage}%</h2>
            </div>

            <div class="detail-stat">
                <p>Attempted</p>
                <h2>${student.attempted}</h2>
            </div>

            <div class="detail-stat">
                <p>Correct</p>
                <h2>${student.correct}</h2>
            </div>

            <div class="detail-stat">
                <p>Incorrect</p>
                <h2>${student.incorrect}</h2>
            </div>

            <div class="detail-stat">
                <p>Unattempted</p>
                <h2>${student.unattempted}</h2>
            </div>

        </div>
    `;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));
}
