// Create floating hearts
function createHearts() {
  const heartsContainer = document.querySelector('.hearts');
  const hearts = ['❤️', '💕', '💖', '💗', '💝'];
  
  setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
    heart.style.fontSize = (Math.random() * 1 + 1.5) + 'rem';
    
    heartsContainer.appendChild(heart);
    
    setTimeout(() => heart.remove(), 7000);
  }, 300);
}

// Smooth scroll to section
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  section.scrollIntoView({ behavior: 'smooth' });
}

// Show response when clicking Yes/No
function showResponse(answer) {
  const responseEl = document.getElementById('response');
  
  if (answer === 'yes') {
    responseEl.innerHTML = '🎉 YES! You made me the happiest! 💕';
    responseEl.style.color = '#f5576c';
    createConfetti();
  } else {
    responseEl.innerHTML = '😊 No worries! I still value you lots! 💙';
    responseEl.style.color = '#a8edea';
  }
}

// Move the "No" button away when hovered
function moveNo() {
  const noBtn = document.getElementById('noBtn');
  const x = Math.random() * (window.innerWidth - 150);
  const y = Math.random() * (window.innerHeight - 50);
  
  noBtn.style.position = 'fixed';
  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';
}

// Confetti effect for celebration
function createConfetti() {
  const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#fed6e3'];
  
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.top = '-10px';
    confetti.style.borderRadius = '50%';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '999';
    
    const duration = Math.random() * 2 + 2;
    const xMove = (Math.random() - 0.5) * 300;
    
    confetti.animate([
      {
        transform: `translate(0, 0) rotate(0deg)`,
        opacity: 1
      },
      {
        transform: `translate(${xMove}px, ${window.innerHeight + 10}px) rotate(360deg)`,
        opacity: 0
      }
    ], {
      duration: duration * 1000,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    document.body.appendChild(confetti);
    
    setTimeout(() => confetti.remove(), duration * 1000);
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  createHearts();
});