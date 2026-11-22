
const adminForm = document.getElementById("adminForm");
const adminLogin = document.getElementById("adminLogin");
const dashboard = document.getElementById("dashboard");
const logoutBtn = document.getElementById("logoutBtn");

const studentTable = document.getElementById("studentTable");
const leaderboardContainer = document.getElementById("leaderboardContainer");
const searchStudent = document.getElementById("searchStudent");

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";

adminForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("adminUsername").value;
    const password = document.getElementById("adminPassword").value;

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        sessionStorage.setItem("adminLoggedIn", "true");
        showDashboard();
    } else {
        alert("Invalid username or password.");
    }
});

function showDashboard() {
    adminLogin.hidden = true;
    dashboard.hidden = false;

    loadDashboard();
}

logoutBtn.addEventListener("click", function() {
    sessionStorage.removeItem("adminLoggedIn");
    location.reload();
});

if (sessionStorage.getItem("adminLoggedIn") === "true") {
    showDashboard();
}

function getRecords() {
    return JSON.parse(localStorage.getItem("examRecords") || "[]");
}

function loadDashboard() {
    const records = getRecords();

    document.getElementById("totalStudents").textContent = records.length;
    document.getElementById("completedExams").textContent = records.length;

    const highest = records.length
        ? Math.max(...records.map(r => Number(r.score) || 0))
        : 0;

    document.getElementById("highestScore").textContent = highest;

    const average = records.length
        ? records.reduce((sum, r) => sum + (Number(r.score) || 0), 0) / records.length
        : 0;

    document.getElementById("averageScore").textContent =
        average.toFixed(2);

    renderLeaderboard(records);
    renderTable(records);
}

function renderLeaderboard(records) {
    leaderboardContainer.innerHTML = "";

    const top10 = [...records]
        .sort((a, b) => Number(b.score) - Number(a.score))
        .slice(0, 10);

    if (!top10.length) {
        leaderboardContainer.innerHTML =
            "<p>No student records available.</p>";
        return;
    }

    top10.forEach((student, index) => {

        const item = document.createElement("div");
        item.className = "leaderboard-item";
        item.style.animationDelay = `${index * 80}ms`;

        const rank = document.createElement("div");
        rank.className = "rank rank-" + (index + 1);
        rank.textContent = index + 1;

        const info = document.createElement("div");
        info.className = "leaderboard-info";

        const name = document.createElement("h3");
        name.textContent = student.name;

        const roll = document.createElement("p");
        roll.textContent = "Roll Number: " + student.rollNumber;

        info.append(name, roll);

        const score = document.createElement("div");
        score.className = "leaderboard-score";
        score.textContent = student.score + " / " + student.totalQuestions;

        item.append(rank, info, score);
        leaderboardContainer.appendChild(item);
    });
}

function renderTable(records) {
    studentTable.innerHTML = "";

    records.forEach((student, index) => {

        const tr = document.createElement("tr");

        const values = [
            index + 1,
            student.name,
            student.rollNumber,
            `${student.score}/${student.totalQuestions}`,
            student.percentage + "%",
            student.correct,
            student.incorrect,
            student.unattempted
        ];

        values.forEach(value => {
            const td = document.createElement("td");
            td.textContent = value;
            tr.appendChild(td);
        });

        const detailTd = document.createElement("td");

        const link = document.createElement("a");
        link.className = "details-btn";
        link.textContent = "View";
        link.href =
            "student-details.html?roll=" +
            encodeURIComponent(student.rollNumber);

        detailTd.appendChild(link);
        tr.appendChild(detailTd);

        studentTable.appendChild(tr);
    });
}

searchStudent.addEventListener("input", function() {

    const query = this.value.toLowerCase().trim();

    const records = getRecords();

    const filtered = records.filter(student =>
        student.name.toLowerCase().includes(query) ||
        student.rollNumber.toLowerCase().includes(query)
    );

    renderTable(filtered);
});
