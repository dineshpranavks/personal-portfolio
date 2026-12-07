/**
 * Dinesh Pranav K S - Personal Portfolio Website Script
 * Fully client-side interactive logics
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Define Projects Database for Modal Display
  const PROJECTS_DATABASE = {
    project1: {
      title: "LittleLink",
      category: "Backend",
      tag: "Backend",
      date: "2026",
      desc: "LittleLink is a production-grade URL Shortener REST API service built with Spring Boot. It provides cryptographically secure Base62 link shortening, custom vanity aliases, HTTP 302 redirection, link expiration controls, and concurrency-safe click analytics with full audit logging.",
      
      features: [
        "Cryptographically secure 7-character Base62 code generation with automatic collision handling, custom vanity aliases, and reserved-route protection.",
        "Real-time click analytics and audit logging capturing timestamps, client IP (X-Forwarded-For), User-Agent, and Referer via atomic database updates.",
        "Full link lifecycle management including configurable TTL/expiration timestamps (410 Gone), soft deactivation, pagination, and cascading deletion.",
        "Automated 38-test JUnit & MockMvc suite backed by a GitHub Actions CI pipeline for continuous build, test, and JAR packaging."
      ],
      skills: ["Java 21", "Spring Boot 4", "Spring Data JPA",  "H2 Database", "Maven", "GitHub Actions"],
      liveLink: "https://github.com/dineshpranavks/LittleLink",
      codeLink: "https://github.com/dineshpranavks/LittleLink"
    },
    project2: {
      title: "Movie Ticket Booking System",
      category: "Console",
      tag: "Console",
      date: "2026",
      desc: "A console-based movie ticket booking application that streamlines cinema management and ticket reservations. Users can browse and filter movies, view live seat layouts, book tickets with tiered pricing, and leave verified reviews — all powered by a modular Java MVC and Service-Repository architecture.",
      features: [
        "Interactive seat selection map with synchronized concurrency control to prevent double-booking.",
        "End-to-end booking flow featuring tiered seat pricing, payment handling, digital ticket generation, and cancellation refunds.",
        "Role-based workflows for admins (movies, theatres, screens, showtimes) and users (search, filtering, booking history, ratings & reviews).",
        "Clean MVC & Service-Repository architecture with Maven build automation and JUnit 5 unit tests for CI."
      ],
      skills: ["Java 21", "Maven", "JUnit", "MVC Architecture"],
      liveLink: "https://github.com/dineshpranavks/Movie_Ticket_booking_System",
      codeLink: "https://github.com/dineshpranavks/Movie_Ticket_booking_System"
    },
    project3: {
      title: "Poltergeist",
      category: "Full-Stack",
      tag: "Fullstack",
      date: "2026",
      desc: "Poltergeist is an autonomous WhatsApp CRM and deal-pipeline engine built for small businesses. It ingests Meta WhatsApp Cloud API webhooks through Upstash Redis Streams, extracts structured deal stages, amounts, and reply drafts with Gemini AI, and updates a live-polling Kanban dashboard backed by Neon PostgreSQL and pgvector.",
      features: [
        "Idempotent Meta WhatsApp webhook ingestion with HMAC-SHA256 verification and post-commit Redis Stream queuing.",
        "Autonomous Gemini AI extraction (ChatAnalysisResult) with confidence-gated deal mutations and an immutable audit trail.",
        "Natural-language semantic search across customer conversations powered by 768-dimensional pgvector embeddings.",
        "Live-polling HTMX + Thymeleaf Kanban board with a 24-hour WhatsApp SLA watcher, Human-in-the-Loop reply approval, and a built-in Live WhatsApp Simulator."
      ],
      skills: ["Spring Boot 4", "Spring AI", "Neon PostgreSQL", "pgvector", "Upstash Redis", "Thymeleaf", "HTMX", "Docker"],
      liveLink: "https://github.com/dineshpranavks/Poltergeist",
      codeLink: "https://github.com/dineshpranavks/Poltergeist"
    },
    project4: {
      title: "Project Collaboration and Management Platform",
      category: "Full-Stack",
      tag: "Fullstack",
      img: "assets/project4.png",
      date: "2024",
      desc: "It is an AI-powered project management and team collaboration platform designed for academic institutions and software development teams. It provides a centralized workspace for managing projects, coordinating team activities, sharing resources, and monitoring project progress. The platform integrates real-time communication, task management, faculty monitoring, and AI-powered analysis to simplify collaborative project development.",
      features: [
        "Centralized Team Collaboration: Dedicated project workspaces with real-time discussions, announcements, notifications, and resource sharing.",
        "AI-Powered Progress Analysis: Gemini AI analyzes project activities and code contributions to generate automated weekly progress summaries and insights.",
        "Integrated Code Workspace: Provides quick access to VS Code Web, GitHub, Microsoft Word Online, and PowerPoint Online for coding, version control, and documentation.",
        "Faculty Monitoring & Evaluation: Enables faculty members to monitor team activities, review weekly submissions, provide feedback, and evaluate project progress.",
        "Real-Time Notifications: Instant notifications for messages, mentions, task assignments, announcements, and important project updates",
        "Secure Role-Based Access: Authentication and permission management for students, team leaders, and faculty members."
      ],
      skills: ["React.js", "Node.js", "Express.js", "MongoDB", "Firebase", "Tailwind CSS", "Gemini AI", "GitHub API"],
      liveLink: "https://github.com/dineshpranavks/project_management",
      codeLink: "https://github.com/dineshpranavks/project_management"
    }
  };

  /* ==========================================================================
     THEME SWITCHING (DARK / LIGHT MODE)
     ========================================================================== */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;

  // Initialize theme from LocalStorage or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'light' || (!savedTheme && !systemPrefersDark)) {
    htmlElement.classList.remove('dark');
    htmlElement.classList.add('light');
  } else {
    htmlElement.classList.add('dark');
    htmlElement.classList.remove('light');
  }

  // Toggle Action
  themeToggleBtn.addEventListener('click', () => {
    if (htmlElement.classList.contains('dark')) {
      htmlElement.classList.remove('dark');
      htmlElement.classList.add('light');
      localStorage.setItem('theme', 'light');
    } else {
      htmlElement.classList.remove('light');
      htmlElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  });

  /* ==========================================================================
     MOBILE DRAWER MENU
     ========================================================================== */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
  const mobileDrawerLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleMobileMenu = () => {
    const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
    mobileNavDrawer.classList.toggle('open');
    mobileNavDrawer.setAttribute('aria-hidden', isExpanded);
    
    // Lock scrolling on main page when drawer is open
    document.body.style.overflow = isExpanded ? 'auto' : 'hidden';
  };

  mobileMenuBtn.addEventListener('click', toggleMobileMenu);

  mobileDrawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Close menu and drawer on link selection
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileNavDrawer.classList.remove('open');
      mobileNavDrawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = 'auto';
    });
  });

  // Handle resizing window: close drawer if desktop dimensions reached
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mobileNavDrawer.classList.contains('open')) {
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileNavDrawer.classList.remove('open');
      mobileNavDrawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = 'auto';
    }
  });

  /* ==========================================================================
     STYLING HEADER ON SCROLL
     ========================================================================== */
  const mainHeader = document.getElementById('main-header');

  const handleHeaderScroll = () => {
    if (window.scrollY > 50) {
      mainHeader.classList.add('scrolled');
    } else {
      mainHeader.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll(); // Trigger initial state check

  /* ==========================================================================
     DYNAMIC TYPING EFFECT (HERO)
     ========================================================================== */
  const typewriterText = document.getElementById('typewriter');
  if (typewriterText) {
    const words = JSON.parse(typewriterText.getAttribute('data-words'));
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const type = () => {
      const currentWord = words[wordIndex];
      
      if (isDeleting) {
        // Remove character
        typewriterText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // Speed up when deleting
      } else {
        // Add character
        typewriterText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
      }

      // Handle full word typing completion
      if (!isDeleting && charIndex === currentWord.length) {
        typingSpeed = 2000; // Pause at end of word
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typingSpeed = 400; // Pause before starting next word
      }

      setTimeout(type, typingSpeed);
    };

    // Kick off typing loop
    setTimeout(type, 1000);
  }

  /* ==========================================================================
     VIEWPORT OBSERVER FOR ANIMATIONS & NAVIGATION ACTIVE STATE
     ========================================================================== */
  const scrollElements = document.querySelectorAll('.animate-on-scroll');
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.nav-link');

  // Animation Observer
  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
        animObserver.unobserve(entry.target); // Trigger once
      }
    });
  }, {
    root: null,
    threshold: 0.12,
    rootMargin: "0px 0px -50px 0px"
  });

  scrollElements.forEach(el => animObserver.observe(el));

  // Navigation Active Section Tracker
  const navSectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        desktopNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    root: null,
    threshold: 0.45,
    rootMargin: "-10% 0px -30% 0px"
  });

  sections.forEach(sec => navSectionObserver.observe(sec));

  /* ==========================================================================
     PROJECT GALLERY CATEGORY FILTER
     ========================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle button states
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        // Use smooth scaling animations during transition
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.92)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300); // Match timing with transition speeds
        }
      });
    });
  });

  /* ==========================================================================
     PROJECT DETAILS MODAL DIALOG SYSTEM
     ========================================================================== */
  const projectModal = document.getElementById('project-modal');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const closeModalBtn = document.getElementById('modal-close');
  
  // Elements inside Modal to render
  const modalTag = document.getElementById('modal-project-tag');
  const modalTitle = document.getElementById('modal-project-title');
  const modalDesc = document.getElementById('modal-project-desc');
  const modalFeatures = document.getElementById('modal-project-features');
  const modalSkills = document.getElementById('modal-project-skills');
  const modalDate = document.getElementById('modal-project-date');
  const modalLiveLink = document.getElementById('modal-live-link');
  const modalCodeLink = document.getElementById('modal-code-link');

  const openProjectModal = (projectId) => {
    const data = PROJECTS_DATABASE[projectId];
    if (!data) return;

    // Fill Modal Information
    modalTag.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDesc.innerHTML = `<p>${data.desc}</p>`;
    modalDate.textContent = data.date;

    // Features Bullets
    modalFeatures.innerHTML = '';
    data.features.forEach(feat => {
      const li = document.createElement('li');
      li.textContent = feat;
      modalFeatures.appendChild(li);
    });

    // Tech Tags
    modalSkills.innerHTML = '';
    data.skills.forEach(skill => {
      const span = document.createElement('span');
      span.textContent = skill;
      modalSkills.appendChild(span);
    });

    // Buttons
    modalLiveLink.href = data.liveLink;
    modalCodeLink.href = data.codeLink;

    // Open Modal display classes
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
    
    // Focus Close Button for accessibility
    setTimeout(() => closeModalBtn.focus(), 100);
  };

  const closeProjectModal = () => {
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto'; // Enable scrolling
  };

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const projectId = e.currentTarget.getAttribute('data-project');
      openProjectModal(projectId);
    });
  });

  closeModalBtn.addEventListener('click', closeProjectModal);

  // Close when clicking overlay backdrop
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      closeProjectModal();
    }
  });

  // Close on Escape Key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.classList.contains('open')) {
      closeProjectModal();
    }
  });

  /* ==========================================================================
     RESUME PREVIEW MODAL SYSTEM
     ========================================================================== */
  const RESUME_CONFIG = {
    filePath: 'assets/Dinesh_Pranav_Resume.pdf',
    downloadName: 'Dinesh_Pranav_Resume.pdf'
  };

  const resumeTriggerBtn = document.getElementById('download-resume-btn');
  const resumeModal = document.getElementById('resume-modal');
  const resumeCloseBtn = document.getElementById('resume-modal-close');
  const resumeDownloadLink = document.getElementById('resume-download-link');
  const resumePrintBtn = document.getElementById('resume-print-btn');
  const resumePdfFrame = document.getElementById('resume-pdf-frame');

  if (resumeTriggerBtn && resumeModal && resumePdfFrame) {
    let lastFocusedElement = null;
    let previousBodyOverflow = '';

    // Apply configurable resume path in one place
    resumeTriggerBtn.setAttribute('href', RESUME_CONFIG.filePath);
    if (resumeDownloadLink) {
      resumeDownloadLink.setAttribute('href', RESUME_CONFIG.filePath);
      resumeDownloadLink.setAttribute('download', RESUME_CONFIG.downloadName);
    }

    const handleResumeKeydown = (e) => {
      if (e.key === 'Escape' && resumeModal.classList.contains('open')) {
        closeResumeModal();
      }
    };

    const openResumeModal = () => {
      lastFocusedElement = document.activeElement;
      previousBodyOverflow = document.body.style.overflow;

      if (!resumePdfFrame.getAttribute('src')) {
        resumePdfFrame.setAttribute('src', RESUME_CONFIG.filePath);
      }

      resumeModal.classList.add('open');
      resumeModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      document.addEventListener('keydown', handleResumeKeydown);
      setTimeout(() => resumeCloseBtn?.focus(), 100);
    };

    const closeResumeModal = () => {
      resumeModal.classList.remove('open');
      resumeModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = previousBodyOverflow;

      document.removeEventListener('keydown', handleResumeKeydown);
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    };

    resumeTriggerBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openResumeModal();
    });

    resumeCloseBtn?.addEventListener('click', closeResumeModal);

    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) {
        closeResumeModal();
      }
    });

    resumePrintBtn?.addEventListener('click', () => {
      try {
        if (resumePdfFrame.contentWindow) {
          resumePdfFrame.contentWindow.focus();
          resumePdfFrame.contentWindow.print();
          return;
        }
      } catch (err) {
        // Fallback if browser restricts iframe printing
      }
      const printWindow = window.open(RESUME_CONFIG.filePath, '_blank', 'noopener,noreferrer');
      if (printWindow) {
        printWindow.addEventListener('load', () => {
          printWindow.print();
        }, { once: true });
      }
    });
  }

  /* ==========================================================================
     CONTACT FORM REAL-TIME VALIDATION & EMAIL SUBMISSION (EMAILJS)
     ========================================================================== */
  const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
  const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
  const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

  if (typeof emailjs !== 'undefined') {
    emailjs.init({
      publicKey: EMAILJS_PUBLIC_KEY
    });
  }

  const contactForm = document.getElementById('portfolio-contact-form');
  const formSuccessBox = document.getElementById('form-success-box');
  const formSubmitError = document.getElementById('form-submit-error');
  const resetFormBtn = document.getElementById('reset-form-btn');
  const submitBtn = document.getElementById('form-submit-btn');

  if (contactForm && submitBtn) {
  const submitText = submitBtn.querySelector('span');
  const submitIcon = submitBtn.querySelector('.icon-send');
  const submitSpinner = submitBtn.querySelector('.form-spinner');

  const fields = {
    name: {
      input: document.getElementById('contact-name'),
      error: document.getElementById('name-error'),
      validate: (val) => val.trim().length > 0
    },
    email: {
      input: document.getElementById('contact-email'),
      error: document.getElementById('email-error'),
      validate: (val) => {
        const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return regex.test(val.trim());
      }
    },
    subject: {
      input: document.getElementById('contact-subject'),
      error: document.getElementById('subject-error'),
      validate: (val) => val.trim().length > 0
    },
    message: {
      input: document.getElementById('contact-message'),
      error: document.getElementById('message-error'),
      validate: (val) => val.trim().length > 0
    }
  };

  // Real-time input listener: remove validation errors if correct
  Object.keys(fields).forEach(key => {
    const field = fields[key];
    field.input.addEventListener('input', () => {
      if (field.validate(field.input.value)) {
        field.input.parentElement.classList.remove('invalid');
      }
    });
  });

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    let isFormValid = true;
    formSubmitError.classList.add('hidden');
    formSubmitError.textContent = '';

    // Validate all fields
    Object.keys(fields).forEach(key => {
      const field = fields[key];
      const isValid = field.validate(field.input.value);
      if (!isValid) {
        field.input.parentElement.classList.add('invalid');
        isFormValid = false;
      } else {
        field.input.parentElement.classList.remove('invalid');
      }
    });

    if (!isFormValid) return;

    submitBtn.disabled = true;
    submitText.textContent = "Sending Message...";
    submitIcon.classList.add('hidden');
    submitSpinner.classList.remove('hidden');

    try {
      if (typeof emailjs === 'undefined') {
        throw new Error('EmailJS SDK failed to load.');
      }

      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        contactForm
      );

      contactForm.classList.add('hidden');
      formSuccessBox.classList.remove('hidden');
      contactForm.reset();
    } catch (err) {
      console.error('EmailJS error:', err);
      formSubmitError.textContent = err?.text || err?.message || 'Failed to send message. Try again.';
      formSubmitError.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitText.textContent = "Submit Message";
      submitIcon.classList.remove('hidden');
      submitSpinner.classList.add('hidden');
    }
  });

  // Success Reset Action
  resetFormBtn?.addEventListener('click', () => {
    formSuccessBox.classList.add('hidden');
    contactForm.classList.remove('hidden');
  });
  }

  /* ==========================================================================
     BACK TO TOP & FOOTER
     ========================================================================== */
  const backToTopBtn = document.getElementById('back-to-top-btn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.style.opacity = '1';
      backToTopBtn.style.pointerEvents = 'auto';
      backToTopBtn.style.transform = 'translateY(0)';
    } else {
      backToTopBtn.style.opacity = '0';
      backToTopBtn.style.pointerEvents = 'none';
      backToTopBtn.style.transform = 'translateY(15px)';
    }
  });

  // Setup transition styling for back to top button init
  backToTopBtn.style.opacity = '0';
  backToTopBtn.style.pointerEvents = 'none';
  backToTopBtn.style.transform = 'translateY(15px)';
  backToTopBtn.style.transition = 'var(--transition-smooth)';

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});
