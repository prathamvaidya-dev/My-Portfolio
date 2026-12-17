
/* =========================================
   PRATHAM PORTFOLIO CONFIGURATION
========================================= */

const CONFIG = {

  name: 'Pratham',

  email: 'prathamvaidya84@gmail.com',

  titles: [
    'Web Developer',
    'Custom Code Developer',
    'Frontend Developer',
    'React.js Developer',
    'Shopify Developer',
    'WordPress Developer'
  ],

  /* PERSONAL PHOTOGRAPHS */

  heroImage: '',
 profileImage: 'https://built-by-pratham.netlify.app//02bde177-4536-43fd-b429-73c65d44bf6f.webp',

  resumePath: 'pratham-resume.pdf',

  formEndpoint: '',

  /* SOCIAL MEDIA LINKS */

  social: {
    github: '',
    linkedin: '',
    instagram: '',
    website: 'https://built-by-pratham.netlify.app'
  },

  /* =========================================
     SKILLS
  ========================================= */

  skillRatingsVerified: false,

  skills: [

    {
      title: 'Custom Code / Frontend',

      items: [
        { name: 'HTML5 / CSS3', level: 95 },
        { name: 'JavaScript', level: 85 },
        { name: 'React.js', level: 80 },
        { name: 'Responsive Web Design', level: 90 }
      ]
    },

    {
      title: 'Shopify & WordPress',

      items: [
        { name: 'Shopify', level: 90 },
        { name: 'Liquid & Theme Customization', level: 85 },
        { name: 'WordPress', level: 90 },
        { name: 'Elementor', level: 90 }
      ]
    },

    {
      title: 'Tools & Digital Marketing',

      items: [
        { name: 'Git & GitHub', level: 80 },
        { name: 'Social Media Marketing', level: 85 },
        { name: 'Content Strategy', level: 80 },
        { name: 'Canva & Photoshop', level: 85 }
      ]
    }

  ],

  /* =========================================
     PORTFOLIO PROJECTS
  ========================================= */

  projects: [

    /* SHOPIFY PROJECT 1 — ZARDOZI TALES */

    {
      title: 'Zardozi Tales',

      category: 'Shopify',

      tags: [
        'Shopify',
        'E-commerce',
        'Fashion'
      ],

      description:
        'A premium ethnic fashion e-commerce website showcasing embroidered suits, sarees, lehengas and occasionwear collections.',

      icon: 'bag',

      ratio: '4/3',

      image: 'https://zardozitales.in/cdn/shop/files/1.png?v=1793685464&width=2400',

      url: 'https://zardozitales.in/',

      github: '',

      sample: false
    },

    /* SHOPIFY PROJECT 2 — LOOMSVILLE */

    {
      title: 'Loomsville',

      category: 'Shopify',

      tags: [
        'Shopify',
        'E-commerce',
        'Home Furnishing'
      ],

      description:
        'A premium home furnishing e-commerce website featuring cotton bedsheets, comforter sets and luxury bedding collections.',

      icon: 'bag',

      ratio: '4/3',

      image: '',

      url: 'https://loomsville.com/',

      github: '',

      sample: false
    },

    /* SHOPIFY PROJECT 3 — ADYA JEWELRY */

    {
      title: 'Adya Jewelry',

      category: 'Shopify',

      tags: [
        'Shopify',
        'E-commerce',
        'Jewellery'
      ],

      description:
        'A jewellery e-commerce website showcasing contemporary jewellery collections, rings, earrings, necklaces and accessories.',

      icon: 'bag',

      ratio: '4/3',

      image: 'https://adyajewelry.com/cdn/shop/files/WEBSITE_BANNER_ADYA.png?v=1784280750&width=3840',

      url: 'https://adyajewelry.com/',

      github: '',

      sample: false
    },

    /* SHOPIFY PROJECT 4 — HASHTAG XOXO */

    {
      title: 'Hashtag XOXO',

      category: 'Shopify',

      tags: [
        'Shopify',
        'E-commerce',
        'Beauty & Personal Care'
      ],

      description:
        'A beauty and personal care e-commerce website featuring skincare, fragrances and curated product collections.',

      icon: 'bag',

      ratio: '4/3',

      image: '',

      url: 'https://www.hashtagxoxo.com/',

      github: '',

      sample: false
    },

    /* SHOPIFY PROJECT 5 — GLEMZEE */

    {
      title: 'Glemzee',

      category: 'Shopify',

      tags: [
        'Shopify',
        'E-commerce',
        'Jewellery'
      ],

      description:
        'A premium jewellery e-commerce website featuring elegant jewellery designs and curated product collections.',

      icon: 'bag',

      ratio: '4/3',

      image: '',

      url: 'https://glemzee.com/',

      github: '',

      sample: false
    },

    /* SHOPIFY PROJECT 6 — BLUMUSLIN */

    {
      title: 'BluMuslin',

      category: 'Shopify',

      tags: [
        'Shopify',
        'E-commerce',
        'Fashion'
      ],

      description:
        'An online fashion storefront showcasing designer clothing and curated fashion collections.',

      icon: 'bag',

      ratio: '4/3',

      image: '',

      url: 'http://blumuslin.com/',

      github: '',

      sample: false
    },

    /* WEBSITE OPTIMIZATION — SAJJANI */

    {
      title: 'Sajjani',

      category: 'Website Optimization',

      tags: [
        'Website Optimization',
        'E-commerce',
        'Fashion'
      ],

      description:
        'A fashion e-commerce website featuring traditional and contemporary clothing collections, included in my website optimization portfolio.',

      icon: 'gauge',

      ratio: '4/3',

      image: '',

      url: 'https://sajjani.com/',

      github: '',

      sample: false
    },

    /* REACT.JS DEVELOPMENT — CULTUS */

    {
      title: 'Cultus',

      category: 'React.js',

      tags: [
        'React.js',
        'Frontend Development',
        'Custom Code'
      ],

      description:
        'An online fashion and streetwear platform focused on product discovery and digital shopping experiences.',

      icon: 'code',

      ratio: '4/3',

      image: '',

      url: 'https://www.cultus.in/',

      github: '',

      sample: false
    }

  ],

  /* TESTIMONIALS */

  testimonials: []

};


