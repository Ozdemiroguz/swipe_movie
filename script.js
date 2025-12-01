// SwipeMovie - Coming Soon Page Scripts

document.addEventListener('DOMContentLoaded', () => {
    // Notify Form Handler
    const notifyForm = document.getElementById('notifyForm');

    if (notifyForm) {
        notifyForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const input = notifyForm.querySelector('input');
            const button = notifyForm.querySelector('button');
            const email = input.value;

            // Simple validation
            if (email && email.includes('@')) {
                // Success state
                notifyForm.classList.add('success');
                button.textContent = 'Subscribed!';
                input.value = '';
                input.placeholder = 'Thank you!';
                input.disabled = true;
                button.disabled = true;

                // Store in localStorage (for demo)
                const subscribers = JSON.parse(localStorage.getItem('swipemovie_subscribers') || '[]');
                subscribers.push({ email, date: new Date().toISOString() });
                localStorage.setItem('swipemovie_subscribers', JSON.stringify(subscribers));

                // Reset after 3 seconds
                setTimeout(() => {
                    notifyForm.classList.remove('success');
                    button.textContent = 'Notify Me';
                    input.placeholder = 'Enter your email';
                    input.disabled = false;
                    button.disabled = false;
                }, 3000);
            }
        });
    }

    // Floating cards random rotation
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach((card, index) => {
        const rotation = (Math.random() - 0.5) * 30;
        card.style.setProperty('--rotation', `${rotation}deg`);
    });

    // Parallax effect on mouse move
    document.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        const moveX = (clientX - centerX) / 50;
        const moveY = (clientY - centerY) / 50;

        floatingCards.forEach((card, index) => {
            const speed = (index + 1) * 0.5;
            card.style.transform = `translate(${moveX * speed}px, ${moveY * speed}px) rotate(${card.style.getPropertyValue('--rotation')})`;
        });
    });

    // Add subtle gradient follow on content
    const content = document.querySelector('.content');
    if (content) {
        document.addEventListener('mousemove', (e) => {
            const rect = content.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            content.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(229, 9, 20, 0.03), transparent 50%)`;
        });
    }
});
