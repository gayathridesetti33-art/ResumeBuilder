function generateResume() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let education = document.getElementById("education").value;
    let skills = document.getElementById("skills").value;
    let projects = document.getElementById("projects").value;

    document.getElementById("resume").innerHTML =
        "<h2>" + name + "</h2>" +
        "<p>Email: " + email + "</p>" +
        "<p>Phone: " + phone + "</p>" +
        "<p>Education: " + education + "</p>" +
        "<p>Skills: " + skills + "</p>" +
        "<p>Projects: " + projects + "</p>";
}