/* =========================================
   GLOBAL HELPERS
========================================= */

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector)];

const svgNS = 'http://www.w3.org/2000/svg';

const motion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

const mobile = window.matchMedia(
  '(max-width: 1199px)'
);

let revealObserver;


/* CREATE HTML ELEMENT */

function element(tag, cls, text) {

  const el = document.createElement(tag);

  if (cls) {
    el.className = cls;
  }

  if (text !== undefined) {
    el.textContent = text;
  }

  return el;

}


/* CREATE SVG ICON */

function icon(name) {

  const svg = document.createElementNS(svgNS, 'svg');

  svg.setAttribute('class', 'icon');

  svg.setAttribute('aria-hidden', 'true');

  const use = document.createElementNS(
    svgNS,
    'use'
  );

  use.setAttribute('href', '#i-' + name);

  svg.append(use);

  return svg;

}


/* VALIDATE WEBSITE URL */

function safeUrl(value) {

  if (!value) return '';

  try {

    const url = new URL(value);

    return ['http:', 'https:'].includes(url.protocol)
      ? url.href
      : '';

  } catch {

    return '';

  }

}


/* CREATE EXTERNAL LINK */

function externalLink(url, text, cls = '') {

  const a = element('a', cls, text);

  a.href = url;

  a.target = '_blank';

  a.rel = 'noopener noreferrer';

  return a;

}


/* CREATE IMAGE */

function image(src, alt, cls = '') {

  const img = element('img', cls);

  img.alt = alt;

  img.loading = 'lazy';

  img.decoding = 'async';

  img.src = src;

  return img;

}


/* =========================================
   AUTOMATIC WEBSITE SCREENSHOTS
========================================= */

function getProjectImage(project) {

  // Local screenshot gets first priority.

  if (project.image) {

    return project.image;

  }

  // Automatic homepage screenshot.

  const website = safeUrl(project.url);

  if (!website) return '';

  return (
    'https://image.thum.io/get/' +
    'width/1200/crop/900/noanimate/' +
    website
  );

}


