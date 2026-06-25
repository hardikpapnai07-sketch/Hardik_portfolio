// ----- Particle background -----
const particlesContainer = document.getElementById('particles');

if (particlesContainer) {
  const particleCount = 40;

  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${8 + Math.random() * 8}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    particlesContainer.appendChild(particle);
  }
}

// ----- Smooth scroll for internal links -----
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ----- Mobile menu -----
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.getElementById('nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ----- Scroll reveal animations -----
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealElements.forEach((element) => revealObserver.observe(element));

// ----- Counter animation -----
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = Number(counter.dataset.target || 0);
      const suffix = counter.dataset.suffix || '';
      const duration = 1000;
      const startTime = performance.now();

      const step = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const value = Math.floor(progress * target);
        counter.textContent = `${value}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          counter.textContent = `${target}${suffix}`;
        }
      };

      requestAnimationFrame(step);
      counterObserver.unobserve(counter);
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => counterObserver.observe(counter));

// ----- Active nav link detection -----
const sections = document.querySelectorAll('main section[id]');
const navItems = document.querySelectorAll('.nav-link');

const activeSectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute('id');
      navItems.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    });
  },
  { threshold: 0.35 }
);

sections.forEach((section) => activeSectionObserver.observe(section));

// ----- Typing effect in hero -----
const typingText = document.querySelector('.typing-text');
const roles = ['Data Analyst', 'BI Storyteller', 'Insight Designer'];

if (typingText) {
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const typeLoop = () => {
    const currentRole = roles[roleIndex];
    typingText.textContent = currentRole.slice(0, charIndex);

    if (!isDeleting && charIndex < currentRole.length) {
      charIndex += 1;
    } else if (isDeleting && charIndex > 0) {
      charIndex -= 1;
    } else {
      isDeleting = !isDeleting;
      roleIndex = (roleIndex + 1) % roles.length;
    }

    const speed = isDeleting ? 70 : 100;
    setTimeout(typeLoop, speed);
  };

  typeLoop();
}

// ----- Certification carousel -----
const carouselCards = document.querySelectorAll('.cert-card');
const carouselButtons = document.querySelectorAll('.carousel-btn');

let activeCardIndex = 0;

const showCard = (index) => {
  carouselCards.forEach((card, cardIndex) => {
    card.classList.toggle('active', cardIndex === index);
  });
};

carouselButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const direction = button.dataset.direction === 'next' ? 1 : -1;
    activeCardIndex = (activeCardIndex + direction + carouselCards.length) % carouselCards.length;
    showCard(activeCardIndex);
  });
});

setInterval(() => {
  activeCardIndex = (activeCardIndex + 1) % carouselCards.length;
  showCard(activeCardIndex);
}, 4000);

// ----- Back to top -----
const backToTop = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 600) {
    backToTop.style.display = 'grid';
  } else {
    backToTop.style.display = 'none';
  }
});

// ----- Contact form validation and success state -----
const contactForm = document.getElementById('contact-form');
const formStatus = document.querySelector('.form-status');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please complete all fields before sending.';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      formStatus.textContent = 'Please enter a valid email address.';
      return;
    }

    formStatus.textContent = 'Thanks for reaching out. Your message is ready to be reviewed.';
    contactForm.reset();
  });
}

// ----- Editable portfolio content -----
const STORAGE_KEY = 'hardik-portfolio-content';

const defaultState = {
  hero: {
    name: 'Hardik Papnai',
    role: 'Data Analyst',
    tagline: 'I turn complex datasets into clear insight, elegant dashboards, and business-ready recommendations that help teams move with confidence.',
    tags: ['SQL', 'Power BI', 'Python', 'Excel']
  },
  skills: [
    { id: 1, name: 'Data Analysis', progress: 92, summary: 'Trend analysis, forecasting, and insight design.' },
    { id: 2, name: 'Data Visualization', progress: 95, summary: 'Executive dashboards and compelling reporting.' },
    { id: 3, name: 'Database Technologies', progress: 90, summary: 'SQL modeling, warehouse logic, and quality checks.' }
  ],
  experience: [
    { id: 1, role: 'Senior Data Analyst', year: '2024 — Present', description: 'Leading KPI reporting, dashboard modernization, and business storytelling across teams.' },
    { id: 2, role: 'Business Intelligence Analyst', year: '2022 — 2024', description: 'Built recurring reporting workflows and improved data quality for decision-ready analytics.' }
  ],
  certificates: [
    { id: 1, title: 'Google Data Analytics', description: 'Foundations of data analysis, SQL, and visualization.', file: null },
    { id: 2, title: 'Microsoft Power BI', description: 'Advanced dashboard design and business intelligence patterns.', file: null }
  ],
  projects: [
    { id: 1, name: 'Sales Performance Dashboard', description: 'Built an executive dashboard that surfaced KPI trends, anomaly alerts, and weekly insights for leadership.', link: 'https://example.com' }
  ],
  resume: {
    name: 'Hardik Papnai',
    title: 'Data Analyst | Insights, Reporting, Strategy',
    summary: ['Delivered executive dashboards for key business metrics.', 'Improved reporting quality through SQL automation and validation.', 'Translated data into actionable recommendations for leadership.'],
    file: null
  }
};

let state = loadState();
let nextSkillId = state.skills.length + 1;
let nextExperienceId = state.experience.length + 1;
let nextProjectId = state.projects.length + 1;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return JSON.parse(JSON.stringify(defaultState));
    return {
      hero: saved.hero || defaultState.hero,
      skills: Array.isArray(saved.skills) && saved.skills.length ? saved.skills : defaultState.skills,
      experience: Array.isArray(saved.experience) && saved.experience.length ? saved.experience : defaultState.experience,
      certificates: Array.isArray(saved.certificates) && saved.certificates.length ? saved.certificates : defaultState.certificates,
      projects: Array.isArray(saved.projects) && saved.projects.length ? saved.projects : defaultState.projects,
      resume: saved.resume || defaultState.resume
    };
  } catch (error) {
    return JSON.parse(JSON.stringify(defaultState));
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatBytes(bytes) {
  if (!bytes) return '';
  const sizes = ['Bytes', 'KB', 'MB'];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), sizes.length - 1);
  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${sizes[index]}`;
}

