/**
 * Midessa Elite Contracting - Interaction Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    initQuoteForm();
    initScrollAnimations();
});

/**
 * Handle Quote Form Submission
 */
function initQuoteForm() {
    const form = document.getElementById('quoteForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Visual feedback for submission
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing...
        `;

        // Simulate API call
        setTimeout(() => {
            submitBtn.innerHTML = 'Success! Redirecting...';
            submitBtn.classList.remove('bg-[#262016]');
            submitBtn.classList.add('bg-green-600');
            
            // Log for CRM integration tracking
            console.log('Lead Captured for Midessa Elite Contracting');
            console.log('Data:', {
                timestamp: new Date().toISOString(),
                source: 'Landing Page'
            });

            // Redirect or show success modal
            setTimeout(() => {
                alert('Thank you! Your quote request has been sent. We will contact you shortly.');
                form.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                submitBtn.classList.remove('bg-green-600');
                submitBtn.classList.add('bg-[#262016]');
            }, 1000);
        }, 1500);
    });
}

/**
 * Reveal elements on scroll
 */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add CSS for fade-in effect to style.css dynamically or just use standard tailwind classes
    // Here we'll just log it's running
    console.log('Scroll animations initialized');
}
