document.addEventListener('DOMContentLoaded', () => {
    // A mock database of kitchen information
    const kitchens = {
        'urban-loft': {
            name: 'The Urban Loft',
            description: 'Sleek, modern design with state-of-the-art appliances and a city view.',
            location: 'Downtown Chicago',
            price: '$60 / hour',
            image: 'https://images.unsplash.com/photo-1549724102-1c255760824b?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        'cozy-retreat': {
            name: 'The Cozy Retreat',
            description: 'A warm, inviting kitchen with a fireplace. Perfect for a cozy night in.',
            location: 'Denver Suburbs',
            price: '$45 / hour',
            image: 'https://images.unsplash.com/photo-1627953257850-2c71329665d9?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8fDB8fHx8fA%3D%3D'
        },
        'chefs-dream': {
            name: 'The Chef\'s Dream',
            description: 'A professional-grade kitchen with top-of-the-line equipment and a wine cellar.',
            location: 'Beverly Hills',
            price: '$120 / hour',
            image: 'https://images.unsplash.com/photo-1563235332-9c3629e3a6c0?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        'city-view': {
            name: 'The City View',
            description: 'An open, sunlit space with incredible views and a minimalist design.',
            location: 'New York City',
            price: '$75 / hour',
            image: 'https://images.unsplash.com/photo-1599819958043-34e8d2e82110?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        'family-kitchen': {
            name: 'The Family Kitchen',
            description: 'A large, traditional kitchen with a giant island, perfect for a group.',
            location: 'Austin, Texas',
            price: '$50 / hour',
            image: 'https://images.unsplash.com/photo-1615560410403-1620253457a1?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        'minimalist-suite': {
            name: 'The Minimalist Suite',
            description: 'A clean, bright space with elegant marble countertops and high-end finishes.',
            location: 'Los Angeles',
            price: '$95 / hour',
            image: 'https://images.unsplash.com/photo-1616782531061-f3b7f14b31a8?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        }
    };

    // Get the kitchen ID from the URL
    const urlParams = new URLSearchParams(window.location.search);
    const kitchenId = urlParams.get('id');
    const kitchenData = kitchens[kitchenId];

    // If a valid kitchen is found, populate the page
    if (kitchenData) {
        document.title = `Book ${kitchenData.name} | The Social Kitchen`;
        document.getElementById('kitchen-name').textContent = kitchenData.name;
        document.getElementById('kitchen-description').textContent = kitchenData.description;
        document.getElementById('kitchen-location').textContent = kitchenData.location;
        document.getElementById('kitchen-price').textContent = kitchenData.price;
        document.getElementById('kitchen-image').src = kitchenData.image;
    } else {
        // Handle case where kitchen ID is invalid or missing
        document.querySelector('.kitchen-details-container').innerHTML = '<h2>Kitchen not found.</h2><p>Please go back to the <a href="kitchens.html">kitchens page</a> to select a valid kitchen.</p>';
    }

    // Form submission logic
    const form = document.getElementById('booking-form');
    const messageDiv = document.getElementById('booking-message');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!form.checkValidity()) {
            messageDiv.textContent = 'Please fill out all required fields.';
            messageDiv.classList.remove('hidden');
            messageDiv.classList.add('error');
            return;
        }

        setTimeout(() => {
            messageDiv.textContent = 'Booking Confirmed! Your request has been sent to the host.';
            messageDiv.classList.remove('hidden');
            messageDiv.classList.add('success');
            form.reset();
        }, 1000);
    });
});