function renderSkills() {
  const container = document.getElementById('skills-grid');
  if (!container) return;

  container.innerHTML = state.skills
    .map((skill) => `
      <article class="glass-card skill-card reveal">
        <div class="card-top">
          <h3>${escapeHtml(skill.name)}</h3>
          <div class="card-top-actions">
            <button class="mini-action" type="button" data-action="edit-skill" data-id="${skill.id}" aria-label="Edit skill">✎</button>
            <button class="delete-action" type="button" data-action="delete-skill" data-id="${skill.id}" aria-label="Delete skill">×</button>
          </div>
        </div>
        <p>${escapeHtml(skill.summary)}</p>
        <div class="skill-progress">
          <span data-width="${skill.progress}"></span>
        </div>
      </article>
    `)
    .join('');

  container.querySelectorAll('[data-action="edit-skill"]').forEach((button) => {
    button.addEventListener('click', () => openModal('skill', button.dataset.id));
  });

  container.querySelectorAll('[data-action="delete-skill"]').forEach((button) => {
    button.addEventListener('click', () => deleteSkill(button.dataset.id));
  });

  container.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
  container.querySelectorAll('.skill-progress span').forEach((bar) => {
    const width = bar.dataset.width || '0';
    requestAnimationFrame(() => {
      bar.style.width = `${width}%`;
    });
  });
}

