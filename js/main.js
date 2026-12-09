/* ==========================================================================
   GRUPO EMPRESARIAL ABRACOR — Interactive Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- 1. Scroll Progress & Navbar State ---------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.navbar__link');
  const sections = document.querySelectorAll('main section[id]');

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (navbar) {
      navbar.classList.toggle('is-scrolled', scrollTop > 24);
    }

    // Active section highlight
    let currentId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('is-active', href === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ---------- 2. Mobile Menu Toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  const closeMobileMenu = () => {
    navToggle?.classList.remove('is-open');
    navMenu?.classList.remove('is-open');
    navToggle?.setAttribute('aria-expanded', 'false');
  };

  navToggle?.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* ---------- 3. Scroll Reveal Observer ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el, idx) => {
      if (el.classList.contains('service-card')) {
        el.style.transitionDelay = `${(idx % 4) * 70}ms`;
      }
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- 4. Hero Strategic Card Switcher ---------- */
  const heroSlides = [
    {
      tag: '// VISIÓN INTEGRAL',
      title: '8 áreas de especialidad bajo una misma dirección',
      desc: 'Centralizamos la consultoría fiscal, legal, financiera, operativa y tecnológica para que tu organización tome decisiones con certidumbre.'
    },
    {
      tag: '// CONTINUIDAD EMPRESARIAL',
      title: 'Orden administrativo y solidez jurídica',
      desc: 'Contribuimos al fortalecimiento operativo, control financiero y cumplimiento normativo para impulsar el desarrollo sostenible de tu empresa.'
    },
    {
      tag: '// ACOMPAÑAMIENTO EXPERTO',
      title: 'Especialistas coordinados para cada proyecto',
      desc: 'Cada requerimiento se canaliza al área técnica correspondiente con seguimiento puntual y comunicación clara de avances.'
    }
  ];

  const heroDots = document.querySelectorAll('.hero-dot');
  const heroTag = document.getElementById('heroSlideTag');
  const heroTitle = document.getElementById('heroSlideTitle');
  const heroDesc = document.getElementById('heroSlideDesc');
  let currentHeroSlide = 0;
  let heroTimer;

  const setHeroSlide = (index) => {
    currentHeroSlide = index;
    const data = heroSlides[index];
    if (!data || !heroTag || !heroTitle || !heroDesc) return;

    heroTitle.style.opacity = '0';
    heroDesc.style.opacity = '0';

    setTimeout(() => {
      heroTag.textContent = data.tag;
      heroTitle.textContent = data.title;
      heroDesc.textContent = data.desc;
      heroTitle.style.opacity = '1';
      heroDesc.style.opacity = '1';
    }, 180);

    heroDots.forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  };

  const startHeroRotation = () => {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => {
      const next = (currentHeroSlide + 1) % heroSlides.length;
      setHeroSlide(next);
    }, 6000);
  };

  heroDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.slide);
      setHeroSlide(idx);
      startHeroRotation();
    });
  });

  startHeroRotation();

  /* ---------- 5. Nosotros Tabs (Quiénes somos / Misión / Visión) ---------- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      tabPanels.forEach((panel) => {
        const isMatch = panel.id === `tab-${target}`;
        panel.classList.toggle('is-active', isMatch);
        panel.hidden = !isMatch;
      });
    });
  });

  /* ---------- 6. Enfoque de Trabajo: 5-Stage Interactive Stepper ---------- */
  const stepsData = [
    {
      num: '01',
      title: 'Conocimiento de las necesidades y objetivos del cliente',
      desc: 'Escuchamos a fondo el contexto operativo, fiscal, legal o tecnológico de tu organización para entender tus prioridades y metas estratégicas.'
    },
    {
      num: '02',
      title: 'Identificación del área o áreas de especialidad involucradas',
      desc: 'Evaluamos el requerimiento desde una perspectiva multidisciplinaria para asignar a los especialistas indicados en cada materia.'
    },
    {
      num: '03',
      title: 'Definición del alcance del servicio y de los requerimientos de información',
      desc: 'Establecemos objetivos claros, entregables precisos y la documentación necesaria para iniciar la ejecución sin contratiempos.'
    },
    {
      num: '04',
      title: 'Desarrollo, coordinación o implementación de las actividades acordadas',
      desc: 'Ejecutamos las estrategias jurídicas, contables, administrativas, financieras o tecnológicas bajo supervisión técnica continua.'
    },
    {
      num: '05',
      title: 'Seguimiento de los asuntos y comunicación de avances conforme al servicio contratado',
      desc: 'Mantenemos comunicación transparente sobre el progreso, resultados e indicadores clave hasta la conclusión satisfactoria del asunto.'
    }
  ];

  const stepBtns = document.querySelectorAll('.step-btn');
  const stepNumEl = document.getElementById('stepNumber');
  const stepTitleEl = document.getElementById('stepTitle');
  const stepDescEl = document.getElementById('stepDesc');
  const stepFillEl = document.getElementById('stepProgressFill');

  const setActiveStep = (index) => {
    const step = stepsData[index];
    if (!step) return;

    stepBtns.forEach((btn, i) => {
      const active = i === index;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (stepNumEl) stepNumEl.textContent = step.num;
    if (stepTitleEl) stepTitleEl.textContent = step.title;
    if (stepDescEl) stepDescEl.textContent = step.desc;
    if (stepFillEl) stepFillEl.style.width = `${((index + 1) / stepsData.length) * 100}%`;
  };

  stepBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveStep(Number(btn.dataset.step));
    });
  });

  /* ---------- 7. Servicios Detail Modal ---------- */
  const servicesData = {
    fiscal: {
      num: '// ÁREA 01',
      title: 'Servicios fiscales y contables',
      desc: 'Asesoría fiscal-contable y administrativa, servicios de contabilidad y auditoría, así como apoyo en la implementación de sistemas contables y administrativos. Buscamos contribuir al control y la organización de la información financiera y contable de las empresas.',
      bullets: [
        'Asesoría fiscal, contable y administrativa continua',
        'Servicios de contabilidad general y auditoría',
        'Implementación de sistemas contables y administrativos',
        'Control y organización de información financiera'
      ]
    },
    legal: {
      num: '// ÁREA 02',
      title: 'Servicios legales y corporativos',
      desc: 'Consultoría y asesoría legal en materias fiscal, administrativa, bancaria, mercantil, corporativa, civil, financiera y otras ramas del derecho. Incluye servicios de gestión, elaboración de contratos y, cuando corresponda, representación y defensa legal conforme a las necesidades del cliente.',
      bullets: [
        'Asesoría jurídica fiscal, mercantil, corporativa, bancaria y civil',
        'Elaboración y revisión estratégica de contratos',
        'Servicios de gestión corporativa ante autoridades',
        'Representación y defensa legal especializada'
      ]
    },
    administracion: {
      num: '// ÁREA 03',
      title: 'Administración y gestión empresarial',
      desc: 'Asesoría en organización, dirección, administración, planeación, supervisión y control de empresas. Apoyamos la revisión y mejora de procesos administrativos y operativos para contribuir al funcionamiento de las organizaciones.',
      bullets: [
        'Organización, dirección y planeación estratégica',
        'Supervisión y control interno de empresas',
        'Revisión y optimización de procesos administrativos',
        'Mejora continua en operaciones organizacionales'
      ]
    },
    rh: {
      num: '// ÁREA 04',
      title: 'Recursos humanos y capacitación',
      desc: 'Servicios de consultoría en recursos humanos, apoyo en procesos relacionados con personal, elaboración de contratos, exámenes psicométricos y capacitación laboral. También contemplamos cursos, seminarios y entrenamiento en áreas administrativas y de gestión.',
      bullets: [
        'Consultoría y gestión integral de capital humano',
        'Elaboración de contratos laborales y evaluaciones psicométricas',
        'Programas de capacitación laboral y desarrollo',
        'Cursos, seminarios y entrenamiento administrativo y directivo'
      ]
    },
    finanzas: {
      num: '// ÁREA 05',
      title: 'Finanzas y gestión de riesgos',
      desc: 'Consultoría y desarrollo de soluciones financieras, implementación de sistemas de gestión financiera y análisis de riesgos, así como estudios técnicos y económicos relacionados con las necesidades de cada cliente.',
      bullets: [
        'Desarrollo de soluciones financieras a la medida',
        'Implementación de sistemas de gestión financiera',
        'Análisis y mitigación de riesgos empresariales',
        'Estudios técnicos y económicos especializados'
      ]
    },
    tecnologia: {
      num: '// ÁREA 06',
      title: 'Tecnología, software y ciberseguridad',
      desc: 'Desarrollo y mantenimiento de software, implementación de sistemas de gestión de información y soluciones de ciberseguridad. Estas herramientas buscan facilitar la administración de información y fortalecer los procesos tecnológicos de las organizaciones.',
      bullets: [
        'Desarrollo y mantenimiento de software empresarial',
        'Implementación de sistemas de gestión de información',
        'Soluciones de ciberseguridad y protección de activos',
        'Fortalecimiento de la infraestructura tecnológica'
      ]
    },
    pi: {
      num: '// ÁREA 07',
      title: 'Propiedad intelectual y gestión especializada',
      desc: 'Asesoría y consultoría en materia de derechos de autor, propiedad industrial, patentes, marcas y nombres comerciales, así como gestiones y representación ante autoridades administrativas y judiciales en los asuntos correspondientes.',
      bullets: [
        'Registro y protección de marcas, patentes y nombres comerciales',
        'Asesoría en derechos de autor y propiedad industrial',
        'Gestiones y trámites ante autoridades administrativas',
        'Representación en asuntos administrativos y judiciales'
      ]
    },
    representacion: {
      num: '// ÁREA 08',
      title: 'Representación e intermediación comercial',
      desc: 'Servicios de mediación, intermediación y comisiones mercantiles, así como representación de personas físicas y morales en los términos y alcances que correspondan a cada operación.',
      bullets: [
        'Mediación e intermediación comercial estratégica',
        'Gestión de comisiones mercantiles',
        'Representación de personas físicas y morales',
        'Acompañamiento integral en operaciones comerciales'
      ]
    }
  };

  const serviceModal = document.getElementById('serviceModal');
  const privacyModal = document.getElementById('privacyModal');
  const modalNum = document.getElementById('modalServiceNum');
  const modalTitle = document.getElementById('modalServiceTitle');
  const modalDesc = document.getElementById('modalServiceDesc');
  const modalList = document.getElementById('modalServiceList');
  const modalSelectBtn = document.getElementById('modalSelectServiceBtn');
  const areaSelect = document.getElementById('area');

  let activeServiceKey = '';

  const openModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeAllModals = () => {
    [serviceModal, privacyModal].forEach((m) => {
      if (m) m.hidden = true;
    });
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.service-card').forEach((card) => {
    const triggerOpen = () => {
      const key = card.dataset.service;
      const data = servicesData[key];
      if (!data) return;

      activeServiceKey = key;
      if (modalNum) modalNum.textContent = data.num;
      if (modalTitle) modalTitle.textContent = data.title;
      if (modalDesc) modalDesc.textContent = data.desc;
      if (modalList) {
        modalList.innerHTML = data.bullets.map((item) => `<li>${item}</li>`).join('');
      }
      openModal(serviceModal);
    };

    card.addEventListener('click', triggerOpen);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerOpen();
      }
    });
  });

  modalSelectBtn?.addEventListener('click', () => {
    closeAllModals();
    if (areaSelect && activeServiceKey) {
      areaSelect.value = activeServiceKey;
    }
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('openPrivacyModal')?.addEventListener('click', () => {
    openModal(privacyModal);
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeAllModals);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  /* ---------- 8. Contact Form Validation & Feedback ---------- */
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!formFeedback) return;

    const nombre = document.getElementById('nombre')?.value.trim();
    const correo = document.getElementById('correo')?.value.trim();
    const mensaje = document.getElementById('mensaje')?.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formFeedback.className = 'form-feedback';

    if (!nombre || !correo || !mensaje) {
      formFeedback.textContent = 'Por favor completa los campos obligatorios (*).';
      formFeedback.classList.add('is-error');
      return;
    }

    if (!emailRegex.test(correo)) {
      formFeedback.textContent = 'Por favor ingresa un correo electrónico válido.';
      formFeedback.classList.add('is-error');
      return;
    }

    formFeedback.textContent = '¡Gracias por contactarnos! Hemos recibido tu solicitud y un especialista de ABRACOR se pondrá en contacto contigo.';
    formFeedback.classList.add('is-success');
    contactForm.reset();
  });
});
