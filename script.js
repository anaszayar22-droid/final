const searchInput = document.getElementById('search');

if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const term = e.target.value.toLowerCase().trim();
            const movies = document.querySelectorAll('.movie');

            if (term === '') {
                // Show all movies if search is empty
                movies.forEach(movie => {
                    movie.style.display = 'block';
                });
            } else {
                movies.forEach(movie => {
                    const title = movie.querySelector('h3').innerText.toLowerCase();
                    if (title.includes(term)) {
                        movie.style.display = 'block';
                    } else {
                        movie.style.display = 'none';
                    }
                });
            }
        }
    });
}

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Merci pour votre message ! Nous vous répondrons bientôt.');
        contactForm.reset();
    });
}