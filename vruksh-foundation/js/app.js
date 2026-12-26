/**
 * VRUKSH FOUNDATION - MAIN APPLICATION LOGIC
 * Coordinates UI, 3D Canvas, Data Binding, Pledge Tree, and Enquiry Forms
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initTimePresets();
  initAboutTabs();
  initCounters();
  initServices();
  initAnimalWorld();
  initParticipationForms();
  initImpactAnalytics();
  initPledgeTree();
  initFAQ();
  initModals();
  initEmergencySOS();
});

/* ==========================================================================
   1. NAVIGATION & SCROLL INTERACTIONS
   ========================================================================== */
function initNavbar() {
  const navbar = document.querySelector('.vruksh-navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const audioBtn = document.getElementById('audioToggleBtn');

  // Sticky nav on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link highlighting based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const targetLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => link.classList.remove('active'));
        if (targetLink) targetLink.classList.add('active');
      }
    });
  });

  // Mobile menu toggle
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const navWrapper = document.querySelector('.nav-links-wrapper');
  if (mobileBtn && navWrapper) {
    mobileBtn.addEventListener('click', () => {
      navWrapper.classList.toggle('active');
      const icon = mobileBtn.querySelector('i');
      if (icon) {
        if (navWrapper.classList.contains('active')) {
          icon.className = 'fas fa-times';
        } else {
          icon.className = 'fas fa-bars';
        }
      }
    });

    // Close mobile nav when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navWrapper.classList.remove('active');
        const icon = mobileBtn.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      });
    });
  }

  // Audio ambience synthesizer toggle
  if (audioBtn) {
    audioBtn.addEventListener('click', () => {
      if (window.vrukshAudio) {
        window.vrukshAudio.toggle();
      }
    });
  }

  // 3D Orbit exploration mode toggle
  const explore3DBtn = document.getElementById('explore3DModeBtn');
  if (explore3DBtn) {
    explore3DBtn.addEventListener('click', () => {
      if (window.vruksh3D) {
        window.vruksh3D.toggleOrbitControls();
      }
    });
  }
}

/* ==========================================================================
   2. TIME OF DAY PRESET SWITCHER
   ========================================================================== */
function initTimePresets() {
  const timeBtns = document.querySelectorAll('.time-btn');
  timeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      timeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const preset = btn.getAttribute('data-time');
      if (window.vruksh3D) {
        window.vruksh3D.setTimePreset(preset);
        showToast(`Sanctuary Atmosphere: ${btn.textContent}`);
      }
    });
  });
}

/* ==========================================================================
   3. ABOUT SECTION - VISION / MISSION / VALUES TABS
   ========================================================================== */
function initAboutTabs() {
  const tabBtns = document.querySelectorAll('.vmv-tab-btn');
  const tabPanes = document.querySelectorAll('.vmv-tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const target = btn.getAttribute('data-target');
      const pane = document.getElementById(target);
      if (pane) pane.classList.add('active');
    });
  });
}

/* ==========================================================================
   4. ANIMATED STATISTICS COUNTERS
   ========================================================================== */
function initCounters() {
  const counterElements = document.querySelectorAll('.counter-animate');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counterElements.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-target'), 10);
          const duration = 2200; // ms
          const stepTime = 30;
          const totalSteps = duration / stepTime;
          let currentStep = 0;

          const timer = setInterval(() => {
            currentStep++;
            const progress = currentStep / totalSteps;
            // Ease out quad
            const easeProgress = 1 - (1 - progress) * (1 - progress);
            const currentVal = Math.floor(easeProgress * target);
            counter.textContent = currentVal.toLocaleString();

            if (currentStep >= totalSteps) {
              counter.textContent = target.toLocaleString();
              clearInterval(timer);
            }
          }, stepTime);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.getElementById('impactStatsBar') || document.getElementById('about');
  if (statsSection) {
    observer.observe(statsSection);
  }
}

/* ==========================================================================
   5. OUR SERVICES – INTERACTIVE 3D CARDS & MODAL
   ========================================================================== */
