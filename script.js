function toggleMenu() {
    document.getElementById("navLinks")
        .classList.toggle("active");
}

// Contact Form
document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name && email && message) {
        document.getElementById("response").innerText =
            "Thank you, " + name + "! Your message is ready.";

        this.reset();
    }
});