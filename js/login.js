
document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const roll = document.getElementById("rollNumber").value.trim();

    if (!name || !roll) {
        alert("Name aur Roll Number enter karein.");
        return;
    }

    // Check whether the same roll number already has a completed result
    const records = JSON.parse(localStorage.getItem("examRecords") || "[]");

    const alreadySubmitted = records.some(
        student => student.rollNumber.toLowerCase() === roll.toLowerCase()
    );

    if (alreadySubmitted) {
        alert("Is roll number se exam submit ho chuka hai.");
        return;
    }

    // Student session
    const student = {
        name: name,
        rollNumber: roll,
        syllabus: "IT Tools",
        startTime: Date.now()
    };

    localStorage.setItem("currentStudent", JSON.stringify(student));

    // Start fresh exam state
    localStorage.removeItem("examAnswers");
    localStorage.removeItem("examStartTime");

    window.location.href = "exam.html";
});