function renderExperience() {
  const container = document.getElementById('experience-timeline');
  if (!container) return;

  container.innerHTML = state.experience
    .map((item) => `
      <article class="timeline-card glass-card reveal">
        <div class="timeline-dot"></div>
        <div class="card-top">
          <span class="timeline-year">${escapeHtml(item.year)}</span>
          <div class="card-top-actions">
            <button class="mini-action" type="button" data-action="edit-experience" data-id="${item.id}" aria-label="Edit experience">✎</button>
            <button class="delete-action" type="button" data-action="delete-experience" data-id="${item.id}" aria-label="Delete experience">×</button>
          </div>
        </div>
        <h3>${escapeHtml(item.role)}</h3>
        <p>${escapeHtml(item.description)}</p>
      </article>
    `)
    .join('');

  container.querySelectorAll('[data-action="edit-experience"]').forEach((button) => {
    button.addEventListener('click', () => openModal('experience', button.dataset.id));
  });

  container.querySelectorAll('[data-action="delete-experience"]').forEach((button) => {
    button.addEventListener('click', () => deleteExperience(button.dataset.id));
  });

  container.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
}

function renderProjects() {
  const container = document.getElementById('projects-grid');
  if (!container) return;

  container.innerHTML = state.projects
    .map((project) => `
      <article class="glass-card project-card reveal">
        <div class="card-top">
          <h3>${escapeHtml(project.name)}</h3>
          <div class="card-top-actions">
            <button class="mini-action" type="button" data-action="edit-project" data-id="${project.id}" aria-label="Edit project">✎</button>
            <button class="delete-action" type="button" data-action="delete-project" data-id="${project.id}" aria-label="Delete project">×</button>
          </div>
        </div>
        <p>${escapeHtml(project.description)}</p>
        ${project.link ? `<a class="project-link" href="${escapeHtml(project.link)}" target="_blank" rel="noreferrer">View Project</a>` : ''}
      </article>
    `)
    .join('');

  container.querySelectorAll('[data-action="edit-project"]').forEach((button) => {
    button.addEventListener('click', () => openModal('project', button.dataset.id));
  });

  container.querySelectorAll('[data-action="delete-project"]').forEach((button) => {
    button.addEventListener('click', () => deleteProject(button.dataset.id));
  });

  container.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
}

function renderResume() {
  const container = document.getElementById('resume-file-card');
  const previewContainer = document.getElementById('resume-preview-container');
  const downloadLink = document.getElementById('hero-resume-download');
  const resumeName = document.getElementById('resume-name');
  const resumeTitle = document.getElementById('resume-title');
  const resumeSummary = document.getElementById('resume-summary');
  if (!container) return;

  if (resumeName) resumeName.textContent = state.resume.name;
  if (resumeTitle) resumeTitle.textContent = state.resume.title;
  if (resumeSummary) {
    resumeSummary.innerHTML = state.resume.summary.map((item) => `<p>${escapeHtml(item)}</p>`).join('');
  }

  if (state.resume.file) {
    const fileSize = formatBytes(state.resume.file.size || 0);
    container.innerHTML = `
      <p><strong>${escapeHtml(state.resume.file.name)}</strong></p>
      <p>${escapeHtml(fileSize)}</p>
      <a href="${state.resume.file.data}" download="${escapeHtml(state.resume.file.name)}">Open / Download Resume</a>
    `;

    if (previewContainer) {
      const fileName = (state.resume.file.name || '').toLowerCase();
      const isPdf = state.resume.file.type === 'application/pdf' || fileName.endsWith('.pdf');
      previewContainer.replaceChildren();

      if (isPdf) {
        const iframe = document.createElement('iframe');
        iframe.className = 'resume-preview-iframe';
        iframe.src = state.resume.file.previewUrl || state.resume.file.data;
        iframe.title = 'Resume Preview';
        previewContainer.appendChild(iframe);
      } else if (state.resume.file.previewText) {
        const paper = document.createElement('div');
        paper.className = 'resume-preview-paper';
        paper.innerHTML = `
          <h3>${escapeHtml(state.resume.name || 'Resume')}</h3>
          <p class="resume-subtitle">${escapeHtml(state.resume.title || 'Professional Resume')}</p>
          <div class="resume-section-title">Highlights</div>
          <ul>
            ${state.resume.summary.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
          <div class="resume-section-title">Preview</div>
          <div class="resume-preview-text">${escapeHtml(state.resume.file.previewText.slice(0, 1200))}</div>
        `;
        previewContainer.appendChild(paper);
      } else {
        const placeholder = document.createElement('div');
        placeholder.className = 'resume-preview-placeholder';
        placeholder.textContent = 'Your uploaded resume will appear here once it is previewable.';
        previewContainer.appendChild(placeholder);
      }
    }

    if (downloadLink) {
      downloadLink.href = state.resume.file.data;
      downloadLink.download = state.resume.file.name;
      downloadLink.textContent = 'Download Resume';
    }
  } else {
    container.innerHTML = '<p>No resume uploaded yet. Add a PDF or document to share it with recruiters.</p>';
    if (previewContainer) {
      previewContainer.replaceChildren();
      const placeholder = document.createElement('div');
      placeholder.className = 'resume-preview-placeholder';
      placeholder.textContent = 'Upload a resume to preview it directly in this portfolio.';
      previewContainer.appendChild(placeholder);
    }
    if (downloadLink) {
      downloadLink.href = 'data:text/plain;charset=utf-8,Hardik%20Papnai%20%7C%20Data%20Analyst%0AEmail%3A%20hardikpapnai%40example.com';
      downloadLink.download = 'Hardik-Papnai-Resume.txt';
      downloadLink.textContent = 'Download Resume';
    }
  }
}

