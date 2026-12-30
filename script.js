/* ==========================================================================
   Shamima M — Personal Portfolio Interactivity
   - Sticky header shadow & active nav highlighting
   - Mobile navigation drawer
   - Scroll reveal animations
   - Experience category filter
   - Work sample detail modals
   - One-click clipboard copy with toast notification
   - Contact form validation & mailto composer
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Footer Year & Header Scroll State
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const header = document.querySelector('.site-header');
  const updateHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  updateHeaderScroll();
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  const closeMobileNav = () => {
    if (!mobileNav || !menuToggle) return;
    mobileNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileNav);
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Section Highlighting in Header Nav
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     5. Experience Category Filter Tabs
     ------------------------------------------------------------------------ */
  const expBtns = document.querySelectorAll('[data-exp-filter]');
  const expCards = document.querySelectorAll('[data-exp-category]');
  const expGrid = document.getElementById('experienceGrid');

  expBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-exp-filter');

      expBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      expCards.forEach((card) => {
        const match = filter === 'all' || card.getAttribute('data-exp-category') === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) card.classList.add('is-visible');
      });

      if (expGrid) {
        expGrid.classList.toggle('is-single', filter !== 'all');
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Toast Notification + Copy to Clipboard
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  };

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy') || '';
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(`Copied: ${value}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Detail Modal Content (Work Samples)
     ------------------------------------------------------------------------ */
  const PROJECT_SAMPLES = {
    'crm-process': {
      tag: 'CRM Workflow Sample',
      title: 'CRM Client Management Process',
      description:
        'A structured 4-stage client management process built to give teams full visibility into customer progress, ownership, and next follow-up dates.',
      caption: 'Illustrative process framework — swap with screenshots from your CRM tool or Google Sheet.',
      html: `
        <h4>Stage-by-Stage Lifecycle</h4>
        <table class="modal-table">
          <thead>
            <tr>
              <th>Stage</th>
              <th>Core Actions</th>
              <th>Tracker Update</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Intake</strong></td>
              <td>Capture requirements, contact preference &amp; service goal</td>
              <td>Lead logged &amp; owner assigned</td>
            </tr>
            <tr>
              <td><strong>2. Onboarding</strong></td>
              <td>Welcome message, walkthrough &amp; payment coordination</td>
              <td>Start date &amp; checklist status</td>
            </tr>
            <tr>
              <td><strong>3. Active Care</strong></td>
              <td>Daily progress tracking, query handling &amp; check-ins</td>
              <td>Last contact &amp; next follow-up</td>
            </tr>
            <tr>
              <td><strong>4. Retention</strong></td>
              <td>Feedback request, testimonial capture &amp; relevant upsell</td>
              <td>Satisfaction status &amp; renewal</td>
            </tr>
          </tbody>
        </table>
      `,
    },
    'followup-strategy': {
      tag: 'Retention Strategy Sample',
      title: 'Customer Follow-Up Strategies',
      description:
        'A repeatable follow-up cadence that keeps customers supported, lowers missed responses, and creates natural moments to collect feedback or recommend upgrades.',
      caption: 'Illustrative follow-up cadence — adapt timelines to match your business cycle.',
      html: `
        <h4>Multi-Touch Communication Schedule</h4>
        <ul class="modal-list">
          <li><span class="modal-bullets-dot"></span><span><strong>Day 1 — Welcome &amp; Clarity:</strong> Confirm onboarding details, share next steps, and provide a direct support contact.</span></li>
          <li><span class="modal-bullets-dot"></span><span><strong>Day 3 — Check-In:</strong> Reach out via call or message to verify everything started smoothly and clear early questions.</span></li>
          <li><span class="modal-bullets-dot"></span><span><strong>Day 7 — Progress Review:</strong> Share milestone status updates and flag any pending client action or billing items politely.</span></li>
          <li><span class="modal-bullets-dot"></span><span><strong>Day 14 / 30 — Feedback &amp; Value:</strong> Request honest feedback, collect testimonials from happy clients, and share suitable add-on options.</span></li>
        </ul>
      `,
    },
    'finance-tracking': {
      tag: 'Finance Operations Template',
      title: 'Finance Tracking Samples',
      description:
        'An organized MS Excel / Google Sheets reconciliation view designed for transparent payment status updates, invoice coordination, and timely follow-ups.',
      caption: 'Illustrative template with placeholder rows — never publish confidential client financial data.',
      html: `
        <h4>Sample Payment Coordination Log</h4>
        <table class="modal-table">
          <thead>
            <tr>
              <th>Ref ID</th>
              <th>Client</th>
              <th>Invoice Status</th>
              <th>Payment Status</th>
              <th>Next Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#INV-101</td>
              <td>Sample Account A</td>
              <td>Issued</td>
              <td><span class="mini-badge badge-paid">Received</span></td>
              <td>Receipt shared &amp; filed</td>
            </tr>
            <tr>
              <td>#INV-102</td>
              <td>Sample Account B</td>
              <td>Issued</td>
              <td><span class="mini-badge badge-pending">Pending</span></td>
              <td>Friendly follow-up scheduled</td>
            </tr>
            <tr>
              <td>#INV-103</td>
              <td>Sample Account C</td>
              <td>Verified</td>
              <td><span class="mini-badge badge-paid">Reconciled</span></td>
              <td>Closed in monthly log</td>
            </tr>
          </tbody>
        </table>
      `,
    },
    'support-comms': {
      tag: 'Customer Support Playbook',
      title: 'Customer Support Communication',
      description:
        'A calm, empathy-first communication structure used across phone calls and messages to resolve concerns quickly and preserve customer trust.',
      caption: 'Illustrative response playbook — replace with your anonymized best support scripts.',
      html: `
        <h4>3-Step Resolution Structure</h4>
        <ul class="modal-list">
          <li><span class="modal-bullets-dot"></span><span><strong>1. Acknowledge &amp; Reassure:</strong> "Thank you for reaching out—I understand how important this is, and I'm checking on it right now."</span></li>
          <li><span class="modal-bullets-dot"></span><span><strong>2. Coordinate &amp; Update Clearly:</strong> Share exact status updates with realistic timelines while liaising with internal finance or operations teams.</span></li>
          <li><span class="modal-bullets-dot"></span><span><strong>3. Confirm Closure &amp; Follow Up:</strong> Verify the customer is satisfied with the solution and note the resolution in the CRM tracker for future reference.</span></li>
        </ul>
      `,
    },
    'digital-marketing': {
      tag: 'Digital Marketing Outline',
      title: 'Digital Marketing Projects',
      description:
        'End-to-end support connecting creative content, Meta Ads coordination, and structured CRM follow-up so incoming leads turn into meaningful conversations.',
      caption: 'Add links to live campaign case studies, Canva decks, or CapCut reels here.',
      html: `
        <h4>Project Components &amp; Tools</h4>
        <ul class="modal-list">
          <li><span class="modal-bullets-dot"></span><span><strong>Visual Design (Canva):</strong> Branded posts, carousels, offer banners, and client presentation decks.</span></li>
          <li><span class="modal-bullets-dot"></span><span><strong>Short-Form Video (CapCut):</strong> Crisp reels and explainer clips formatted with readable captions.</span></li>
          <li><span class="modal-bullets-dot"></span><span><strong>Paid Campaigns (Meta Ads):</strong> Creative coordination, campaign setup assistance, and lead tracking alignment.</span></li>
          <li><span class="modal-bullets-dot"></span><span><strong>Lead Handover:</strong> Moving inquiries into Google Sheets / CRM quickly for timely first-touch follow-ups.</span></li>
        </ul>
      `,
    },
    'web-development': {
      tag: 'Web Development Showcase',
      title: 'Website Development Projects',
      description:
        'Clean, responsive web pages crafted with clarity, modern visual hierarchy, mobile friendliness, and direct contact pathways.',
      caption: 'Add live URLs for each website you publish.',
      html: `
        <h4>Typical Deliverables</h4>
        <ul class="modal-list">
          <li><span class="modal-bullets-dot"></span><span><strong>Personal Portfolio Websites:</strong> Structured personal brands with clear positioning, work samples, and downloadable resumes.</span></li>
          <li><span class="modal-bullets-dot"></span><span><strong>Responsive Layouts:</strong> Optimized reading experience across desktop, tablet, and mobile screens.</span></li>
          <li><span class="modal-bullets-dot"></span><span><strong>Inquiry &amp; Contact Flows:</strong> Direct email, phone, social links, and validated message forms.</span></li>
          <li><span class="modal-bullets-dot"></span><span><strong>AI-Assisted Iteration:</strong> Faster content structuring, proofreading, and layout refinement.</span></li>
        </ul>
      `,
    },
  };

  const modal = document.getElementById('detailModal');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalContent = document.getElementById('modalContent');
  const modalCaption = document.getElementById('modalCaption');
  const modalClose = document.getElementById('modalClose');
  const modalDoneBtn = document.getElementById('modalDoneBtn');
  let lastFocusedEl = null;

  const openModal = (data) => {
    if (!modal || !data) return;
    lastFocusedEl = document.activeElement;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;
    modalContent.innerHTML = data.html;
    modalCaption.textContent = data.caption;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-open-project');
      openModal(PROJECT_SAMPLES[key]);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeModal);

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modal && modal.classList.contains('is-open')) closeModal();
      closeMobileNav();
    }
  });

  /* ------------------------------------------------------------------------
     9. Contact Form Validation & Mailto Composer
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const RECIPIENT_EMAIL = 'shamifayiz9@gmail.com';

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const topic = document.getElementById('inquiryTopic').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      formStatus.className = 'form-status';

      if (!name || !email || !message) {
        formStatus.textContent = 'Please complete your name, email address, and message before sending.';
        formStatus.classList.add('is-error');
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        formStatus.textContent = 'Please enter a valid email address.';
        formStatus.classList.add('is-error');
        return;
      }

      const subject = encodeURIComponent(`[Portfolio] ${topic} — from ${name}`);
      const body = encodeURIComponent(
        `Hi Shamima,\n\n${message}\n\nBest regards,\n${name}\n${email}`
      );

      formStatus.textContent =
        'Your email draft is ready! Opening your default email client now.';
      formStatus.classList.add('is-success');

      window.location.href = `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
    });
  }
})();
