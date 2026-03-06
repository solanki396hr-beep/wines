document.addEventListener('DOMContentLoaded', () => {
    // Parallax effect on mouse move
    const heroVisual = document.querySelector('.hero-visual');

    document.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 40;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 40;

        if (heroVisual) {
            heroVisual.style.transform = `translate(${xAxis}px, ${yAxis}px)`;
        }
    });

    // Particle/Dust effect
    const particleContainer = document.getElementById('particle-container');
    const particleCount = 60;

    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 4 + 1;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.top = `${Math.random() * 100}vh`;
        
        // Random style classes for dust vs bubbles
        particle.style.background = Math.random() > 0.5 ? 'rgba(212, 175, 55, 0.4)' : 'rgba(255, 255, 255, 0.15)';
        particle.style.borderRadius = '50%';
        particle.style.position = 'absolute';
        particle.style.filter = `blur(${Math.random() * 2}px)`;
        
        // Animation
        const duration = Math.random() * 25 + 15;
        particle.style.animation = `floatUp ${duration}s linear infinite`;
        particle.style.animationDelay = `-${Math.random() * 20}s`; // Negative delay so they are on screen immediately
        
        particleContainer.appendChild(particle);
    }
});
