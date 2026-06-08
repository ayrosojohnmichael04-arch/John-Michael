// scroll fade-in
const fadeEls = document.querySelectorAll('.section, .skill-card, .project-card');
 
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
 
fadeEls.forEach((el, i) => {
  el.classList.add('fade-in');
  if (el.classList.contains('skill-card') || el.classList.contains('project-card')) {
    el.style.transitionDelay = `${(i % 6) * 70}ms`;
  }
  observer.observe(el);
});

 // close nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('nav-open');
  });
});
 
 
// contact form validation
const form = document.getElementById('contactForm');
 
form.addEventListener('submit', (e) => {
  e.preventDefault();
 
  const name = document.getElementById('nameInput');
  const email = document.getElementById('emailInput');
  const message = document.getElementById('messageInput');
  const success = document.getElementById('formSuccess');
 
  let valid = true;
 
  const setError = (id, msg) => {
    document.getElementById(id).textContent = msg;
    if (msg) valid = false;
  };
 
  setError('nameError', name.value.trim() ? '' : 'Please enter your name.');
  setError('emailError', /^\S+@\S+\.\S+$/.test(email.value.trim()) ? '' : 'Please enter a valid email.');
  setError('messageError', message.value.trim() ? '' : 'Please write a message.');
 
  if (!valid) return;
 
  const btn = form.querySelector('.submit-btn');
  btn.disabled = true;
  btn.textContent = 'Sending…';
 
  // simulate send
  setTimeout(() => {
    success.textContent = '✓ Message sent! I\'ll get back to you soon.';
    form.reset();
    btn.disabled = false;
    btn.textContent = 'Send Message';
    setTimeout(() => success.textContent = '', 4000);
  }, 1200);
});