// Contact form handling
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Get form values
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value.trim();
      const submitButton = contactForm.querySelector('button[type="submit"]');

      // Validate form
      if (!name || !email || !subject || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
      }

      if (!validateEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
      }

      if (message.length < 10) {
        showNotification('Message must be at least 10 characters long', 'error');
        return;
      }

      // Set loading state
      setLoadingState(submitButton, true, 'Send Message');

      // Simulate form submission (replace with actual API call)
      setTimeout(() => {
        // Success
        setLoadingState(submitButton, false, 'Send Message');
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        contactForm.reset();

        // Log form data (replace with actual submission)
        console.log('Form submitted:', { name, email, subject, message });
      }, 1500);
    });
  }

  // Email validation helper
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  // Loading state helper
  function setLoadingState(button, isLoading, originalText = '') {
    if (isLoading) {
      button.dataset.originalText = originalText || button.textContent;
      button.textContent = 'Sending...';
      button.disabled = true;
    } else {
      button.textContent = button.dataset.originalText || originalText;
      button.disabled = false;
    }
  }

  // Show notification helper
  function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 1rem 1.5rem;
      background: ${type === 'success' ? 'var(--success-color)' : 'var(--error-color)'};
      color: white;
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-lg);
      z-index: 10000;
      animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.animation = 'fadeOut 0.3s ease-out';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  // Add fadeOut animation if not already present
  if (!document.querySelector('style[data-fadeout]')) {
    const style = document.createElement('style');
    style.setAttribute('data-fadeout', 'true');
    style.textContent = `
      @keyframes fadeOut {
        from {
          opacity: 1;
          transform: translateY(0);
        }
        to {
          opacity: 0;
          transform: translateY(-20px);
        }
      }
    `;
    document.head.appendChild(style);
  }
});
