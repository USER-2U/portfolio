document.addEventListener('click', async (e) => {
    const link = e.target.closest('a[download]');
    if (!link || link.dataset.cvDownloading === '1') return;

    const href = link.getAttribute('href');
    if (!href || href.startsWith('blob:')) return;

    // Standard download attribute works best over HTTP(S) (Live Server or deployed host)
    if (!window.location.protocol.startsWith('http')) return;

    e.preventDefault();
    e.stopImmediatePropagation();

    const filename = link.getAttribute('download') || 'Yared-Fasil-CV.pdf';

    try {
        const res = await fetch(href, { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(
            new Blob([blob], { type: 'application/octet-stream' })
        );

        const tempLink = document.createElement('a');
        tempLink.href = blobUrl;
        tempLink.download = filename;
        tempLink.rel = 'noopener';
        tempLink.dataset.cvDownloading = '1';
        document.body.appendChild(tempLink);
        tempLink.click();
        tempLink.remove();

        setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
    } catch (err) {
        console.error('CV download failed:', err);
        window.open(href, '_blank', 'noopener');
    }
}, true);

// =====================================
// 1. PROJECT FILTERING (OPTIONAL LEGACY)
// =====================================

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

if (filterButtons.length && projectCards.length) {
    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const selectedFilter = button.getAttribute('data-filter');

            filterButtons.forEach((btn) => {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });

            button.classList.add('active');
            button.setAttribute('aria-pressed', 'true');

            projectCards.forEach((card) => {
                const category = card.getAttribute('data-category');
                const matches = selectedFilter === 'all' || selectedFilter === category;
                card.style.display = matches ? 'block' : 'none';
            });
        });
    });
}

// =====================================
// 2. CONTACT FORM SUBMISSION (FORMSPREE)
// =====================================

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        const name = nameInput ? nameInput.value.trim() : '';
        const email = emailInput ? emailInput.value.trim() : '';
        const message = messageInput ? messageInput.value.trim() : '';

        if (!name || !email || !message) {
            formStatus.textContent = 'Please fill in all fields.';
            return;
        }

        if (submitBtn) submitBtn.disabled = true;
        formStatus.textContent = 'Sending...';

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: {
                    Accept: 'application/json'
                }
            });

            if (response.ok) {
                formStatus.textContent = `Thank you, ${name}! Your message has been sent.`;
                contactForm.reset();
            } else {
                formStatus.textContent = 'Oops! There was a problem sending your message. Please try again.';
            }
        } catch (error) {
            formStatus.textContent = 'Network error. Please check your connection and try again.';
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    });
}
// =====================================
// 3. PROJECT CARD DETAILS TOGGLE
// =====================================

document.querySelectorAll('.project-toggle-btn').forEach((btn) => {
    const targetSelector = btn.getAttribute('data-bs-target');
    const target = targetSelector ? document.querySelector(targetSelector) : null;
    if (!target) return;

    target.addEventListener('show.bs.collapse', () => {
        btn.textContent = 'Hide ↑';
    });

    target.addEventListener('hide.bs.collapse', () => {
        btn.textContent = 'Details →';
    });
});