function openModal(type, id = null) {
  const modal = document.getElementById('item-modal');
  const title = document.getElementById('modal-title');
  const skillFields = document.getElementById('skill-fields');
  const experienceFields = document.getElementById('experience-fields');
  const projectFields = document.getElementById('project-fields');
  const certificateFields = document.getElementById('certificate-fields');
  const itemType = document.getElementById('item-type');
  const itemId = document.getElementById('item-id');
  const skillName = document.getElementById('skill-name');
  const skillProgress = document.getElementById('skill-progress');
  const skillSummary = document.getElementById('skill-summary');
  const experienceRole = document.getElementById('experience-role');
  const experienceYear = document.getElementById('experience-year');
  const experienceDescription = document.getElementById('experience-description');
  const projectName = document.getElementById('project-name');
  const projectDescription = document.getElementById('project-description');
  const projectLink = document.getElementById('project-link');
  const certificateTitle = document.getElementById('certificate-title');
  const certificateDescription = document.getElementById('certificate-description');
  const certificateFileNote = document.getElementById('certificate-file-note');

  if (!modal || !title || !skillFields || !experienceFields || !projectFields || !certificateFields) return;

  itemType.value = type;
  itemId.value = id || '';

  if (type === 'skill') {
    title.textContent = id ? 'Edit Skill' : 'Add Skill';
    skillFields.hidden = false;
    experienceFields.hidden = true;
    projectFields.hidden = true;
    certificateFields.hidden = true;

    const skill = state.skills.find((entry) => entry.id === Number(id));
    skillName.value = skill?.name || '';
    skillProgress.value = skill?.progress || 90;
    skillSummary.value = skill?.summary || '';
  } else if (type === 'experience') {
    title.textContent = id ? 'Edit Experience' : 'Add Experience';
    skillFields.hidden = true;
    experienceFields.hidden = false;
    projectFields.hidden = true;
    certificateFields.hidden = true;

    const experience = state.experience.find((entry) => entry.id === Number(id));
    experienceRole.value = experience?.role || '';
    experienceYear.value = experience?.year || '';
    experienceDescription.value = experience?.description || '';
  } else if (type === 'project') {
    title.textContent = id ? 'Edit Project' : 'Add Project';
    skillFields.hidden = true;
    experienceFields.hidden = true;
    projectFields.hidden = false;
    certificateFields.hidden = true;

    const project = state.projects.find((entry) => entry.id === Number(id));
    projectName.value = project?.name || '';
    projectDescription.value = project?.description || '';
    projectLink.value = project?.link || '';
  } else {
    title.textContent = id ? 'Edit Certificate' : 'Add Certificate';
    skillFields.hidden = true;
    experienceFields.hidden = true;
    projectFields.hidden = true;
    certificateFields.hidden = false;

    const certificate = state.certificates.find((entry) => entry.id === Number(id));
    certificateTitle.value = certificate?.title || '';
    certificateDescription.value = certificate?.description || '';
    certificateFileNote.textContent = certificate?.file ? `Current file: ${certificate.file.name}` : 'No file attached yet.';
  }

  modal.hidden = false;
  document.body.classList.add('modal-open');
}

