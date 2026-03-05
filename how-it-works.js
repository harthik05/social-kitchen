document.addEventListener('DOMContentLoaded', () => {
    // Select all the step sections
    const stepSections = document.querySelectorAll('.step-section');

    // Create an Intersection Observer
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.classList.remove('hidden');
                // Stop observing once the element is visible
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of the section is visible
    });

    // Observe each step section
    stepSections.forEach(section => {
        observer.observe(section);
    });
});