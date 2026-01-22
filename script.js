document.addEventListener('DOMContentLoaded', () => {
    
    // Search Button Click Interaction
    const searchBtn = document.getElementById('searchBtn');
    searchBtn.addEventListener('click', () => {
        const query = prompt("What are you looking for?");
        if (query) {
            alert(`Searching for: ${query}`);
        }
    });

    // Form Placeholder Handling
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Thank you! Your message has been sent.");
        contactForm.reset();
    });

    // Simple console log to verify JS is running
    console.log("AI Frontend Project loaded successfully.");
});