
const result = JSON.parse(
    localStorage.getItem("currentResult") || "null"
);

if (!result) {
    alert("Result available nahi hai.");
    window.location.href = "index.html";
} else {

    document.getElementById("resultName").textContent =
        result.name;

    document.getElementById("resultRoll").textContent =
        "Roll Number: " + result.rollNumber;

    document.getElementById("score").textContent =
        result.score + " / " + result.totalQuestions;

    document.getElementById("percentage").textContent =
        result.percentage + "%";

    document.getElementById("correct").textContent =
        result.correct;

    document.getElementById("incorrect").textContent =
        result.incorrect;

    document.getElementById("unattempted").textContent =
        result.unattempted;

    document.getElementById("attempted").textContent =
        result.attempted;
}