function initServices() {
  const servicesGrid = document.getElementById('servicesGrid');
  if (!servicesGrid || !VRUKSH_DATA.services) return;

  servicesGrid.innerHTML = '';

  VRUKSH_DATA.services.forEach(service => {
    const card = document.createElement('div');
    card.className = 'service-card';
    card.innerHTML = `
      <div class="service-card-media">
        <img src="${service.image}" alt="${service.title}" loading="lazy">
        <span class="service-badge"><i class="fas fa-check-circle"></i> ${service.badge}</span>
        <div class="service-number">${service.number}</div>
      </div>
      <div class="service-card-body">
        <h3 class="service-title">${service.title}</h3>
        <p class="service-desc">${service.shortDesc}</p>
        <div class="service-card-footer">
          <button class="btn-service-explore" data-service-id="${service.id}">
            <span>Explore More</span>
            <i class="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    `;

    // Interactive 3D tilt effect on hover
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const tiltX = (y / rect.height) * -8;
      const tiltY = (x / rect.width) * 8;
      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });

    servicesGrid.appendChild(card);
  });

  // Service Modal Click Handler
  servicesGrid.addEventListener('click', (e) => {
    const exploreBtn = e.target.closest('.btn-service-explore');
    if (exploreBtn) {
      const serviceId = exploreBtn.getAttribute('data-service-id');
      openServiceDetailModal(serviceId);
    }
  });
}

function openServiceDetailModal(serviceId) {
  const service = VRUKSH_DATA.services.find(s => s.id === serviceId);
  if (!service) return;

  const modalBackdrop = document.getElementById('serviceModal');
  const modalTitle = document.getElementById('modalServiceTitle');
  const modalTagline = document.getElementById('modalServiceTagline');
  const modalStats = document.getElementById('modalServiceStats');
  const modalOverview = document.getElementById('modalServiceOverview');
  const modalFeatures = document.getElementById('modalServiceFeatures');
  const modalActionText = document.getElementById('modalServiceActionText');

  if (modalTitle) modalTitle.textContent = service.title;
  if (modalTagline) modalTagline.textContent = service.details.tagline;
  if (modalStats) modalStats.innerHTML = `<i class="fas fa-heart"></i> ${service.details.stats}`;
  if (modalOverview) modalOverview.textContent = service.details.overview;
  if (modalActionText) modalActionText.textContent = service.details.howYouCanHelp;

  if (modalFeatures) {
    modalFeatures.innerHTML = '';
    service.details.keyFeatures.forEach(feat => {
      const li = document.createElement('li');
      li.innerHTML = `<i class="fas fa-paw" style="color: var(--color-gold);"></i> <span>${feat}</span>`;
      modalFeatures.appendChild(li);
    });
  }

  modalBackdrop.classList.add('active');
}

/* ==========================================================================
   6. MEET THE ANIMALS – INTERACTIVE ANIMAL WORLD
   ========================================================================== */
