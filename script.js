const glow = document.querySelector('.cursor-glow');

let targetX = window.innerWidth / 2;
let targetY = window.innerHeight / 2;
let currentX = targetX;
let currentY = targetY;
let isInside = false;

function showGlow(x, y) {
    targetX = x;
    targetY = y;
    if (!isInside) {
        currentX = x;
        currentY = y;
        isInside = true;
    }
    if (glow) glow.style.opacity = '1';
}

function hideGlow() {
    isInside = false;
    if (glow) glow.style.opacity = '0';
}

document.addEventListener('mousemove', (e) => {
    showGlow(e.clientX, e.clientY);
});

document.addEventListener('mouseleave', hideGlow);

document.addEventListener('mouseout', (e) => {
    if (!e.relatedTarget && !e.toElement) {
        hideGlow();
    }
});

window.addEventListener('blur', hideGlow);

function animateGlow() {
    const speed = 0.14;
    currentX += (targetX - currentX) * speed;
    currentY += (targetY - currentY) * speed;

    document.documentElement.style.setProperty('--mx', `${currentX}px`);
    document.documentElement.style.setProperty('--my', `${currentY}px`);

    requestAnimationFrame(animateGlow);
}

animateGlow();
const themeButtons = document.querySelectorAll('.theme-btn');

function applyTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('selectedTheme', theme);

    themeButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.theme === theme);
    });
}

const savedTheme = localStorage.getItem('selectedTheme') || 'ocean';
applyTheme(savedTheme);

themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        applyTheme(btn.dataset.theme);
    });
});
const learnMoreBtn = document.getElementById('learnMoreBtn');
const learnMoreModal = document.getElementById('learnMoreModal');
const closeModalBtn = document.getElementById('closeModalBtn');

if (learnMoreBtn && learnMoreModal && closeModalBtn) {
    function openModal() {
        learnMoreModal.classList.add('open');
        learnMoreModal.setAttribute('aria-hidden', 'false');
    }

    function closeModal() {
        learnMoreModal.classList.remove('open');
        learnMoreModal.setAttribute('aria-hidden', 'true');
    }

    learnMoreBtn.addEventListener('click', openModal);
    closeModalBtn.addEventListener('click', closeModal);

    learnMoreModal.addEventListener('click', (e) => {
        if (e.target === learnMoreModal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && learnMoreModal.classList.contains('open')) {
            closeModal();
        }
    });
}
document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('a[href]');

    links.forEach((link) => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            if (
                !href ||
                href.startsWith('#') ||
                href.startsWith('mailto:') ||
                href.startsWith('tel:') ||
                link.target === '_blank' ||
                e.ctrlKey ||
                e.metaKey ||
                e.shiftKey ||
                e.altKey
            ) {
                return;
            }

            e.preventDefault();
            document.body.classList.add('page-leaving');

            setTimeout(() => {
                window.location.href = href;
            }, 180);
        });
    });

    window.addEventListener('pageshow', () => {
        document.body.classList.remove('page-leaving');
    });
});
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (formStatus) formStatus.textContent = 'Sending...';

    const formData = new FormData(contactForm);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        if (formStatus) formStatus.textContent = 'Message sent successfully!';
        contactForm.reset();
      } else {
        if (formStatus) formStatus.textContent = data.message || 'Failed to send message.';
      }
    } catch (err) {
      if (formStatus) formStatus.textContent = 'Network error. Please try again.';
    }
  });
}
