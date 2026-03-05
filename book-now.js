document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('booking-form');
    const messageDiv = document.getElementById('booking-message');
    
    // Update booking summary in real-time
    const dateInput = document.getElementById('date-select');
    const timeSelect = document.getElementById('time-select');
    const guestsInput = document.getElementById('guests');
    
    const summaryDate = document.getElementById('summary-date');
    const summaryTime = document.getElementById('summary-time');
    const summaryGuests = document.getElementById('summary-guests');

    dateInput.addEventListener('change', () => {
        summaryDate.textContent = dateInput.value || 'Not Selected';
    });
    timeSelect.addEventListener('change', () => {
        summaryTime.textContent = timeSelect.options[timeSelect.selectedIndex].text || 'Not Selected';
    });
    guestsInput.addEventListener('input', () => {
        summaryGuests.textContent = guestsInput.value || '1';
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Check if all required fields are filled
        if (!form.checkValidity()) {
            messageDiv.textContent = 'Please fill out all required fields.';
            messageDiv.classList.add('error');
            messageDiv.classList.remove('hidden');
            return;
        }

        // Simulate a successful booking
        setTimeout(() => {
            messageDiv.textContent = 'Booking Confirmed! You will receive an email shortly.';
            messageDiv.classList.add('success');
            messageDiv.classList.remove('hidden');
            form.reset();
        }, 1000);
    });
});