function closeModal() {
  const modal = document.getElementById('item-modal');
  if (modal) {
    modal.hidden = true;
  }
  document.body.classList.remove('modal-open');
  const form = document.getElementById('item-form');
  if (form) form.reset();
}

function handleItemSubmit(event) {
  event.preventDefault();
  const itemType = document.getElementById('item-type').value;
  const itemId = document.getElementById('item-id').value;

  if (itemType === 'skill') {
    const name = document.getElementById('skill-name').value.trim();
    const progress = document.getElementById('skill-progress').value;
    const summary = document.getElementById('skill-summary').value.trim();

    if (!name || !summary) return;

    if (itemId) {
      state.skills = state.skills.map((skill) => (skill.id === Number(itemId) ? { ...skill, name, progress: Number(progress), summary } : skill));
    } else {
      state.skills.unshift({ id: nextSkillId, name, progress: Number(progress), summary });
      nextSkillId += 1;
    }
  } else if (itemType === 'experience') {
    const role = document.getElementById('experience-role').value.trim();
    const year = document.getElementById('experience-year').value.trim();
    const description = document.getElementById('experience-description').value.trim();

    if (!role || !year || !description) return;

    if (itemId) {
      state.experience = state.experience.map((entry) => (entry.id === Number(itemId) ? { ...entry, role, year, description } : entry));
    } else {
      state.experience.unshift({ id: nextExperienceId, role, year, description });
      nextExperienceId += 1;
    }
  } else if (itemType === 'project') {
    const name = document.getElementById('project-name').value.trim();
    const description = document.getElementById('project-description').value.trim();
    const link = document.getElementById('project-link').value.trim();

    if (!name || !description) return;

    if (itemId) {
      state.projects = state.projects.map((entry) => (entry.id === Number(itemId) ? { ...entry, name, description, link } : entry));
    } else {
      state.projects.unshift({ id: nextProjectId, name, description, link });
      nextProjectId += 1;
    }
  } else if (itemType === 'certificate') {
    const title = document.getElementById('certificate-title').value.trim();
    const description = document.getElementById('certificate-description').value.trim();
    const fileInput = document.getElementById('certificate-file');
    const file = fileInput?.files?.[0] || null;

    if (!title || !description) return;

    if (itemId) {
      state.certificates = state.certificates.map((entry) => {
        if (entry.id !== Number(itemId)) return entry;
        return { ...entry, title, description, file: file ? { name: file.name, size: file.size, type: file.type, data: '' } : entry.file };
      });
    } else {
      state.certificates.unshift({ id: state.certificates.length + 1, title, description, file: file ? { name: file.name, size: file.size, type: file.type, data: '' } : null });
    }
  }

  saveState();
  renderSkills();
  renderExperience();
  renderProjects();
  renderCertificates();
  closeModal();
}

function deleteSkill(id) {
  state.skills = state.skills.filter((skill) => skill.id !== Number(id));
  saveState();
  renderSkills();
}

