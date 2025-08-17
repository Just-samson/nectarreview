document.addEventListener('DOMContentLoaded', () => {
  // Order form (if exists)
  const orderForm = document.getElementById('orderForm');
  if (orderForm) {
    orderForm.addEventListener('submit', function(e) {
      e.preventDefault();
      document.getElementById('orderStatus').innerText = 'Thank you for your order! We will contact you soon.';
      this.reset();
    });
  }

  // Smooth scroll for hero button
  const heroBtn = document.querySelector('.btn-primary');
  if (heroBtn) {
    heroBtn.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelector('#gallery').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Smooth scroll for contact nav link
  const contactLink = document.querySelector('a[href="#contact"]');
  if (contactLink) {
    contactLink.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // WhatsApp contact form submission
  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactStatus');
  const whatsappNumber = '2348176084967'; // Use your own number

  if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = encodeURIComponent(contactForm.name.value.trim());
      const email = encodeURIComponent(contactForm.email.value.trim());
      const subject = encodeURIComponent(contactForm.subject.value.trim());
      const message = encodeURIComponent(contactForm.message.value.trim());

      const whatsappMessage = `Hello Sapphire Bake n Flakes!%0A` + 
                              `*Name:* ${name}%0A` + 
                              `*Email:* ${email}%0A` + 
                              `*Subject:* ${subject}%0A` + 
                              `*Message:* ${message}`;
      const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

      contactStatus.textContent = 'Opening WhatsApp...';
      contactStatus.style.color = '#25D366';

      window.open(whatsappURL, '_blank');

      setTimeout(() => {
        contactStatus.textContent = 'If WhatsApp didn\'t open, please check your browser settings.';
        contactStatus.style.color = '#5a1a01';
        contactForm.reset();
      }, 4000);
    });
  }

  // FAQ toggle
  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', !expanded);

      const answer = document.getElementById(button.getAttribute('aria-controls'));
      if (!expanded) {
        answer.removeAttribute('hidden');
      } else {
        answer.setAttribute('hidden', '');
      }
    });
  });

  // Gallery animation on scroll
  const galleryItems = document.querySelectorAll('.gallery-item');

  function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.bottom >= 0
    );
  }

  function revealGalleryItems() {
    galleryItems.forEach(item => {
      if (isInViewport(item)) {
        item.style.animationPlayState = 'running';
      }
    });
  }

  window.addEventListener('scroll', revealGalleryItems);
  window.addEventListener('load', revealGalleryItems);

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const announcement = document.getElementById('announcement');
  const closeBtn = document.getElementById('close-announcement');

  if (closeBtn && announcement) {
    closeBtn.addEventListener('click', () => {
      // Add class to hide the banner smoothly
      announcement.classList.add('hidden');
    
      // Optional: Remove the element from DOM after animation to improve accessibility
      setTimeout(() => {
        announcement.style.display = 'none';
      }, 500);
    });
  }
});

function revealGalleryItems() {
  const directions = ['slideInLeft', 'slideInRight', 'slideInUp', 'slideInDown'];
  
  galleryItems.forEach((item, index) => {
    if (isInViewport(item) && item.style.opacity === '0') {
      // Randomly pick an animation direction for variety
      const animationName = directions[index % directions.length]; // or use random
  
      item.style.animationName = animationName;
      item.style.animationDuration = '0.8s';
      item.style.animationTimingFunction = 'ease-out';
      item.style.animationFillMode = 'forwards';
      item.style.animationPlayState = 'running';
    }
  });
}

window.addEventListener('scroll', revealGalleryItems);
window.addEventListener('load', revealGalleryItems);

const sections = document.querySelectorAll('.section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => observer.observe(section));
