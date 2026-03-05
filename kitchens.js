document.addEventListener('DOMContentLoaded', () => {
    // Scroll-in animation for the kitchen cards
    const cards = document.querySelectorAll('.kitchen-card');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    cards.forEach(card => {
        card.classList.add('hidden');
        observer.observe(card);
    });

    // Dummy filter functionality
    const filterButtons = document.querySelectorAll('.filter-button');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove 'active' class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add 'active' class to the clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            console.log(`Filtering for category: ${filterValue}`);
            
            // In a real website, this is where you would call a function
            // to actually filter or re-render the kitchens based on the value.
            // For now, it just logs to the console.
            
            // This is a simple visual demonstration of filtering:
            cards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block'; // Or 'flex', depending on parent container
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
});