/* =========================================
   PERSONAL ASSETS AND SOCIAL LINKS
========================================= */

function setupPersonalAssets() {

  /* HERO BACKGROUND IMAGE */

  if (CONFIG.heroImage) {

    const photo = new Image();

    photo.onload = () => {

      const hero = $('.hero');

      hero.style.setProperty(

        '--hero-image',

        `url(${JSON.stringify(CONFIG.heroImage)})`

      );

      hero.classList.add('has-photo');

    };

    photo.src = CONFIG.heroImage;

  }


  /* PROFILE IMAGE */

  if (CONFIG.profileImage) {

    const photo = new Image();

    photo.alt = 'Professional portrait of ' +
      CONFIG.name;

    photo.onload = () => {

      $('#profileFrame').replaceChildren(photo);

    };

    photo.src = CONFIG.profileImage;

  }


  /* SOCIAL MEDIA LINKS */

  const links = [

    [
      'github',
      'GitHub',
      safeUrl(CONFIG.social.github)
    ],

    [
      'linkedin',
      'LinkedIn',
      safeUrl(CONFIG.social.linkedin)
    ],

    [
      'instagram',
      'Instagram',
      safeUrl(CONFIG.social.instagram)
    ],

    [
      'globe',
      'Website',
      safeUrl(CONFIG.social.website)
    ],

    [
      'mail',
      'Email',
      'mailto:' + CONFIG.email
    ]

  ];


  $$('[data-social]').forEach(group => {

    group.replaceChildren();

    links.filter(link => link[2])

      .forEach(([glyph, label, url]) => {

        const a = element('a');

        a.href = url;

        a.title = label;

        a.setAttribute('aria-label', label);

        if (!url.startsWith('mailto:')) {

          a.target = '_blank';

          a.rel = 'noopener noreferrer';

        }

        a.append(icon(glyph));

        group.append(a);

      });

  });


  /* RESUME DOWNLOAD */

  const resume = $('#resumeDownload');

  if (CONFIG.resumePath) {

    resume.href = CONFIG.resumePath;

  } else {

    resume.hidden = true;

  }


  /* COPYRIGHT YEAR */

  $('#year').textContent = new Date().getFullYear();

}


/* =========================================
   HERO TYPING ANIMATION
========================================= */

function setupTyping() {

  const target = $('#typing');

  const titles = CONFIG.titles.filter(Boolean);

  if (!titles.length) return;

  let titleIndex = 0;

  let count = 0;

  let deleting = false;

  let timer;


  function tick() {

    if (motion.matches) {

      target.textContent = titles[0];

      return;

    }

    const title = titles[titleIndex];

    count += deleting ? -1 : 1;

    target.textContent = title.slice(

      0,

      Math.max(0, count)

    );


    if (deleting && count <= 0) {

      titleIndex = (titleIndex + 1) % titles.length;

      deleting = false;

      timer = setTimeout(tick, 320);

    } else if (!deleting && count >= title.length) {

      deleting = true;

      timer = setTimeout(tick, 1750);

    } else {

      timer = setTimeout(

        tick,

        deleting ? 45 : 85

      );

    }

  }


  function start() {

    clearTimeout(timer);

    titleIndex = 0;

    count = titles[0].length;

    deleting = true;

    target.textContent = titles[0];

    if (!motion.matches) {

      timer = setTimeout(tick, 1800);

    }

  }

  start();

  motion.addEventListener('change', start);

}


/* =========================================
   SIDEBAR AND MOBILE NAVIGATION
========================================= */

