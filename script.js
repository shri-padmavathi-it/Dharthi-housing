// Highlight active link on scroll
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 70;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// Mobile burger toggle
const burger = document.querySelector('.burger');
const navList = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  navList.classList.toggle('open');
  burger.classList.toggle('toggle');
});


// Dropdown toggle on mobile
const dropdown = document.querySelector('.dropdown');

dropdown.addEventListener('click', (e) => {
  if (window.innerWidth <= 768) {
    e.preventDefault();
    dropdown.classList.toggle('open');
  }
});


window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {  // scroll distance before navbar turns solid
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });


const apartmentProjects = [
  {
    title: "Skyline Heights",
    desc: "Luxury apartments with modern amenities and green spaces.",
    location: "Gachibowli, Hyderabad"
  },
  {
    title: "Urban Vista",
    desc: "Affordable homes for families, close to IT hubs.",
    location: "Madhapur, Hyderabad"
  }
  // Add more apartment projects as needed
];

const layoutProjects = [
  {
    title: "Green Meadows",
    desc: "Gated layout with parks and community facilities.",
    location: "Kompally, Hyderabad"
  },
  {
    title: "Sunrise Enclave",
    desc: "Premium plots with wide roads and utilities.",
    location: "Shamshabad, Hyderabad"
  }
  // Add more layout projects as needed
];

const modal = document.getElementById('projects-modal');
const modalTitle = document.getElementById('modal-title');
const projectsGrid = document.getElementById('projects-grid');
const closeModal = document.getElementById('close-modal');

function renderProjects(projects, type) {
  projectsGrid.innerHTML = projects.map((p, i) => `
    <a class="project-card" href="project.html?type=${type}&id=${i}">
      <div class="project-title">${p.title}</div>
      <div class="project-desc">${p.desc}</div>
      <div class="project-location">${p.location}</div>
    </a>
  `).join('');
}

document.getElementById('open-apartments').onclick = function() {
  modalTitle.textContent = "Apartment Projects";
  renderProjects(apartmentProjects, "apartment");
  modal.classList.add('active');
};

document.getElementById('open-layouts').onclick = function() {
  modalTitle.textContent = "Layout Projects";
  renderProjects(layoutProjects, "layout");
  modal.classList.add('active');
};

closeModal.onclick = function() {
  modal.classList.remove('active');
};

window.onclick = function(event) {
  if (event.target === modal) {
    modal.classList.remove('active');
  }
};