function initAnimalWorld() {
  const categoryNav = document.getElementById('animalCategoryNav');
  if (!categoryNav || !VRUKSH_DATA.animalWorld) return;

  const categories = VRUKSH_DATA.animalWorld.categories;
  categoryNav.innerHTML = '';

  categories.forEach((cat, idx) => {
    const btn = document.createElement('button');
    btn.className = `category-pill ${idx === 0 ? 'active' : ''}`;
    btn.setAttribute('data-category', cat.id);
    btn.innerHTML = `<i class="fas ${cat.icon}"></i> <span>${cat.name}</span>`;
    categoryNav.appendChild(btn);

    btn.addEventListener('click', () => {
      document.querySelectorAll('.category-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      loadCategoryData(cat.id);
    });
  });

  // Load first category default (Dogs)
  loadCategoryData('dogs');
}

function loadCategoryData(categoryId) {
  const category = VRUKSH_DATA.animalWorld.categories.find(c => c.id === categoryId);
  if (!category) return;

  // 1. Update 3D Model
  if (window.animalInspector) {
    window.animalInspector.loadSpecies(categoryId);
  }

  // 2. Update Details Panel
  const titleEl = document.getElementById('speciesTitle');
  const taglineEl = document.getElementById('speciesTagline');
  const overviewEl = document.getElementById('speciesOverview');
  const challengesEl = document.getElementById('speciesChallengesList');
  const helpsEl = document.getElementById('speciesHelpsList');
  const profilesEl = document.getElementById('speciesProfilesGrid');

  if (titleEl) titleEl.textContent = category.name;
  if (taglineEl) taglineEl.textContent = category.tagline;
  if (overviewEl) overviewEl.textContent = category.speciesDescription;

  if (challengesEl) {
    challengesEl.innerHTML = '';
    category.challenges.forEach(ch => {
      const li = document.createElement('li');
      li.innerHTML = `<i class="fas fa-exclamation-triangle" style="color: #c0392b;"></i> <span>${ch}</span>`;
      challengesEl.appendChild(li);
    });
  }

  if (helpsEl) {
    helpsEl.innerHTML = '';
    category.howVrukshHelps.forEach(help => {
      const li = document.createElement('li');
      li.innerHTML = `<i class="fas fa-shield-alt" style="color: var(--color-earth-green);"></i> <span>${help}</span>`;
      helpsEl.appendChild(li);
    });
  }

  if (profilesEl) {
    profilesEl.innerHTML = '';
    category.profiles.forEach(profile => {
      const pCard = document.createElement('div');
      pCard.className = 'profile-card';
      pCard.innerHTML = `
        <div class="profile-image-box">
          <img src="${profile.image}" alt="${profile.name}" loading="lazy">
          <span class="profile-badge">${profile.badge}</span>
        </div>
        <div class="profile-body">
          <h5 class="profile-name">${profile.name}</h5>
          <div class="profile-meta">${profile.type} • ${profile.age}</div>
          <p class="profile-story">${profile.story}</p>
        </div>
      `;
      profilesEl.appendChild(pCard);
    });
  }
}

/* ==========================================================================
   7. JOIN THE MOVEMENT – FOUR PARTICIPATION PATHWAYS & FORMS
   ========================================================================== */
const FORM_CONFIGS = {
  volunteer: {
    title: "Join the Volunteer Squad",
    subtitle: "Give your time, skills, and heart to protect and care for vulnerable animals.",
    optionsLabel: "Area of Volunteering Interest",
    options: [
      "Field Animal Rescue & First Responder",
      "Shelter Animal Care & Grooming",
      "Veterinary Assistance & Post-Op Care",
      "Humane School Education & Awareness Drives",
      "Photography, Videography & Storytelling",
      "Legal Animal Cruelty Prevention"
    ],
    submitText: "Register as a Volunteer Guardian"
  },
  feed: {
    title: "Support an Animal Food Drive",
    subtitle: "Help ensure street dogs, cats, cows, and birds never sleep on an empty stomach.",
    optionsLabel: "Feeding Initiative to Support",
    options: [
      "Daily Street Dog Khichdi & Broth Drive",
      "Vruksh Gaushala Green Napier Grass & Fodder",
      "Urban Rooftop Bird Clay Water Baths & Grain",
      "Community Stray Feeder Monthly Grain Sacks",
      "Winter Warm Broth Distribution"
    ],
    submitText: "Submit Food Drive Pledge"
  },
  sponsor: {
    title: "Sponsor a Rescued Animal",
    subtitle: "Provide dedicated monthly food, medical care, and sanctuary to a permanent resident.",
    optionsLabel: "Sanctuary Resident to Sponsor",
    options: [
      "Paraplegic / Wheelchair Champion Dog (₹1,500/mo)",
      "Senior Retired Cow / Gaushala Calf (₹2,500/mo)",
      "Motherless Kitten Neonatal Incubator Care (₹1,200/mo)",
      "Rehabilitating Aviary Flight Bird (₹800/mo)",
      "Special Needs Amputee Goat (₹1,500/mo)"
    ],
    submitText: "Pledge Animal Sponsorship"
  },
  donor: {
    title: "Support Our Mission as a Donor",
    subtitle: "Invest in vital emergency hospital infrastructure, ambulances, and life-saving surgeries.",
    optionsLabel: "Donation Allocation Preference",
    options: [
      "Trauma Ambulance Rapid-Response Fleet",
      "Veterinary Surgical Equipment & Digital X-Ray",
      "Emergency Medicine & Vaccination Bank",
      "Sanctuary Habitat Expansion & Warm Night Barns",
      "General Unrestricted Animal Welfare Fund"
    ],
    submitText: "Submit Donor Enquiry"
  }
};

let currentPathway = 'volunteer';

function initParticipationForms() {
  const pathwayBtns = document.querySelectorAll('.pathway-card-btn');
  const formTitle = document.getElementById('formTitle');
  const formSubtitle = document.getElementById('formSubtitle');
  const formSelect = document.getElementById('formInterestSelect');
  const submitBtn = document.getElementById('formSubmitBtn');
  const form = document.getElementById('participationForm');
  const successCard = document.getElementById('formSuccessCard');

  pathwayBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      pathwayBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentPathway = btn.getAttribute('data-pathway');

      updateFormContent(currentPathway);
      if (form && successCard) {
        form.style.display = 'flex';
        successCard.style.display = 'none';
      }
    });
  });

  function updateFormContent(pathwayKey) {
    const config = FORM_CONFIGS[pathwayKey] || FORM_CONFIGS.volunteer;
    if (formTitle) formTitle.textContent = config.title;
    if (formSubtitle) formSubtitle.textContent = config.subtitle;
    if (submitBtn) submitBtn.innerHTML = `<span>${config.submitText}</span> <i class="fas fa-arrow-right"></i>`;

    if (formSelect) {
      formSelect.innerHTML = '';
      config.options.forEach(opt => {
        const option = document.createElement('option');
        option.value = opt;
        option.textContent = opt;
        formSelect.appendChild(option);
      });
    }
  }

  // Handle Form Submission
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('formName').value.trim();
      const email = document.getElementById('formEmail').value.trim();
      const phone = document.getElementById('formPhone').value.trim();
      const city = document.getElementById('formCity').value.trim();
      const interest = formSelect ? formSelect.value : '';
      const notes = document.getElementById('formNotes').value.trim();

      if (!name || !email || !phone) {
        showToast('Please fill out all required contact fields.');
        return;
      }

      // Hide form, reveal heart-warming confirmation card
      form.style.display = 'none';
      if (successCard) {
        successCard.style.display = 'block';
        const msgEl = document.getElementById('successMessageText');
        if (msgEl) {
          msgEl.innerHTML = `
            Dear <strong>${name}</strong>, thank you for stepping forward with compassion!
            We have recorded your enquiry for <em>"${interest}"</em>.
            Our team will contact you at <strong>${email}</strong> / <strong>${phone}</strong> within 24 hours.
            <br><br>
            <small style="color: var(--color-earth-green);">Note: This is an enquiry & pledge registration. No financial transaction has been charged.</small>
          `;
        }
      }

      showToast('Thank you! Your compassion has been received.');
      triggerKindnessConfetti();
    });
  }

  // Pre-fill initial form
  updateFormContent('volunteer');

  // External trigger buttons that navigate to participate form with pre-selected tab
  document.querySelectorAll('a[href="#participate"]').forEach(anchor => {
    anchor.addEventListener('click', () => {
      const text = anchor.textContent.toLowerCase();
      let targetTab = 'volunteer';
      if (text.includes('sponsor')) targetTab = 'sponsor';
      else if (text.includes('food') || text.includes('feed')) targetTab = 'feed';
      else if (text.includes('donor') || text.includes('support') || text.includes('mission')) targetTab = 'donor';
      else if (text.includes('adopt') || text.includes('foster')) targetTab = 'volunteer';

      const targetBtn = document.querySelector(`.pathway-card-btn[data-pathway="${targetTab}"]`);
      if (targetBtn) {
        pathwayBtns.forEach(b => b.classList.remove('active'));
        targetBtn.classList.add('active');
        updateFormContent(targetTab);
        if (form && successCard) {
          form.style.display = 'flex';
          successCard.style.display = 'none';
        }
      }
    });
  });
}

