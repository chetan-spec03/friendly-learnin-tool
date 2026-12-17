
function changeLanguage(language) {
    alert("You selected: " + language);
}

function selectClass() {
    const selectedClass = document.getElementById("classSelect").value;

    if (selectedClass === "") {
        alert("Please select your class!");
    } else {
        alert("Welcome to " + selectedClass + "!");
    }
}

function openSubject(subject) {
    const selectedClass = document.getElementById("classSelect").value;

    if (selectedClass === "") {
        alert("Please select your class first!");
    } else {
        alert("Opening " + subject + " for " + selectedClass);
    }
}

function openRole(role) {
    alert("Welcome to the " + role + " section!");
}
