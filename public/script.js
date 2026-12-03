
document.addEventListener("DOMContentLoaded", () => {
    // =========================
    // Mobile Navigation
    // =========================
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            menuToggle.classList.toggle("active");
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");
            });
        });
    }

    // =========================
    // Portfolio Filtering
    // =========================
    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioItems = document.querySelectorAll(".portfolio-item");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter;

            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            portfolioItems.forEach(item => {
                const category = item.dataset.category;

                if (filter === "all" || filter === category) {
                    item.style.display = "";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });

    // =========================
    // Contact Form - Send Email
    // =========================
    const contactForm = document.getElementById("contact-form");
    const formNote = document.getElementById("form-note");

    if (contactForm) {
        contactForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const submitButton = contactForm.querySelector('[type="submit"]');
            const originalButtonText = submitButton
                ? submitButton.textContent
                : "Send Message";

            const formData = new FormData(contactForm);

            const data = {
                name: formData.get("name"),
                email: formData.get("email"),
                phone: formData.get("phone"),
                service: formData.get("service"),
                message: formData.get("message")
            };

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Sending...";
            }

            if (formNote) {
                formNote.textContent = "Sending your enquiry, please wait...";
                formNote.style.color = "";
            }

            try {
                const response = await fetch("/api/contact", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(data)
                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || "Failed to send message.");
                }

                if (formNote) {
                    formNote.textContent =
                        "Thank you! Your message has been sent successfully. We'll get back to you soon.";
                    formNote.style.color = "green";
                }

                contactForm.reset();

            } catch (error) {
                console.error("Form submission error:", error);

                if (formNote) {
                    formNote.textContent =
                        "Sorry, your message could not be sent. Please try again later.";
                    formNote.style.color = "red";
                }

            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = originalButtonText;
                }
            }
        });
    }

    // =========================
    // Direct WhatsApp Contact Link
    // (Separate from the silent contact form)
    // =========================
    const whatsappLink = document.getElementById("whatsapp-link");
    const whatsappNumber = "254729474243";

    if (whatsappLink) {
        whatsappLink.href = `https://wa.me/${whatsappNumber}`;
        whatsappLink.target = "_blank";
        whatsappLink.rel = "noopener noreferrer";
    }

    // =========================
    // Dynamic Copyright Year
    // =========================
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});
