var user = JSON.parse(sessionStorage.getItem("loggedInUser"));

if (user == null || user.role !== "instructor") {
    window.location.href = "sign in.html";
}



var instructor = {
    id:"INS-2026-007",
    name:"Dr. Ahmed Hassan",
    email:"ahmed.hassan@email.com",
    phone:"+20 100 123 4567",
    password:"MyPass@123"
};

var courses = [
    { id: 1, name: "Database Fundamentals", department: "Computer Science", students: 42 },
    { id: 2, name: "Web Development", department: "Computer Science", students: 38 },
    { id: 3, name: "Programming Fundamentals", department: "Computer Science", students: 55 }
];

var generated = 0;

function getElement(id) {
    return document.getElementById(id);
}

// Profile Data
var cleanName = instructor.name.replace(/^(Dr|Eng|Prof)\.?\s+/i, "");
var nameParts = cleanName.split(" ");
var initials = nameParts[0][0];

if (nameParts.length > 1) {
    initials = initials + nameParts[1][0];
}

getElement("firstName").textContent = nameParts[0];
getElement("initials").textContent = initials.toUpperCase();
getElement("name").textContent = instructor.name;
getElement("id").textContent = instructor.id;
getElement("email").textContent = instructor.email;
getElement("phone").textContent = instructor.phone;

// Password
var shown = false;

function renderPassword() {
    if (shown == true) {
        getElement("pw").textContent = instructor.password;
        getElement("pwBtn").textContent = "Hide";
    } else {
        getElement("pw").textContent = "•".repeat(instructor.password.length);
        getElement("pwBtn").textContent = "Show";
    }
}

getElement("pwBtn").onclick = function() {
    shown = !shown;
    renderPassword();
};

renderPassword();


getElement("cCount").textContent = courses.length;

var totalStudents = 0;

for (var i = 0; i < courses.length; i++) {
    totalStudents = totalStudents + courses[i].students;
}

getElement("sCount").textContent = totalStudents;

var list = getElement("courses");

function createCourseRow(course) {

    var row = document.createElement("div");
    row.className = "course";

    var info = document.createElement("div");

    var tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = "Active";

    var title = document.createElement("h3");
    title.textContent = course.name;

    var details = document.createElement("p");
    details.textContent = course.department + " - " + course.students + " students";

    info.appendChild(tag);
    info.appendChild(title);
    info.appendChild(details);

    var btn = document.createElement("button");
    btn.className = "btn";
    btn.type = "button";
    btn.textContent = "Generate Exam";

    btn.onclick = function() {
        generateExam(course, btn);
    };

    row.appendChild(info);
    row.appendChild(btn);

    return row;
}

for (var i = 0; i < courses.length; i++) {
    list.appendChild(createCourseRow(courses[i]));
}


function generateExam(course, btn) {

    btn.disabled = true;
    btn.textContent = "Generating...";


    setTimeout(function() {

        generated++;

        getElement("eCount").textContent = generated;

        btn.disabled = false;
        btn.textContent = "Generate Exam";

        showToast('Exam for "' + course.name + '" was generated.');

    }, 900);
}


function showToast(msg) {

    var toast = getElement("toast");

    toast.textContent = msg;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(function() {
        toast.classList.remove("show");
    }, 3000);
}


getElement("logout").onclick = function() {
    sessionStorage.removeItem("loggedInUser");
};
