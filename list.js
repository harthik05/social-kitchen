document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('host-form');
    const messageDiv = document.getElementById('form-message');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent the default form submission

        // Clear previous messages
        messageDiv.classList.add('hidden');
        messageDiv.classList.remove('success', 'error');

        // Simple validation check
        const fullName = document.getElementById('full-name').value;
        const email = document.getElementById('email').value;
        const address = document.getElementById('address').value;
        const description = document.getElementById('description').value;
        const price = document.getElementById('price').value;
        const photos = document.getElementById('photos').files;

        if (!fullName || !email || !address || !description || !price || photos.length === 0) {
            messageDiv.textContent = 'Please fill out all required fields.';
            messageDiv.classList.remove('hidden');
            messageDiv.classList.add('error');
            return;
        }

        // Simulating a successful submission
        // In a real application, you would send this data to a server here.
        setTimeout(() => {
            messageDiv.textContent = 'Thank you! Your listing has been submitted for review.';
            messageDiv.classList.remove('hidden');
            messageDiv.classList.add('success');
            form.reset(); // Clear the form fields
        }, 1000);
    });
});