/* ==========================================================================
   8. OUR IMPACT – ANALYTICS & TIMELINE
   ========================================================================== */
function initImpactAnalytics() {
  const speciesList = document.getElementById('speciesBarsList');
  const timelineContainer = document.getElementById('growthTimelineBars');

  if (speciesList && VRUKSH_DATA.impactMetrics.speciesBreakdown) {
    speciesList.innerHTML = '';
    VRUKSH_DATA.impactMetrics.speciesBreakdown.forEach(item => {
      const div = document.createElement('div');
      div.className = 'species-bar-item';
      div.innerHTML = `
        <div class="species-bar-meta">
          <span>${item.species} (${item.count})</span>
          <span>${item.percentage}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: 0%; background: ${item.color};" data-percent="${item.percentage}"></div>
        </div>
      `;
      speciesList.appendChild(div);
    });
  }

  if (timelineContainer && VRUKSH_DATA.impactMetrics.yearlyProgress) {
    timelineContainer.innerHTML = '';
    const maxRescues = 15000;
    VRUKSH_DATA.impactMetrics.yearlyProgress.forEach(yp => {
      const col = document.createElement('div');
      col.className = 'timeline-bar-column';
      const heightPercent = (yp.rescues / maxRescues) * 100;
      col.innerHTML = `
        <div class="timeline-bar" style="height: 0%;" data-val="${yp.rescues}" data-height="${heightPercent}%"></div>
        <div class="timeline-year-label">${yp.year}</div>
      `;
      timelineContainer.appendChild(col);
    });
  }

  // Animate bars when in viewport
  const impactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.progress-fill').forEach(fill => {
          fill.style.width = fill.getAttribute('data-percent') + '%';
        });
        document.querySelectorAll('.timeline-bar').forEach(bar => {
          bar.style.height = bar.getAttribute('data-height');
        });
      }
    });
  }, { threshold: 0.2 });

  const impactSec = document.getElementById('impact');
  if (impactSec) impactObserver.observe(impactSec);
}

