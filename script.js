const navMenu = document.querySelector('.nav-menu');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const scrollTopButton = document.getElementById('scrollTop');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

const closeMenu = () => {
  navMenu.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
};

menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    closeMenu();
  });
});

const setActiveLink = () => {
  let currentSectionId = 'hero';
  const offset = window.innerHeight * 0.33;

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= offset && rect.bottom >= offset) {
      currentSectionId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${currentSectionId}`;
    link.classList.toggle('active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
};

const updateScrollTopButton = () => {
  const isVisible = window.scrollY > 500;
  scrollTopButton.classList.toggle('is-visible', isVisible);
};

const revealElements = () => {
  const revealItems = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealItems.forEach((item) => observer.observe(item));
};

const validateField = (field, value) => {
  if (!value.trim()) {
    return 'This field is required.';
  }

  if (field === 'email') {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value.trim())) {
      return 'Please enter a valid email address.';
    }
  }

  return '';
};

const showError = (fieldName, message) => {
  const errorElement = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (errorElement) {
    errorElement.textContent = message;
  }
};

const clearErrors = () => {
  document.querySelectorAll('.error-message').forEach((errorElement) => {
    errorElement.textContent = '';
  });
};

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();

    const formData = new FormData(contactForm);
    const fields = ['name', 'email', 'subject', 'message'];
    let hasError = false;

    fields.forEach((fieldName) => {
      const value = formData.get(fieldName) || '';
      const errorMessage = validateField(fieldName, value);
      if (errorMessage) {
        hasError = true;
        showError(fieldName, errorMessage);
      }
    });

    if (hasError) {
      formStatus.textContent = 'Please fix the highlighted fields and try again.';
      formStatus.style.color = '#ffb6b6';
      return;
    }

    contactForm.reset();
    formStatus.textContent = 'Your message is ready to send. Please use the contact details above for direct communication.';
    formStatus.style.color = '#9fe0b8';
  });
}

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  setActiveLink();
  updateScrollTopButton();
}, { passive: true });

window.addEventListener('resize', () => {
  if (window.innerWidth > 959) {
    closeMenu();
  }
});

window.addEventListener('load', () => {
  revealElements();
  setActiveLink();
  updateScrollTopButton();
});
