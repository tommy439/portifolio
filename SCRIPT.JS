document.addEventListener("DOMContentLoaded", function () {

    emailjs.init({
        publicKey: "uLAPlPKEshIT33z6D",
    });

    // Contact Form
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        emailjs.send("service_v3yiagf", "template_n6qtue9", {
            from_name: document.getElementById("name").value,
            from_email: document.getElementById("email").value,
            subject: document.getElementById("subject").value,
            message: document.getElementById("message").value
        })
        .then(function () {
            alert("✅ Message sent successfully!");
            contactForm.reset();
        })
        .catch(function (error) {
            alert("❌ Failed to send message.");
            console.error(error);
        });
    });

    // Mobile Menu
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.querySelector(".nav-links");

    menuBtn.addEventListener("click", function () {
        console.log("clicked");
        navLinks.classList.toggle("active");
    });

    // Close menu after clicking a link
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
        });
    });

});