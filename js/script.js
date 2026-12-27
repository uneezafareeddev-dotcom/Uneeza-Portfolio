const skillsData = [
  { name: 'JavaScript', icon: 'fa-brands fa-js', color: '#f7df1e' },
  { name: 'PHP', icon: 'fa-brands fa-php', color: '#777bb4' },
  { name: 'MySQL', icon: 'fa-solid fa-database', color: '#00758f' },
  { name: 'HTML5', icon: 'fa-brands fa-html5', color: '#e34f26' },
  { name: 'CSS3', icon: 'fa-brands fa-css3-alt', color: '#1572b6' },
  { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap', color: '#7952b3' },
  { name: 'REST APIs', icon: 'fa-solid fa-plug', color: '#06b6d4' },
  { name: 'Git', icon: 'fa-brands fa-git-alt', color: '#f05032' },
  { name: 'Figma', icon: 'fa-brands fa-figma', color: '#f24e5e' }
];

const servicesData = [
  { icon: 'fa-solid fa-laptop-code', title: 'Frontend Development', desc: 'Building responsive, pixel-perfect interfaces with HTML, CSS, JavaScript and modern frameworks that look stunning on every device.' },
  { icon: 'fa-solid fa-server', title: 'Backend Development', desc: 'Creating robust server-side applications with PHP, handling business logic, authentication and API development securely.' },
  { icon: 'fa-solid fa-database', title: 'Database Management', desc: 'Designing and managing MySQL databases with optimized queries, proper relationships and efficient data structures.' },
  { icon: 'fa-solid fa-globe', title: 'Full Stack Solutions', desc: 'End-to-end web development from frontend design to backend deployment — complete solutions that work seamlessly together.' },
  { icon: 'fa-solid fa-mobile-screen-button', title: 'Responsive Design', desc: 'Mobile-first approach ensuring your website looks and works perfectly on all screen sizes and devices.' },
  { icon: 'fa-solid fa-rocket', title: 'Performance Optimization', desc: 'Speed optimization, clean code practices and SEO-friendly implementations for better user experience and rankings.' }
];

const gh = 'https://github.com/uneezafareeddev-dotcom/';
const io = 'https://uneezafareeddev-dotcom.github.io/';
const web = ['HTML', 'CSS', 'JavaScript'];
const projectsData = [
  { img: 'images/musicflex.png', title: 'MusicFlex', desc: 'A music streaming web app built with PHP and MySQL, with user accounts and a dynamic backend.', tags: ['PHP', 'MySQL', ...web], live: 'https://musicflex.free.nf' },
  { img: 'images/closet.png', title: 'Closet by Uneeza Fareed', desc: 'A fashion storefront website with a clean product layout, built to help a clothing brand look premium online.', tags: web, live: io + 'Closet-by-Uneeza-Fareed/', code: gh + 'Closet-by-Uneeza-Fareed' },
  { img: 'images/spice-route.png', title: 'The Spice Route', desc: 'A restaurant website with menu sections and a warm, appetizing design that makes visitors want to order.', tags: web, live: io + 'The-Spice-Route/', code: gh + 'The-Spice-Route' },
  { img: 'images/birthday-website.png', title: 'Birthday Website', desc: 'An interactive birthday surprise website with animations, made to turn a simple wish into a memorable experience.', tags: web, live: io + 'Birthday_website/', code: gh + 'Birthday_website' }
];

const line = p => `<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${p}"/></svg>`;
const whyData = [
  { icon: line('M12 3l9 5-9 5-9-5zM3 13l9 5 9-5'), title: 'Full Stack', desc: 'Complete solutions from frontend to backend, no need for multiple developers.' },
  { icon: line('M7 3h10v18H7zM11 18h2'), title: 'Responsive First', desc: 'Your website will work smoothly on mobile, tablet and desktop.' },
  { icon: line('M13 2L4 14h7l-1 8 9-12h-7z'), title: 'Fast Delivery', desc: 'I plan my work clearly and keep you updated, so your project moves forward without delays.' },
  { icon: line('M4 5h16v11H9l-5 4z'), title: 'Clear Communication', desc: 'I reply clearly, explain things in simple words, and keep you updated at every step.' }
];

const $ = id => document.getElementById(id);
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('load', () => setTimeout(() => $('preloader').classList.add('hidden'), 800));
$('year').textContent = new Date().getFullYear();

function addCards(list, gridId, className, html, delay) {
  list.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'glass-card reveal ' + className;
    card.setAttribute('data-reveal', 'up');
    card.style.transitionDelay = (i * delay) + 's';
    card.innerHTML = html(item);
    $(gridId).appendChild(card);
  });
}

addCards(skillsData, 'skillsGrid', 'skill-card', s => `
  <span class="skill-icon" style="color: ${s.color}"><i class="${s.icon}"></i></span>
  <span class="skill-name">${s.name}</span>`, 0.05);

addCards(servicesData, 'servicesGrid', 'service-card', s => `
  <div class="service-icon"><i class="${s.icon}"></i></div>
  <h3>${s.title}</h3>
  <p>${s.desc}</p>`, 0.1);

