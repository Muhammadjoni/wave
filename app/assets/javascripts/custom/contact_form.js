document.addEventListener('turbolinks:load', function() {
  // Contact form validation
  const contactForm = document.querySelector('form.needs-validation');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
      if (!contactForm.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      
      contactForm.classList.add('was-validated');
    });
  }
  
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
});