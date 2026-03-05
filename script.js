document.addEventListener('DOMContentLoaded', () => {

    // --- Simple Scroll-Fade Animation ---
    // This makes the sections fade in as the user scrolls down the page.
    const sections = document.querySelectorAll('.section-container');

    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of the section is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.classList.remove('hidden');
                observer.unobserve(entry.target); // Stop observing once it's visible
            }8
        });
    }, observerOptions);

    sections.forEach(section => {
        section.classList.add('hidden');
        observer.observe(section);
    });

    // --- Disclaimer on Functionality ---
    // This is a front-end template only.
    // A full website would require a robust backend to handle:
    // - User authentication (login/signup)
    // - A booking system and calendar management
    // - Secure payment processing
    // - A database to store kitchen and user data
    // - Forms to allow owners to list their kitchens
    
    console.log('The Social Kitchen front-end template loaded successfully!');
});