/* ==========================================================================
   9. THE VRUKSH PLEDGE TREE (INTERACTIVE TREE OF COMPASSION)
   ========================================================================== */
function initPledgeTree() {
  const canvas = document.getElementById('treeCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    drawTree();
  }

  // Stored leaves on the tree
  const leaves = [
    { x: 0.5, y: 0.35, color: '#D9AC55', radius: 10, angle: 0.2 },
    { x: 0.42, y: 0.42, color: '#8FAF87', radius: 9, angle: -0.4 },
    { x: 0.58, y: 0.38, color: '#173D2B', radius: 11, angle: 0.5 },
    { x: 0.36, y: 0.48, color: '#D9AC55', radius: 8, angle: -0.8 },
    { x: 0.64, y: 0.45, color: '#8FAF87', radius: 10, angle: 0.7 },
    { x: 0.48, y: 0.28, color: '#D9AC55', radius: 12, angle: 0.1 },
    { x: 0.54, y: 0.24, color: '#8FAF87', radius: 9, angle: -0.3 },
    { x: 0.38, y: 0.32, color: '#173D2B', radius: 10, angle: -0.5 },
    { x: 0.62, y: 0.31, color: '#D9AC55', radius: 11, angle: 0.6 },
    { x: 0.45, y: 0.20, color: '#8FAF87', radius: 9, angle: 0.0 }
  ];

  function drawTree() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Draw trunk and organic canopy branches
    ctx.save();
    ctx.strokeStyle = '#422d1d';
    ctx.lineCap = 'round';

    // Main Trunk
    ctx.beginPath();
    ctx.lineWidth = w * 0.055;
    ctx.moveTo(w * 0.5, h * 0.95);
    ctx.bezierCurveTo(w * 0.48, h * 0.75, w * 0.52, h * 0.65, w * 0.5, h * 0.5);
    ctx.stroke();

    // Primary Left Branch
    ctx.beginPath();
    ctx.lineWidth = w * 0.035;
    ctx.moveTo(w * 0.5, h * 0.65);
    ctx.bezierCurveTo(w * 0.42, h * 0.58, w * 0.35, h * 0.52, w * 0.32, h * 0.42);
    ctx.stroke();

    // Primary Right Branch
    ctx.beginPath();
    ctx.lineWidth = w * 0.035;
    ctx.moveTo(w * 0.5, h * 0.62);
    ctx.bezierCurveTo(w * 0.58, h * 0.55, w * 0.65, h * 0.5, w * 0.68, h * 0.4);
    ctx.stroke();

    // Crown Branches
    ctx.beginPath();
    ctx.lineWidth = w * 0.025;
    ctx.moveTo(w * 0.5, h * 0.5);
    ctx.bezierCurveTo(w * 0.48, h * 0.38, w * 0.45, h * 0.32, w * 0.46, h * 0.22);
    ctx.stroke();

    ctx.beginPath();
    ctx.lineWidth = w * 0.025;
    ctx.moveTo(w * 0.5, h * 0.5);
    ctx.bezierCurveTo(w * 0.52, h * 0.38, w * 0.58, h * 0.32, w * 0.56, h * 0.2);
    ctx.stroke();

    ctx.restore();

    // Draw Leaves
    leaves.forEach(leaf => {
      ctx.save();
      const lx = leaf.x * w;
      const ly = leaf.y * h;
      ctx.translate(lx, ly);
      ctx.rotate(leaf.angle);

      // Glowing leaf path
      ctx.fillStyle = leaf.color;
      ctx.beginPath();
      ctx.moveTo(0, -leaf.radius * 1.5);
      ctx.quadraticCurveTo(leaf.radius, 0, 0, leaf.radius * 1.5);
      ctx.quadraticCurveTo(-leaf.radius, 0, 0, -leaf.radius * 1.5);
      ctx.fill();

      // Leaf central vein
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -leaf.radius * 1.3);
      ctx.lineTo(0, leaf.radius * 1.3);
      ctx.stroke();

      ctx.restore();
    });
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Leaf color button selection
  const leafBtns = document.querySelectorAll('.leaf-type-btn');
  let selectedLeafColor = '#D9AC55'; // default gold
  leafBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      leafBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedLeafColor = btn.getAttribute('data-color');
    });
  });

  // Handle Adding New Pledge
  const pledgeForm = document.getElementById('pledgeForm');
  const recentPledgesFeed = document.getElementById('recentPledgesFeed');

  if (pledgeForm) {
    pledgeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('pledgeName').value.trim();
      const text = document.getElementById('pledgeText').value.trim();

      if (!name || !text) {
        showToast('Please enter your name and pledge message.');
        return;
      }

      // Add animated leaf to tree
      const newLeaf = {
        x: 0.32 + Math.random() * 0.36,
        y: 0.18 + Math.random() * 0.34,
        color: selectedLeafColor,
        radius: 10 + Math.random() * 4,
        angle: (Math.random() - 0.5) * 1.5
      };
      leaves.push(newLeaf);
      drawTree();

      // Prepend to recent pledges feed
      if (recentPledgesFeed) {
        const card = document.createElement('div');
        card.className = 'recent-pledge-card';
        card.innerHTML = `
          <strong>${name}</strong>: "${text}"
          <span style="display:block; font-size: 0.72rem; color: var(--color-earth-green); margin-top: 3px;">Just now</span>
        `;
        recentPledgesFeed.insertBefore(card, recentPledgesFeed.firstChild);
      }

      // Clear input
      document.getElementById('pledgeText').value = '';
      showToast('Your leaf of compassion has bloomed on the Vruksh Tree!');
      triggerKindnessConfetti();
    });
  }
}