function deleteExperience(id) {
  state.experience = state.experience.filter((item) => item.id !== Number(id));
  saveState();
  renderExperience();
}

function deleteProject(id) {
  state.projects = state.projects.filter((item) => item.id !== Number(id));
  saveState();
  renderProjects();
}

function renderCertificates() {
  const container = document.getElementById('certifications-track');
  if (!container) return;

  container.innerHTML = state.certificates
    .map((certificate) => `
      <article class="cert-card glass-card ${certificate.id === 1 ? 'active' : ''}">
        <div class="cert-card-actions">
          <button class="mini-action" type="button" data-action="edit-certificate" data-id="${certificate.id}" aria-label="Edit certificate">✎</button>
          <button class="delete-action" type="button" data-action="delete-certificate" data-id="${certificate.id}" aria-label="Delete certificate">×</button>
        </div>
        <h3>${escapeHtml(certificate.title)}</h3>
        <p>${escapeHtml(certificate.description)}</p>
        ${certificate.file ? `<p class="field-note">Attachment: ${escapeHtml(certificate.file.name)}</p>` : ''}
      </article>
    `)
    .join('');

  container.querySelectorAll('[data-action="edit-certificate"]').forEach((button) => {
    button.addEventListener('click', () => openModal('certificate', button.dataset.id));
  });

  container.querySelectorAll('[data-action="delete-certificate"]').forEach((button) => {
    button.addEventListener('click', () => deleteCertificate(button.dataset.id));
  });

  const certificateCards = container.querySelectorAll('.cert-card');
  if (certificateCards.length) {
    certificateCards[0].classList.add('active');
  }

  const cards = Array.from(certificateCards);
  let activeCertificateIndex = 0;
  const showCertificate = (index) => {
    cards.forEach((card, cardIndex) => card.classList.toggle('active', cardIndex === index));
  };

  document.querySelectorAll('.carousel-btn').forEach((button) => {
    button.onclick = () => {
      const direction = button.dataset.direction === 'next' ? 1 : -1;
      activeCertificateIndex = (activeCertificateIndex + direction + cards.length) % cards.length;
      showCertificate(activeCertificateIndex);
    };
  });
}

function deleteCertificate(id) {
  state.certificates = state.certificates.filter((certificate) => certificate.id !== Number(id));
  saveState();
  renderCertificates();
}

function handleResumeUpload(event) {
  const [file] = event.target.files || [];
  if (!file) return;

  const isTextFile = file.type.startsWith('text/') || /\.(txt|md|json)$/i.test(file.name);
  const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
  const reader = new FileReader();

  reader.onload = () => {
    const previewUrl = URL.createObjectURL(file);
    const resumeFile = {
      name: file.name,
      size: file.size,
      type: file.type || (isPdf ? 'application/pdf' : ''),
      data: reader.result,
      previewUrl
    };

    if (isTextFile) {
      const textReader = new FileReader();
      textReader.onload = () => {
        resumeFile.previewText = textReader.result;
        state.resume.file = resumeFile;
        saveState();
        renderResume();
      };
      textReader.readAsText(file);
    } else {
      state.resume.file = resumeFile;
      saveState();
      renderResume();
    }
  };

  reader.readAsDataURL(file);
}

document.querySelectorAll('.add-item-btn').forEach((button) => {
  button.addEventListener('click', () => openModal(button.dataset.type));
});

const modalClose = document.getElementById('modal-close');
if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

const modal = document.getElementById('item-modal');
if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
}

const itemForm = document.getElementById('item-form');
if (itemForm) {
  itemForm.addEventListener('submit', handleItemSubmit);
}

const uploadResumeBtn = document.getElementById('upload-resume-btn');
const resumeInput = document.getElementById('resume-input');

if (uploadResumeBtn && resumeInput) {
  uploadResumeBtn.addEventListener('click', () => resumeInput.click());
  resumeInput.addEventListener('change', handleResumeUpload);
}

