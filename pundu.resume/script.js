// Welcome message
function welcome() {
    alert("Welcome to Pundalik's website!");
}

// Contact form submission
function sendMessage(event) {
    event.preventDefault();

    alert("Thank you! Your message has been submitted.");

    document.querySelector("form").reset();
}