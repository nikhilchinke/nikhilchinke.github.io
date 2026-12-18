
console.log("Welcome to Nikhil's Portfolio!");

document.addEventListener("DOMContentLoaded", function() {
    const links = document.querySelectorAll("nav a");

    links.forEach(function(link) {
        link.addEventListener("click", function() {
            console.log("Navigating to: " + link.textContent);
        });
    });
});
