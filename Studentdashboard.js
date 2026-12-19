var user = JSON.parse(sessionStorage.getItem("loggedInUser"));

if (user == null || user.role !== "student") {
    window.location.href = "Sign in.html";
}
// Student Data
const student = {
    name: "Rana Ahmed",
    id: "ST-2026-014",
    email: "rana@email.com",
    phone: "+20 100 123 4567",
    department: "Computer Science"
};


// Courses Data
const courses = [
    {
        id: 1,
        name: "Database Fundamentals",
        instructor: "Dr. Ahmed Hassan",
        status: "In Progress",
        exam: {
            name: "Database Midterm Exam",
            duration: "45 Minutes"
        }
    },

    {
        id: 2,
        name: "Web Development",
        instructor: "Eng. Mariam Ali",
        status: "In Progress",
        exam: {
            name: "HTML & CSS Exam",
            duration: "30 Minutes"
        }
    },

    {
        id: 3,
        name: "Programming Fundamentals",
        instructor: "Dr. Omar Samy",
        status: "Completed",
        exam: null
    }
];


// Display Courses
const coursesContainer = document.getElementById("coursesContainer");

courses.forEach(function(course) {

    coursesContainer.innerHTML += `
        <div class="course-card">

            <span class="status">${course.status}</span>

            <h3>${course.name}</h3>

            <p>Instructor: ${course.instructor}</p>

        </div>
    `;

});


// Get Available Exams
const availableExams = courses.filter(function(course) {
    return course.exam !== null;
});


// Display Exams
const examsContainer = document.getElementById("examsContainer");

availableExams.forEach(function(course) {

    examsContainer.innerHTML += `
        <div class="exam-card">

            <div>
                <h3>${course.exam.name}</h3>

                <p>
                    ${course.name} -
                    ${course.exam.duration}
                </p>
            </div>

            <button onclick="startExam(${course.id})">
                Start Exam
            </button>

        </div>
    `;

});


// Display Statistics
document.getElementById("courseCount").textContent = courses.length;

document.getElementById("examCount").textContent = availableExams.length;

document.getElementById("completedCount").textContent =
    courses.filter(function(course) {
        return course.status === "Completed";
    }).length;


// Start Exam
function startExam(courseId) {

    const course = courses.find(function(course) {
        return course.id === courseId;
    });

    document.getElementById("examTitle").textContent =
        course.exam.name;

    document.getElementById("examDetails").textContent =
        course.name + " - " + course.exam.duration;

    document.getElementById("examModal").style.display = "flex";

}


// Close Exam
document.getElementById("closeExam").onclick = function() {

    document.getElementById("examModal").style.display = "none";

};
