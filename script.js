document.addEventListener('DOMContentLoaded', () => {

  // --- Sticky / Scrolled Header ---
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Mobile Navigation Menu ---
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const menuIcon = document.getElementById('menu-icon');

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    // Change menu icon between hamburger and close cross
    if (navMenu.classList.contains('active')) {
      menuIcon.className = 'lucide-x';
    } else {
      menuIcon.className = 'lucide-menu';
    }
  });

  // Close mobile menu when a link is clicked
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      menuIcon.className = 'lucide-menu';
    });
  });

  // --- Typing Animation in Hero ---
  const words = [
    "Computer Science & AI Student",
    "Machine Learning Developer",
    "Full-Stack Software Engineer",
    "Problem Solver"
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const pauseDuration = 2000;
  const typingTextElement = document.getElementById('typing-text');

  function type() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
      typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at the end of word
      setTimeout(() => isDeleting = true, pauseDuration);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      // Move to next word
      wordIndex = (wordIndex + 1) % words.length;
    }

    const nextSpeed = isDeleting ? deletingSpeed : typingSpeed;
    // Call itself recursively
    if (!(isDeleting && charIndex === 0) && !( !isDeleting && charIndex === currentWord.length )) {
      setTimeout(type, nextSpeed);
    } else {
      // If we are pausing, wait for the timeout inside pauses
      setTimeout(type, isDeleting ? deletingSpeed : pauseDuration);
    }
  }

  // Start typing
  if (typingTextElement) {
    type();
  }

  // --- Scroll Reveal & Skill Progress Fill ---
  const reveals = document.querySelectorAll('.reveal');
  const skillBars = document.querySelectorAll('.skill-progress');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // If the intersecting section contains skill bars, animate them
        if (entry.target.id === 'skills') {
          animateSkills();
        }
      }
    });
  }, {
    threshold: 0.15
  });

  reveals.forEach(element => {
    revealObserver.observe(element);
  });

  function animateSkills() {
    skillBars.forEach(bar => {
      const targetWidth = bar.getAttribute('data-width');
      bar.style.width = targetWidth;
    });
  }

  // --- Active Link Indicator on Scroll ---
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

  // --- Contact Form Submission Handling ---
  const contactForm = document.getElementById('contact-form');
  const successToast = document.getElementById('success-toast');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Form validation
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');
      let isValid = true;

      // Simple resets
      [nameInput, emailInput, messageInput].forEach(input => {
        input.style.borderColor = '';
      });

      if (!nameInput.value.trim()) {
        nameInput.style.borderColor = '#ef4444';
        isValid = false;
      }
      if (!emailInput.value.trim() || !validateEmail(emailInput.value)) {
        emailInput.style.borderColor = '#ef4444';
        isValid = false;
      }
      if (!messageInput.value.trim()) {
        messageInput.style.borderColor = '#ef4444';
        isValid = false;
      }

      if (!isValid) return;

      // Simulation of sending
      const submitBtn = contactForm.querySelector('.submit-btn');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Sending <i class="lucide-loader-2 animate-spin" style="animation: spin 1s linear infinite;"></i>';
      submitBtn.disabled = true;

      setTimeout(() => {
        // Show success toast
        successToast.classList.add('show');
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Clear Form fields
        contactForm.reset();

        // Hide success toast after 4 seconds
        setTimeout(() => {
          successToast.classList.remove('show');
        }, 4000);
      }, 1500);
    });
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }
});