/* ==========================================================================
   10. FAQ ACCORDION
   ========================================================================== */
function initFAQ() {
  const faqContainer = document.getElementById('faqAccordion');
  if (!faqContainer || !VRUKSH_DATA.faq) return;

  faqContainer.innerHTML = '';
  VRUKSH_DATA.faq.forEach((item, idx) => {
    const faqItem = document.createElement('div');
    faqItem.className = `faq-item ${idx === 0 ? 'active' : ''}`;
    faqItem.innerHTML = `
      <button class="faq-question-btn">
        <span>${item.q}</span>
        <i class="fas fa-chevron-down faq-icon"></i>
      </button>
      <div class="faq-answer" style="${idx === 0 ? 'max-height: 200px;' : ''}">
        <p>${item.a}</p>
      </div>
    `;

    const btn = faqItem.querySelector('.faq-question-btn');
    const answer = faqItem.querySelector('.faq-answer');

    btn.addEventListener('click', () => {
      const isActive = faqItem.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(f => {
        f.classList.remove('active');
        f.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isActive) {
        faqItem.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 30 + 'px';
      }
    });

    faqContainer.appendChild(faqItem);
  });
}

/* ==========================================================================
   11. MODALS & TOAST SYSTEM
   ========================================================================== */
function initModals() {
  const closeBtns = document.querySelectorAll('.modal-close-btn');
  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.modal-backdrop').forEach(modal => {
        modal.classList.remove('active');
      });
    });
  });

  // Close when clicking outside dialog
  document.querySelectorAll('.modal-backdrop').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  });

  // ESC key closes modals
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop').forEach(modal => {
        modal.classList.remove('active');
      });
    }
  });
}