function setupNavigation() {

  const sidebar = $('#sidebar');

  const toggle = $('#menuToggle');

  const backdrop = $('#menuBackdrop');

  const topButton = $('#backToTop');

  const navLinks = $$('.nav-link', sidebar);

  const sections = navLinks

    .map(a => $(a.getAttribute('href')))

    .filter(Boolean);


  function menu(open, restoreFocus = false) {

    sidebar.classList.toggle('open', open);

    backdrop.hidden = !open;

    toggle.setAttribute(

      'aria-expanded',

      String(open)

    );

    toggle.setAttribute(

      'aria-label',

      open ? 'Close navigation' : 'Open navigation'

    );

    toggle.replaceChildren(

      icon(open ? 'close' : 'menu')

    );

    if (open) {

      navLinks[0]?.focus();

    } else if (restoreFocus) {

      toggle.focus();

    }

  }


  toggle.addEventListener('click', () => {

    menu(!sidebar.classList.contains('open'));

  });


  backdrop.addEventListener('click', () => {

    menu(false, true);

  });


  navLinks.forEach(a => {

    a.addEventListener('click', () => {

      if (mobile.matches) {

        menu(false);

        const section = $(a.getAttribute('href'));

        if (section) {

          section.setAttribute('tabindex', '-1');

          section.focus({ preventScroll: true });

        }

      }

    });

  });


  mobile.addEventListener('change', () => {

    menu(false);

  });


  /* KEYBOARD NAVIGATION */

  document.addEventListener('keydown', e => {

    if (!sidebar.classList.contains('open')) return;

    if (e.key === 'Escape') {

      menu(false, true);

    }

    if (e.key === 'Tab') {

      const nodes = [toggle, ...navLinks];

      if (

        e.shiftKey &&

        document.activeElement === nodes[0]

      ) {

        e.preventDefault();

        nodes.at(-1).focus();

      } else if (

        !e.shiftKey &&

        document.activeElement === nodes.at(-1)

      ) {

        e.preventDefault();

        nodes[0].focus();

      }

    }

  });


  /* ACTIVE SECTION DETECTION */

  let scheduled = false;


  function scrollUpdate() {

    scheduled = false;

    const marker = window.scrollY + innerHeight * .36;

    let current = sections[0];

    sections.forEach(section => {

      if (

        section.getBoundingClientRect().top +

        window.scrollY <= marker

      ) {

        current = section;

      }

    });


    if (

      scrollY + innerHeight >=

      document.documentElement.scrollHeight - 5

    ) {

      current = sections.at(-1);

    }


    navLinks.forEach(a => {

      const active = a.hash === '#' + current.id;

      a.classList.toggle('active', active);

      if (active) {

        a.setAttribute('aria-current', 'location');

      } else {

        a.removeAttribute('aria-current');

      }

    });


    topButton.hidden = window.scrollY < 300;

  }


  window.addEventListener('scroll', () => {

    if (!scheduled) {

      scheduled = true;

      requestAnimationFrame(scrollUpdate);

    }

  }, { passive: true });


  window.addEventListener('resize', scrollUpdate);

  scrollUpdate();


  /* BACK TO TOP */

  topButton.addEventListener('click', () => {

    window.scrollTo({

      top: 0,

      behavior: motion.matches ? 'auto' : 'smooth'

    });

  });

}


/* =========================================
   DYNAMIC SKILLS CARDS
========================================= */

function setupSkills() {

  const grid = $('#skillsGrid');

  const notice = $('#skillDisclaimer');

  grid.replaceChildren();


  notice.hidden =

    CONFIG.skillRatingsVerified ||

    !CONFIG.skills.some(group =>

      group.items.some(skill =>

        Number.isFinite(skill.level)

      )

    );


  CONFIG.skills.forEach((group, groupIndex) => {

    const card = element(

      'article',

      'skill-card reveal'

    );


    card.append(

      element('h3', 'skill-card-title', group.title)

    );


    group.items.forEach((skill, index) => {

      const rated = Number.isFinite(skill.level);

      const level = rated

        ? Math.max(

            0,

            Math.min(100, Math.round(skill.level))

          )

        : null;


      const row = element(

        'div',

        rated ? 'skill' : 'skill unrated'

      );


      row.style.setProperty(

        '--skill-delay',

        `${index * 130 + groupIndex * 70}ms`

      );


      const label = element('div', 'skill-label');

      label.append(

        element('span', '', skill.name),

        element(

          'small',

          '',

          rated ? `${level}%` : 'Technical skill'

        )

      );


      const track = element('div', 'skill-track');

      const fill = element('div', 'skill-fill');


      if (rated) {

        fill.style.width = level + '%';

        track.setAttribute('role', 'progressbar');

        track.setAttribute(

          'aria-label',

          skill.name +

          (CONFIG.skillRatingsVerified

            ? ''

            : ' (illustrative rating)')

        );

        track.setAttribute('aria-valuemin', '0');

        track.setAttribute('aria-valuemax', '100');

        track.setAttribute(

          'aria-valuenow',

          String(level)

        );

      } else {

        track.setAttribute('aria-hidden', 'true');

      }


      track.append(fill);

      row.append(label, track);

      card.append(row);

    });


    grid.append(card);

  });

}


