document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const message = document.getElementById('message');
    const buttonsContainer = document.querySelector('.buttons');
    const backgroundHearts = document.querySelector('.background-hearts');

    // Create floating hearts
    function createHearts() {
        for (let i = 0; i < 20; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.animationDuration = Math.random() * 3 + 3 + "s";
            heart.style.opacity = Math.random();
            heart.style.backgroundColor = `rgba(255, 255, 255, ${Math.random() * 0.5 + 0.3})`;
            backgroundHearts.appendChild(heart);
        }
    }
    createHearts();

    // No button logic - make it run away
    noBtn.addEventListener('mouseover', () => {
        const containerRect = document.querySelector('.card').getBoundingClientRect();
        const btnRect = noBtn.getBoundingClientRect();
        
        let newX = Math.random() * (containerRect.width - btnRect.width);
        let newY = Math.random() * (containerRect.height - btnRect.height);

        // Ensure it doesn't just stay in the exact same spot mostly
        // Simplified approach: just random absolute positioning within the card would be chaotic but effective
        // But to keep it usable, let's use fixed position relative to viewport or transform
        
        // Let's use simple absolute positioning within the card context if possible, or fixed for chaos.
        // Actually, changing position to absolute on hover might click-block so let's pre-set it if not already.
        
        // Easier way: simply translate the button
        const maxX = window.innerWidth - btnRect.width - 50;
        const maxY = window.innerHeight - btnRect.height - 50;
        
        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);

        noBtn.style.position = 'fixed';
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
    });

    // Yes button logic - confetti time!
    yesBtn.addEventListener('click', () => {
        // Fire confetti
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff4d6d', '#ff8fa3', '#ffe5ec']
        });

        // Loop confetti for a bit
        let duration = 5 * 1000;
        let animationEnd = Date.now() + duration;
        let skew = 1;

        function random(min, max) {
            return Math.random() * (max - min) + min;
        }

        (function frame() {
            let timeLeft = animationEnd - Date.now();
            let ticks = Math.max(200, 500 * (timeLeft / duration));
            
            skew = Math.max(0.8, skew - 0.001);

            confetti({
                particleCount: 1,
                startVelocity: 0,
                ticks: ticks,
                origin: {
                    x: Math.random(),
                    // since particles fall down, skew start toward the top
                    y: (Math.random() * skew) - 0.2
                },
                colors: ['#ff4d6d', '#ffffff'],
                shapes: ['circle'],
                gravity: random(0.4, 0.6),
                scalar: random(0.8, 1.4),
                drift: random(-0.4, 0.4)
            });

            if (timeLeft > 0) {
                requestAnimationFrame(frame);
            }
        }());

        // Hide buttons and show message
        buttonsContainer.style.display = 'none';
        message.classList.remove('hidden');
        message.style.display = 'block';
        
        // Fade in message
        setTimeout(() => {
            message.style.opacity = '1';
        }, 100);
    });
});