function openResumeModal() {
  const modal = document.getElementById('resume-modal');
  if (!modal) return;
  document.getElementById('resume-form-name').value = state.resume.name;
  document.getElementById('resume-form-title').value = state.resume.title;
  document.getElementById('resume-form-summary').value = state.resume.summary.join('\n');
  modal.hidden = false;
  document.body.classList.add('modal-open');
}

function closeResumeModal() {
  const modal = document.getElementById('resume-modal');
  if (modal) {
    modal.hidden = true;
  }
  document.body.classList.remove('modal-open');
}

function handleResumeSubmit(event) {
  event.preventDefault();
  state.resume.name = document.getElementById('resume-form-name').value.trim();
  state.resume.title = document.getElementById('resume-form-title').value.trim();
  state.resume.summary = document.getElementById('resume-form-summary').value.split('\n').map((item) => item.trim()).filter(Boolean);
  saveState();
  renderResume();
  closeResumeModal();
}

function renderHero() {
  const name = document.getElementById('hero-name');
  const role = document.getElementById('hero-role');
  const tagline = document.getElementById('hero-tagline');
  const tagsContainer = document.getElementById('hero-tags');

  if (name) name.textContent = state.hero.name;
  if (role) role.textContent = state.hero.role;
  if (tagline) tagline.textContent = state.hero.tagline;
  if (tagsContainer) {
    tagsContainer.innerHTML = state.hero.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('');
  }
}

function openHeroModal() {
  const modal = document.getElementById('hero-modal');
  if (!modal) return;
  document.getElementById('hero-form-name').value = state.hero.name;
  document.getElementById('hero-form-role').value = state.hero.role;
  document.getElementById('hero-form-tagline').value = state.hero.tagline;
  document.getElementById('hero-form-tags').value = state.hero.tags.join(', ');
  modal.hidden = false;
  document.body.classList.add('modal-open');
}

function closeHeroModal() {
  const modal = document.getElementById('hero-modal');
  if (modal) {
    modal.hidden = true;
  }
  document.body.classList.remove('modal-open');
}

function handleHeroSubmit(event) {
  event.preventDefault();
  state.hero = {
    name: document.getElementById('hero-form-name').value.trim(),
    role: document.getElementById('hero-form-role').value.trim(),
    tagline: document.getElementById('hero-form-tagline').value.trim(),
    tags: document.getElementById('hero-form-tags').value.split(',').map((tag) => tag.trim()).filter(Boolean)
  };
  saveState();
  renderHero();
  closeHeroModal();
}

const editHeroBtn = document.getElementById('edit-hero-btn');
const editResumeBtn = document.getElementById('edit-resume-btn');
const heroModal = document.getElementById('hero-modal');
const heroModalClose = document.getElementById('hero-modal-close');
const heroForm = document.getElementById('hero-form');
const resumeModal = document.getElementById('resume-modal');
const resumeModalClose = document.getElementById('resume-modal-close');
const resumeForm = document.getElementById('resume-form');

if (editHeroBtn) {
  editHeroBtn.addEventListener('click', openHeroModal);
}

if (heroModalClose) {
  heroModalClose.addEventListener('click', closeHeroModal);
}

if (heroModal) {
  heroModal.addEventListener('click', (event) => {
    if (event.target === heroModal) closeHeroModal();
  });
}

if (heroForm) {
  heroForm.addEventListener('submit', handleHeroSubmit);
}

if (editResumeBtn) {
  editResumeBtn.addEventListener('click', openResumeModal);
}

if (resumeModalClose) {
  resumeModalClose.addEventListener('click', closeResumeModal);
}

if (resumeModal) {
  resumeModal.addEventListener('click', (event) => {
    if (event.target === resumeModal) closeResumeModal();
  });
}

if (resumeForm) {
  resumeForm.addEventListener('submit', handleResumeSubmit);
}

renderHero();
renderSkills();
renderExperience();
renderProjects();
renderCertificates();
renderResume();