/* =========================================
   ANIMATED SKILL COUNTERS
========================================= */

function animateSkillNumbers(card) {

  const tracks = card.querySelectorAll(

    '.skill-track[aria-valuenow]'

  );


  tracks.forEach(track => {

    const label = track

      .previousElementSibling

      .querySelector('small');


    const value = Number(

      track.getAttribute('aria-valuenow')

    );


    const delay = parseFloat(

      track.parentElement.style.getPropertyValue(

        '--skill-delay'

      )

    ) || 0;


    if (motion.matches) {

      label.textContent = value + '%';

      return;

    }


    label.textContent = '0%';

    const start = performance.now() + delay;

    const duration = 1250;


    function frame(now) {

      if (!card.isConnected || motion.matches) {

        label.textContent = value + '%';

        return;

      }


      const progress = Math.max(

        0,

        Math.min(1, (now - start) / duration)

      );


      const easedProgress =

        1 - Math.pow(1 - progress, 3);


      label.textContent =

        Math.round(value * easedProgress) + '%';


      if (progress < 1) {

        requestAnimationFrame(frame);

      }

    }


    requestAnimationFrame(frame);

  });

}


/* =========================================
   SCROLL REVEAL ANIMATIONS
========================================= */

function revealBlock(el) {

  if (el.classList.contains('visible')) return;

  el.classList.add('visible');

  revealObserver?.unobserve(el);

  if (el.classList.contains('skill-card')) {

    animateSkillNumbers(el);

  }

}


function watchReveal(el, direction = 'up', delay = 0) {

  el.classList.add('reveal');

  el.dataset.motion = direction;

  el.style.setProperty(

    '--reveal-delay',

    Math.min(delay, 240) + 'ms'

  );


  if (!revealObserver || motion.matches) {

    revealBlock(el);

    return;

  }


  revealObserver.observe(el);

}


function setupReveal() {

  if ('IntersectionObserver' in window) {

    revealObserver = new IntersectionObserver(

      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            revealBlock(entry.target);

          }

        });

      },

      {

        threshold: 0,

        rootMargin: '0px 0px -5% 0px'

      }

    );


    document.documentElement.classList.add('js');

  }


  $$('.reveal').forEach((el, i) => {

    const isSkill = el.classList.contains('skill-card');

    watchReveal(

      el,

      isSkill ? 'zoom' : 'up',

      isSkill ? (i % 3) * 65 : 0

    );

  });


  const groups = [

    ['.profile-frame', 'left'],

    ['.about-content > h3, .about-content > p', 'right'],

    ['.info-grid > div', 'up'],

    ['.expertise', 'zoom'],

    ['.additional-skills h3, .additional-skills .tags span', 'up'],

    ['.resume-heading, .timeline-item', 'up'],

    ['.project-notice, .filters', 'up'],

    ['.project-card', 'zoom'],

    ['.service', 'up'],

    ['.contact-item', 'left'],

    ['.contact-form .form-row label', 'right'],

    ['.contact-form > label, .contact-form > .center', 'right'],

    ['.form-note', 'up'],

    ['#testimonials .testimonial, #testimonials .testimonial-controls', 'up'],

    ['.footer h2, .footer p, .footer .social-links, .footer small', 'up']

  ];


  groups.forEach(([selector, direction]) => {

    $$(selector).forEach((el, i) => {

      watchReveal(

        el,

        direction,

        (i % 4) * 70

      );

    });

  });


  document.addEventListener('focusin', e => {

    let el = e.target.closest('.reveal');

    while (el) {

      revealBlock(el);

      el = el.parentElement?.closest('.reveal');

    }

  });


  motion.addEventListener('change', () => {

    if (motion.matches) {

      $$('.reveal').forEach(revealBlock);

    }

  });

}


