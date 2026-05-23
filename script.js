const profile = {
  name: 'Johnny Villanueva',
  email: 'germanvil@yahoo.com',
  github: 'https://github.com/johnnyvillanueva',
};

const skills = {
  Frontend: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Accesibilidad'],
  Backend: ['PHP', 'MySQL/MariaDB', 'APIs REST', 'Validacion de formularios'],
  Herramientas: ['Git', 'Apache', 'VS Code', 'Figma', 'Terminal'],
};

const projects = [
  {
    title: 'Sistema de Registro',
    type: 'PHP + MariaDB',
    description: 'Aplicacion web para registrar, listar y consultar datos con formularios validados y conexion a base de datos.',
    tags: ['PHP', 'MariaDB', 'CRUD'],
  },
  {
    title: 'Landing Responsive',
    type: 'HTML + CSS + JS',
    description: 'Pagina adaptable para una marca ficticia, enfocada en estructura semantica, rendimiento y experiencia movil.',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Panel de Tareas',
    type: 'JavaScript',
    description: 'Interfaz para crear, filtrar y completar tareas, usando almacenamiento local y estados visuales claros.',
    tags: ['DOM', 'LocalStorage', 'UI'],
  },
];

const createPills = items => items.map(item => `<li>${item}</li>`).join('');

document.querySelector('#skillsGrid').innerHTML = Object.entries(skills)
  .map(([group, items]) => `
    <article class="skill-card">
      <h3>${group}</h3>
      <ul class="pill-list">${createPills(items)}</ul>
    </article>
  `)
  .join('');

document.querySelector('#projectsGrid').innerHTML = projects
  .map(project => `
    <article class="project-card">
      <div class="project-visual" aria-hidden="true">
        <div class="mini-window">
          <div class="mini-bar"><span></span><span></span><span></span></div>
          <div class="mini-content">
            <div class="mini-line short"></div>
            <div class="mini-line"></div>
            <div class="mini-line medium"></div>
            <div class="mini-line"></div>
          </div>
        </div>
      </div>
      <div class="project-body">
        <span class="project-type">${project.type}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <ul class="pill-list">${createPills(project.tags)}</ul>
      </div>
    </article>
  `)
  .join('');

document.querySelector('#year').textContent = new Date().getFullYear();

const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('#navLinks');
const links = [...document.querySelectorAll('.nav-links a')];

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

links.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const sections = links
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-45% 0px -45% 0px' });

sections.forEach(section => observer.observe(section));