addCards(projectsData, 'projectsGrid', 'project-card', p => `
  <div class="project-media"><img src="${p.img}" alt="Screenshot of ${p.title}" class="project-img" loading="lazy" /></div>
  <div class="project-body">
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <div class="project-tags">${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}</div>
    <div class="project-links">
      <a href="${p.live}" class="btn btn-gradient" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>
      ${p.code ? `<a href="${p.code}" class="btn btn-ghost" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> Code</a>` : ''}
    </div>
  </div>`, 0);

addCards(whyData, 'whyGrid', 'why-card', w => `
  <span class="why-icon">${w.icon}</span>
  <h3>${w.title}</h3>
  <p>${w.desc}</p>`, 0.1);

window.addEventListener('scroll', () => {
  const top = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  $('scrollProgress').style.width = (top / height) * 100 + '%';
  $('navbar').classList.toggle('scrolled', top > 50);
  $('backToTop').classList.toggle('visible', top > 500);
  document.querySelectorAll('section[id]').forEach(sec => {
    if (top >= sec.offsetTop - 100 && top < sec.offsetTop - 100 + sec.offsetHeight) {
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + sec.id));
    }
  });
});
$('backToTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

$('navToggle').addEventListener('click', () => {
  $('navMenu').classList.toggle('open');
  $('navToggle').classList.toggle('active');
});
navLinks.forEach(l => l.addEventListener('click', () => {
  $('navMenu').classList.remove('open');
  $('navToggle').classList.remove('active');
}));

let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  $('cursorDot').style.left = mouseX + 'px';
  $('cursorDot').style.top = mouseY + 'px';
});
(function animateCursor() {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;
  $('cursorRing').style.left = ringX + 'px';
  $('cursorRing').style.top = ringY + 'px';
  requestAnimationFrame(animateCursor);
})();
document.querySelectorAll('a, button').forEach(el => {
  const size = (s, c) => Object.assign($('cursorRing').style, { width: s, height: s, borderColor: c });
  el.addEventListener('mouseenter', () => size('50px', 'rgba(236,72,153,0.5)'));
  el.addEventListener('mouseleave', () => size('36px', 'rgba(168,85,247,0.4)'));
});

const words = ['Web Solutions', 'Frontend Sites', 'Backend Systems', 'PHP Applications', 'Responsive UI', 'Full Stack Apps'];
let word = 0, chars = 0, deleting = false;
(function type() {
  chars += deleting ? -1 : 1;
  $('typing').textContent = words[word].substring(0, chars);
  let speed = deleting ? 60 : 120;
  if (!deleting && chars === words[word].length) {
    deleting = true;
    speed = 2000;
  } else if (deleting && chars === 0) {
    deleting = false;
    word = (word + 1) % words.length;
    speed = 500;
  }
  setTimeout(type, speed);
})();

for (let i = 0; i < 30; i++) {
  const p = document.createElement('span');
  p.className = 'particle';
  p.style.left = Math.random() * 100 + '%';
  p.style.animationDuration = (Math.random() * 10 + 10) + 's';
  p.style.animationDelay = (Math.random() * 10) + 's';
  p.style.width = p.style.height = (Math.random() * 3 + 1) + 'px';
  p.style.background = ['var(--accent-1)', 'var(--accent-2)', 'var(--accent-5)'][i % 3];
  $('particles').appendChild(p);
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
    entry.target.querySelectorAll('.stat-num[data-count]').forEach(num => {
      const target = Number(num.dataset.count);
      let current = 0;
      const timer = setInterval(() => {
        current += target / 40;
        num.textContent = Math.min(target, Math.floor(current));
        if (current >= target) {
          num.textContent = target;
          clearInterval(timer);
        }
      }, 30);
    });
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== Contact form -> WhatsApp =====
const WHATSAPP_NUMBER = '923121291989';
const form = $('contactForm');
form.addEventListener('submit', e => {
  e.preventDefault();
  const say = (text, type) => {
    $('formStatus').textContent = text;
    $('formStatus').className = 'form-status ' + type;
  };
  const data = new FormData(form);
  if ([...data.values()].some(v => !v.trim())) return say('Please fill in all fields.', 'error');
  if (!$('email').checkValidity()) return say('Please enter a valid email address.', 'error');
  const text = `New message from portfolio\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nSubject: ${data.get('subject')}\nMessage: ${data.get('message')}`;
  window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text), '_blank');
  say('WhatsApp is opening. Press send there to deliver your message.', 'success');
});

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

const heroCard = document.querySelector('.hero-card');
heroCard.addEventListener('mousemove', e => {
  const r = heroCard.getBoundingClientRect();
  const rotateX = (e.clientY - r.top - r.height / 2) / 20;
  const rotateY = (r.width / 2 - (e.clientX - r.left)) / 20;
  heroCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});
heroCard.addEventListener('mouseleave', () => { heroCard.style.transform = ''; });