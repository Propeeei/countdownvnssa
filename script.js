// =====================
// 🎯 Countdown
// =====================
// Countdown dikembalikan ke tanggal semula
const targetDate = new Date('2025-09-19T11:00:00');

function updateAndAnimate(element, newValue) {
  const currentValue = element.dataset.value;
  const newValueStr = String(newValue);

  if (currentValue === newValueStr) { return; }

  let digitWrapper = element.querySelector('.digit-wrapper');
  if (!digitWrapper) {
    digitWrapper = document.createElement('div');
    digitWrapper.className = 'digit-wrapper';
    element.innerHTML = '';
    element.appendChild(digitWrapper);
  }

  const newDigit = document.createElement('div');
  newDigit.textContent = newValueStr;

  if (currentValue === undefined) {
    digitWrapper.appendChild(newDigit);
  } else {
    const oldDigit = document.createElement('div');
    oldDigit.textContent = currentValue;
    digitWrapper.innerHTML = '';
    digitWrapper.appendChild(oldDigit);
    digitWrapper.appendChild(newDigit);
    digitWrapper.style.transform = 'translateY(0)';
    digitWrapper.offsetHeight; 
    digitWrapper.style.transition = 'transform 0.5s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
    digitWrapper.style.transform = 'translateY(-100%)';
    setTimeout(() => {
        digitWrapper.innerHTML = '';
        digitWrapper.appendChild(newDigit);
        digitWrapper.style.transition = 'none';
        digitWrapper.style.transform = 'translateY(0)';
    }, 500);
  }
  element.dataset.value = newValueStr;
}

// ===== FUNGSI KEJUTAN (DENGAN AUDIO) =====
function triggerSurprise() {
    const confettiCanvas = document.getElementById('confetti-canvas');
    const countdownBox = document.querySelector('.countdown-box');
    const voiceMessage = document.getElementById('voice-message');
    confettiCanvas.style.display = 'block';

    if (voiceMessage) {
        voiceMessage.play();
    }

    countdownBox.innerHTML = `<h2 class="celebration-message">Happy Special Day! 🎉</h2>`;

    const ctx = confettiCanvas.getContext('2d');
    const pieces = [];
    const numberOfPieces = 200;
    let lastTime = 0;

    function resizeCanvas() {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const colors = ['#FFAB91', '#FF8A65', '#C5E1A5', '#FFF8E1', '#8D6E63'];

    function createPiece() {
        const width = Math.random() * 12 + 8;
        const height = Math.random() * 12 + 8;
        return {
            x: Math.random() * confettiCanvas.width,
            y: -height,
            width, height,
            gravity: Math.random() * 0.5 + 0.5,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5,
            color: colors[Math.floor(Math.random() * colors.length)],
        };
    }

    for (let i = 0; i < numberOfPieces; i++) {
        pieces.push(createPiece());
    }

    function update(time) {
        const deltaTime = time - lastTime;
        lastTime = time;
        for (const piece of pieces) {
            piece.y += piece.gravity * (deltaTime / 10);
            piece.rotation += piece.rotationSpeed * (deltaTime / 100);
            if (piece.y > confettiCanvas.height) {
                Object.assign(piece, createPiece(), { y: -piece.height });
            }
        }
    }

    function draw() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        for (const piece of pieces) {
            ctx.save();
            ctx.translate(piece.x + piece.width / 2, piece.y + piece.height / 2);
            ctx.rotate(piece.rotation * Math.PI / 180);
            ctx.fillStyle = piece.color;
            ctx.fillRect(-piece.width / 2, -piece.height / 2, piece.width, piece.height);
            ctx.restore();
        }
    }

    function loop(time) {
        update(time);
        draw();
        requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
}


function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    document.getElementById("countdown").style.display = 'none';
    triggerSurprise();
    if(countdownInterval) clearInterval(countdownInterval);
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  updateAndAnimate(document.getElementById("days"), days);
  updateAndAnimate(document.getElementById("hours"), hours);
  updateAndAnimate(document.getElementById("minutes"), minutes);
  updateAndAnimate(document.getElementById("seconds"), seconds);
}

const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();


// =====================
// 💬 LOGIKA SLIDER, 👀 ANIMASI SCROLL, & 🖱️ KLIK FOTO
// =====================
document.addEventListener('DOMContentLoaded', () => {
    // ---- Bagian Slider ----
    const slidesContainer = document.querySelector('.slides-container');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;
    const totalSlides = slides.length;

    function showSlide(index) {
        const offset = index * -100;
        slidesContainer.style.transform = `translateX(${offset}%)`;
    }

    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(currentSlide);
    });

    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    });

    showSlide(currentSlide);

    // ---- Animasi Scroll Dinamis ----
    let lastScrollY = window.scrollY;
    document.body.dataset.scrollDirection = 'down';

    window.addEventListener('scroll', () => {
        if (window.scrollY > lastScrollY) {
            document.body.dataset.scrollDirection = 'down';
        } else {
            document.body.dataset.scrollDirection = 'up';
        }
        lastScrollY = window.scrollY;
    }, { passive: true });

    const timelineItemsObserver = document.querySelectorAll('.timeline-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const direction = document.body.dataset.scrollDirection;
                if (direction === 'up') {
                    entry.target.classList.add('no-bounce');
                } else {
                    entry.target.classList.remove('no-bounce');
                }
                entry.target.classList.add('is-visible');
            } else {
                entry.target.classList.remove('is-visible');
            }
        });
    }, {
        threshold: 0.2
    });

    timelineItemsObserver.forEach(item => {
        observer.observe(item);
    });

    // ---- Logika Klik untuk Reveal Foto ----
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('revealed');
        });
    });
});


// =====================
// ❤️ Love animation ketika klik
// =====================
document.addEventListener("click", (e) => {
  if (e.target.closest('.countdown-box') || e.target.closest('.message-slider') || e.target.closest('.timeline-item')) return;
  const heart = document.createElement("div");
  heart.className = "love";
  heart.textContent = "❤️";
  document.body.appendChild(heart);
  heart.style.left = e.pageX + "px";
  heart.style.top = e.pageY + "px";
  setTimeout(() => heart.remove(), 1000);
});

// =====================
// ✨ BACKGROUND: FLOATING BUBBLES
// =====================
(function initAnimatedBackground() {
  const canvas = document.getElementById("bubbles");
  if (!canvas || !canvas.getContext) return;

  const ctx = canvas.getContext("2d");
  let width, height;
  
  const bubbles = [];
  const bubbleColors = ['rgba(255, 171, 145, 0.5)', 'rgba(197, 225, 165, 0.5)', 'rgba(255, 204, 188, 0.5)'];

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  }
  
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function addBubble() {
    const radius = Math.random() * 20 + 10;
    const x = Math.random() * width;
    const y = height + radius;
    const speedY = Math.random() * 2 + 1;
    const color = bubbleColors[Math.floor(Math.random() * bubbleColors.length)];
    bubbles.push({ x, y, radius, speedY, color });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = bubbles.length - 1; i >= 0; i--) {
      const bubble = bubbles[i];
      
      bubble.y -= bubble.speedY;

      ctx.beginPath();
      ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
      ctx.fillStyle = bubble.color;
      ctx.fill();

      if (bubble.y < -bubble.radius) {
        bubbles.splice(i, 1);
      }
    }
    
    if (bubbles.length < 25 && Math.random() < 0.1) {
      addBubble();
    }

    requestAnimationFrame(animate);
  }

  animate();
})();