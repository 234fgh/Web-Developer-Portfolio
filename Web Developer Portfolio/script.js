// Project Buttons Interactivity
const projectButtons = document.querySelectorAll(".project-btn");

projectButtons.forEach(button => {
    button.addEventListener("click", () => {
        alert(`You clicked to view the project: ${button.dataset.title}`);
    });
});

// Contact Form Submission
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    alert(`Thank you, ${name}! Your message has been received.`);
    contactForm.reset();
});