function showToast(msg) {
  let toast = document.querySelector('.vruksh-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'vruksh-toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fas fa-leaf" style="color: var(--color-gold);"></i> <span>${msg}</span>`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3800);
}

/* ==========================================================================
   12. EMERGENCY SOS RESCUE
   ========================================================================== */
function initEmergencySOS() {
  const sosBtns = document.querySelectorAll('.btn-sos-trigger');
  const sosModal = document.getElementById('emergencySOSModal');

  sosBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (sosModal) sosModal.classList.add('active');
    });
  });

  const emergencyForm = document.getElementById('emergencyReportForm');
  if (emergencyForm) {
    emergencyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const loc = document.getElementById('emergencyLocation').value.trim();
      const animalType = document.getElementById('emergencyAnimalType').value;
      const callerPhone = document.getElementById('emergencyCallerPhone').value.trim();

      if (!loc || !callerPhone) {
        showToast('Please enter emergency location and your phone number.');
        return;
      }

      showToast(`DISPATCH ALERT SENT: Ambulance alerted for ${animalType} at ${loc}!`);
      emergencyForm.reset();
      if (sosModal) sosModal.classList.remove('active');
    });
  }
}

/* ==========================================================================
   13. LIGHTWEIGHT CELEBRATION EFFECT (PURE CANVAS)
   ========================================================================== */
function triggerKindnessConfetti() {
  const confettiCanvas = document.createElement('canvas');
  confettiCanvas.style.position = 'fixed';
  confettiCanvas.style.top = '0';
  confettiCanvas.style.left = '0';
  confettiCanvas.style.width = '100%';
  confettiCanvas.style.height = '100%';
  confettiCanvas.style.pointerEvents = 'none';
  confettiCanvas.style.zIndex = '9999';
  document.body.appendChild(confettiCanvas);

  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
  const ctx = confettiCanvas.getContext('2d');

  const particles = [];
  const colors = ['#D9AC55', '#173D2B', '#8FAF87', '#526F46', '#F8F5E9'];

  for (let i = 0; i < 90; i++) {
    particles.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.7) * 16,
      size: 5 + Math.random() * 7,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1.0,
      decay: 0.015 + Math.random() * 0.015
    });
  }

  function renderConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    let activeParticles = 0;

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35; // gravity
      p.alpha -= p.decay;

      if (p.alpha > 0) {
        activeParticles++;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    });

    if (activeParticles > 0) {
      requestAnimationFrame(renderConfetti);
    } else {
      confettiCanvas.remove();
    }
  }

  renderConfetti();
}