/* =========================================
   SCROLL PROGRESS BAR
========================================= */

function setupReadingProgress() {

  const progress = $('#readingProgress');

  let queued = false;


  function update() {

    queued = false;

    const max =

      document.documentElement.scrollHeight -

      window.innerHeight;


    const current = max > 0

      ? Math.max(0, Math.min(1, scrollY / max))

      : 0;


    progress.style.transform = `scaleX(${current})`;

  }


  function schedule() {

    if (!queued) {

      queued = true;

      requestAnimationFrame(update);

    }

  }


  window.addEventListener(

    'scroll',

    schedule,

    { passive: true }

  );


  window.addEventListener('resize', schedule);

  update();

}


/* =========================================
   PORTFOLIO PROJECTS AND IMAGE FIX
========================================= */

function setupPortfolio() {

  const grid = $('#projectGrid');

  const filters = $('#filters');

  const dialog = $('#projectDialog');

  const all = [...CONFIG.projects];

  let active = 'All';

  let visible = [];

  let index = 0;

  let opener = null;

  let mode = 'details';

  let previousOverflow = '';


  /* AUTOMATIC CATEGORY FILTERS */

  const categories = [

    'All',

    ...new Set(all.map(project => project.category))

  ];


  /* IMAGE FALLBACK */

  function placeholder(project, cls = '') {

    const block = element(

      'div',

      'project-placeholder ' + cls

    );

    block.append(

      icon(project.icon || 'code'),

      element('strong', '', project.title),

      element('small', '', 'Homepage preview unavailable')

    );

    return block;

  }


  /* PROJECT SCREENSHOT */

  function preview(project, cls = '') {

    const src = getProjectImage(project);

    if (!src) {

      return placeholder(project, cls);

    }


    const img = element('img', cls);

    img.alt = project.title + ' homepage screenshot';

    img.loading = 'lazy';

    img.decoding = 'async';


    // If the image fails, display a project fallback.
    // Local images are not replaced with potentially
    // blank or black screenshots from the API.

    img.addEventListener('error', () => {

      img.replaceWith(

        placeholder(project, cls)

      );

    }, { once: true });


    img.src = src;

    return img;

  }


  /* RENDER PROJECT CARDS */

  function render() {

    visible = all.filter(project =>

      active === 'All' ||

      project.category === active

    );


    $$('.project-card', grid).forEach(card => {

      revealObserver?.unobserve(card);

    });


    grid.replaceChildren();


    $$('.filter', filters).forEach(button => {

      const isActive = button.dataset.category === active;

      button.classList.toggle('active', isActive);

      button.setAttribute(

        'aria-pressed',

        String(isActive)

      );

    });


    if (!visible.length) {

      grid.append(

        element(

          'p',

          'project-empty',

          'Projects will be added soon.'

        )

      );

      return;

    }


    visible.forEach((project, i) => {

      const card = element(

        'article',

        'project-card'

      );


      card.style.setProperty(

        '--ratio',

        project.ratio || '4/3'

      );


      /* PROJECT IMAGE */

      card.append(preview(project));


      /* HOVER OVERLAY */

      const overlay = element(

        'div',

        'project-overlay'

      );


      const text = element('div');

      text.append(

        element('h3', '', project.title),

        element('p', '', project.category)

      );


      const actions = element(

        'div',

        'project-actions'

      );


      /* IMAGE PREVIEW BUTTON */

      const previewButton = element(

        'button',

        'icon-button'

      );


      previewButton.type = 'button';

      previewButton.title = 'Preview Homepage';

      previewButton.setAttribute(

        'aria-label',

        'Preview ' + project.title

      );


      previewButton.append(icon('plus'));


      previewButton.addEventListener('click', () => {

        open(i, 'preview', previewButton);

      });


      actions.append(previewButton);


      /* PROJECT DETAILS BUTTON */

      const detailsButton = element(

        'button',

        'icon-button'

      );


      detailsButton.type = 'button';

      detailsButton.title = 'Project Details';

      detailsButton.setAttribute(

        'aria-label',

        'Project details: ' + project.title

      );


      detailsButton.append(icon('file'));


      detailsButton.addEventListener('click', () => {

        open(i, 'details', detailsButton);

      });


      actions.append(detailsButton);


      /* DIRECT WEBSITE LINK */

      const liveUrl = safeUrl(project.url);


      if (liveUrl) {

        const linkButton = externalLink(

          liveUrl,

          '',

          'icon-button'

        );


        linkButton.title = 'View Live Website';

        linkButton.setAttribute(

          'aria-label',

          'Visit ' + project.title

        );


        linkButton.append(icon('link'));

        actions.append(linkButton);

      }


      overlay.append(text, actions);

      card.append(overlay);

      grid.append(card);


      /* PROJECT SCROLL ANIMATION */

      if (revealObserver) {

        watchReveal(

          card,

          'zoom',

          (i % 6) * 55

        );

      }

    });

  }


  /* CREATE FILTER BUTTONS */

  filters.replaceChildren();


  categories.forEach(category => {

    const button = element(

      'button',

      'filter',

      category

    );


    button.type = 'button';

    button.dataset.category = category;


    button.addEventListener('click', () => {

      active = category;

      render();

    });


    filters.append(button);

  });


  /* =========================================
     PROJECT DETAILS POPUP
  ========================================= */

  function show() {

    const project = visible[index];

    if (!project) return;


    $('#dialogTitle').textContent = project.title;


    const body = $('#dialogContent');

    body.replaceChildren();


    const photo = preview(

      project,

      'dialog-image'

    );


    if (photo.tagName === 'IMG') {

      photo.loading = 'eager';

    }


    body.append(photo);


    if (mode === 'details') {

      body.append(

        element('p', '', project.category),

        element('p', '', project.description)

      );


      if (project.tags?.length) {

        const tags = element('div', 'tags');


        project.tags.forEach(tag => {

          tags.append(

            element('span', '', tag)

          );

        });


        body.append(tags);

      }

    }


    /* LIVE WEBSITE AND GITHUB BUTTONS */

    const links = element('div', 'dialog-links');

    const live = safeUrl(project.url);

    const repo = safeUrl(project.github);


    if (live) {

      const liveButton = externalLink(

        live,

        'View Live Website',

        'button'

      );


      liveButton.append(icon('link'));

      links.append(liveButton);

    }


    if (repo && mode === 'details') {

      links.append(

        externalLink(

          repo,

          'GitHub Repository',

          'button secondary'

        )

      );

    }


    body.append(links);


    $('#previousProject').disabled = index === 0;

    $('#nextProject').disabled =

      index === visible.length - 1;

  }


  /* OPEN PROJECT */

  function open(i, type, button) {

    index = i;

    mode = type;

    opener = button;


    show();


    previousOverflow = document.body.style.overflow;

    dialog.showModal();

    document.body.style.overflow = 'hidden';

    $('#dialogClose').focus();

  }


  /* SWITCH PROJECT */

  function move(delta) {

    const next = index + delta;

    if (next >= 0 && next < visible.length) {

      index = next;

      show();

    }

  }


  $('#dialogClose').addEventListener('click', () => {

    dialog.close();

  });


  $('#previousProject').addEventListener('click', () => {

    move(-1);

  });


  $('#nextProject').addEventListener('click', () => {

    move(1);

  });


  /* KEYBOARD ARROW NAVIGATION */

  dialog.addEventListener('keydown', e => {

    if (e.key === 'ArrowLeft') {

      e.preventDefault();

      move(-1);

    }

    if (e.key === 'ArrowRight') {

      e.preventDefault();

      move(1);

    }

  });


  /* CLOSE POPUP ON OUTSIDE CLICK */

  dialog.addEventListener('click', e => {

    if (e.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();


    if (

      e.clientX < rect.left ||

      e.clientX > rect.right ||

      e.clientY < rect.top ||

      e.clientY > rect.bottom

    ) {

      dialog.close();

    }

  });


  dialog.addEventListener('close', () => {

    document.body.style.overflow = previousOverflow;

    opener?.focus();

  });


  render();

}


/* =========================================
   TESTIMONIAL SLIDER
========================================= */

function setupTestimonials() {

  const entries = CONFIG.testimonials.filter(

    t => t.name && t.quote

  );


  if (!entries.length) return;


  const section = $('#testimonials');

  const content = $('#testimonialContent');

  const controls = $('#testimonialControls');

  section.hidden = false;


  let index = 0;

  let timer;


  function render() {

    const t = entries[index];

    content.replaceChildren();


    if (t.image) {

      content.append(image(t.image, t.name));

    }


    content.append(

      element('blockquote', '', '“' + t.quote + '”'),

      element('h3', '', t.name)

    );


    if (t.role) {

      content.append(element('p', '', t.role));

    }


    $$('button', controls).forEach((button, i) => {

      button.classList.toggle(

        'active',

        i === index

      );

      button.setAttribute(

        'aria-pressed',

        String(i === index)

      );

    });

  }


  function stop() {

    clearInterval(timer);

  }


  function start() {

    stop();

    if (

      !motion.matches &&

      entries.length > 1 &&

      !section.matches(':hover') &&

      !section.contains(document.activeElement)

    ) {

      timer = setInterval(() => {

        index = (index + 1) % entries.length;

        render();

      }, 5000);

    }

  }


  entries.forEach((_, i) => {

    const button = element('button');

    button.type = 'button';

    button.setAttribute(

      'aria-label',

      'Show testimonial ' + (i + 1)

    );


    button.addEventListener('click', () => {

      index = i;

      render();

    });


    controls.append(button);

  });


  section.addEventListener('mouseenter', stop);

  section.addEventListener('mouseleave', start);

  section.addEventListener('focusin', stop);


  section.addEventListener('focusout', e => {

    if (!section.contains(e.relatedTarget)) {

      requestAnimationFrame(start);

    }

  });


  motion.addEventListener('change', start);


  render();

  start();

}


/* =========================================
   CONTACT FORM FUNCTIONALITY
========================================= */

function setupContact() {

  const form = $('#contactForm');

  const status = $('#formStatus');

  const button = $('#sendButton');

  const endpoint = safeUrl(CONFIG.formEndpoint);


  if (endpoint) {

    $('#formNote').textContent =

      'Your message will be submitted through the configured contact service.';

  }


  form.addEventListener('submit', async e => {

    e.preventDefault();


    if (!form.reportValidity()) return;


    const data = new FormData(form);


    /* SPAM PROTECTION */

    if (data.get('website')) return;


    /* VALIDATE REQUIRED FIELDS */

    for (const key of [

      'name',

      'email',

      'subject',

      'message'

    ]) {

      if (!String(data.get(key) || '').trim()) {

        status.textContent =

          'Please complete every required field.';

        return;

      }

    }


    /* EMAIL APPLICATION FALLBACK */

    if (!endpoint) {

      const subject = encodeURIComponent(

        String(data.get('subject'))

      );


      const body = encodeURIComponent(

        `Name: ${data.get('name')}\n` +

        `Email: ${data.get('email')}\n\n` +

        `${data.get('message')}`

      );


      status.textContent =

        'Your email application will open. Please send the prepared message there.';


      window.location.href =

        `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;


      return;

    }


    /* DIRECT EMAIL SUBMISSION */

    button.disabled = true;

    button.textContent = 'Sending...';

    status.textContent = 'Submitting your message...';


    try {

      data.delete('website');


      const response = await fetch(endpoint, {

        method: 'POST',

        body: data,

        headers: {

          Accept: 'application/json'

        }

      });


      if (!response.ok) {

        throw new Error('Submission failed');

      }


      status.textContent =

        'Your message was submitted successfully.';


      form.reset();

    } catch (error) {

      status.textContent =

        'Unable to submit your message. Please try again or contact me directly by email.';

    } finally {

      button.disabled = false;

      button.textContent = 'Send Message';

    }

  });

}


/* =========================================
   INITIALIZE WEBSITE
========================================= */

setupPersonalAssets();

setupTyping();

setupNavigation();

setupSkills();

setupPortfolio();

setupTestimonials();

setupContact();

setupReveal();

setupReadingProgress();
