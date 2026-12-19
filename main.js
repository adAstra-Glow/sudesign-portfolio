const content = {
  nav: [
    { label: '简介', href: '#hero' },
    { label: '平台经验', href: '#showcase' },
    { label: '项目作品', href: '#story' },
    { label: '关于摄影', href: '#testimonials' }
  ],
  hero: {
    title: [
      ['UI&UX - ', 'DES'],
      'PORTFOLIO'
    ],
    primary: { label: '快速预览', href: '#showcase' },
    image:
      './images/hero.webp'
  },
  showcase: [
    {
      tone: '不同平台的经验',
      accent: '#5c1fd5',
      titleAccent: '#FFFAC5',
      bg: '#5c1fd5',
      folderColor: '#f0d2c8',
      title: '智能硬件XR visionpro',
      facts: [
        { label: '关键词', value: '# 智能硬件\n# 定义交互控件\n# UI&UX独立负责' }
      ],
      drawerImages: [
        './images/drawer_img/4-1.webp',
        './images/drawer_img/4-2.webp',
        './images/drawer_img/4-3.webp',
        './images/drawer_img/4-4.webp',
        './images/drawer_img/4-5.webp',
        './images/drawer_img/4-6.webp'
      ],
      actions: [
        { label: '查看更多', type: 'drawer' }
      ]
    },
    {
      tone: '不同平台的经验',
      accent: '#21008E',
      titleAccent: '#FFFAC5',
      bg: '#21008E',
      folderColor: '#f0d2c8',
      title: '金融交易项目 PC端',
      facts: [
        { label: '关键词', value: '# PC桌面端\n# win&mac 双系统\n# 多模块多窗口' }
      ],
      drawerImages: [
        './images/drawer_img/3-1.webp',
        './images/drawer_img/3-22.webp',
        './images/drawer_img/3-33.webp',
        './images/drawer_img/3-44.webp',
        './images/drawer_img/3-55.webp',
        './images/drawer_img/3-66.webp',
        './images/drawer_img/3-77.webp',
        './images/drawer_img/3-88.webp'
      ],
      actions: [
        { label: '查看更多', type: 'drawer' }
      ]
    },
    {
      tone: '不同平台的经验',
      accent: '#414FFF',
      titleAccent: '#FFFAC5',
      bg: '#414FFF',
      folderColor: '#f0d2c8',
      title: '海外版0到1 APP',
      facts: [
        { label: '关键词', value: '# 海外APP\n# 组件库搭建\n# 多语言适配' }
      ],
      drawerImages: [
        './images/drawer_img/2-1.webp',
        './images/drawer_img/2-2.webp',
        './images/drawer_img/2-3.webp',
        './images/drawer_img/2-4.webp',
        './images/drawer_img/2-5.webp',
        './images/drawer_img/2-6.webp',
        './images/drawer_img/2-7.webp',
        './images/drawer_img/2-8.webp',
        './images/drawer_img/2-9.webp',
        './images/drawer_img/2-10.webp',
        './images/drawer_img/2-11.webp'
      ],
      actions: [
        { label: '查看更多', type: 'drawer' }
      ]
    }
  ],
  drawerItems: {
    statsRedesign: {
      title: 'APP 改版优化',
      image: './images/stats2.webp',
      facts: [
        { label: '关键词', value: '# 改版APP\n# 设计迭代' },
        { label: '设计难点', value: '· 信息整合\n· 兼容旧版本\n· 用户体验' }
      ],
      drawerImages: [
        './images/drawer_img/1-1.webp',
        './images/drawer_img/1-2.webp',
        './images/drawer_img/1-3.webp',
        './images/drawer_img/1-4.webp',
        './images/drawer_img/1-5.webp',
        './images/drawer_img/1-6.webp',
        './images/drawer_img/1-7.webp',
        './images/drawer_img/1-8.webp',
        './images/drawer_img/1-9.webp',
        './images/drawer_img/1-10.webp',
        './images/drawer_img/1-11.webp',
        './images/drawer_img/1-12.webp'
      ]
    }
  },
  why: {
    eyebrow: '主要案例4-海外APP&0到1',
    button: { label: '查看更多', type: 'drawer', showcaseIndex: 2 },
    titleImage: './images/why_img/why_img.webp',
    titleAlt: '主要案例1-出海APP&0到1',
    chips: [],
    items: [
      {
        icon: '01',
        bg: '#f4cabb',
        title: '风格定义',
        copy: '色彩系统、品牌风格的延伸与定义，其它地区的用户习惯。'
      },
      {
        icon: '02',
        bg: '#e2cdd9',
        title: '组件库搭建',
        copy: '操作控件的封装与维护，如：按钮、输入框、下拉框等。文字与图标的定义。'
      },
      {
        icon: '03',
        bg: '#d1dae0',
        title: '多语言适配',
        copy: '中文地区⼀⾏多列字段不适⽤于海外版的布局，多语⾔需要考虑更多的⽂字横向空间。'
      }
    ]
  },
  story: {
    eyebrow: '主要案例1-智能硬件XR',
    title: 'VisionPro APP',
    copy: '',
    button: { label: '查看更多', type: 'drawer', showcaseIndex: 0 },
    image: './images/story_img/studio.webp'
  },
  statsIntro: {
    eyebrow: '主要案例2-APP改版优化',
  },
  stats: [
    {
      kind: 'image',
      image:
        './images/stats1.webp',
      text: ''
    },
    {
      kind: 'text',
      value: 'Redesign',
      text: '如何将信息重新整合再分类'
    },
    {
      kind: 'image',
      image:
        './images/stats2.webp'
    },
    {
      kind: 'text',
      text: '合理优化信息层级，通过删减、对比、隐藏次要信息，对关键信息进行有效曝光。',
      button: { label: '查看更多', type: 'drawer', showcaseIndex: 0, drawerKey: 'statsRedesign' }
    },
    {
      kind: 'image',
      image:
        './images/stats3.webp'
    }
  ],
  subscription: {
    eyebrow: '主要案例3-金融交易PC端',
    title: 'turn the system into your own portfolio language',
    button: { label: '查看更多', type: 'drawer', showcaseIndex: 1 },
    scenes: [
      {
        slug: 'gaze',
        ariaLabel: '视线按左上到右下的顺序被引导浏览桌面界面'
      },
      {
        slug: 'windows',
        ariaLabel: '多窗口界面用层级和高亮聚焦当前任务'
      },
      {
        slug: 'rail',
        ariaLabel: '横向长内容把关键操作固定在靠前位置'
      }
    ]
  },
  testimonials: [
    {
      name: 'borna',
      image:
        './images/gallery_img/DSC_4673.webp'
    },
    {
      name: 'vicki',
      image:
        './images/gallery_img/DSC_4671.webp'
    },
    {
      name: 'nick',
      image:
        './images/gallery_img/DSC_4678.webp'
    }
  ],
  gallery: {
    eyebrow: '关于摄影',
    title: 'I also like photography\nclick, click!',
    button: { label: '回到顶部', href: '#hero' },
    cards: [
      {
        image:
          './images/gallery_img/DSC_4674.webp',
        x: '18%',
        y: '22%',
        width: '15%',
        height: '32%',
        clusterX: '-8%',
        clusterY: '-6%',
        rotateFrom: -18,
        z: 1
      },
      {
        image:
          './images/gallery_img/DSC_4675.webp',
        x: '85%',
        y: '40%',
        width: '15%',
        height: '30%',
        clusterX: '6%',
        clusterY: '-4%',
        rotateFrom: 20,
        z: 2
      },
      {
        image:
          './images/gallery_img/DSC_4679.webp',
        x: '90%',
        y: '73%',
        width: '12%',
        height: '32%',
        clusterX: '-4%',
        clusterY: '7%',
        rotateFrom: -14,
        z: 4
      },
      {
        image:
          './images/gallery_img/DSC_4677.webp',
        x: '9%',
        y: '15%',
        width: '14%',
        height: '34%',
        clusterX: '-10%',
        clusterY: '0%',
        rotateFrom: 15,
        z: 5
      },
      {
        image:
          './images/gallery_img/DSC_4678.webp',
        x: '78%',
        y: '77%',
        width: '13%',
        height: '12%',
        clusterX: '3%',
        clusterY: '12%',
        rotateFrom: -8,
        z: 6
      },
      {
        image:
          './images/gallery_img/DSC_4676.webp',
        x: '14%',
        y: '75%',
        width: '16%',
        height: '15%',
        clusterX: '-2%',
        clusterY: '9%',
        rotateFrom: 18,
        z: 7
      },
      {
        image:
          './images/gallery_img/DSC_4672.webp',
        x: '28%',
        y: '70%',
        width: '16%',
        height: '15%',
        clusterX: '-2%',
        clusterY: '9%',
        rotateFrom: 32,
        z: 3
      }
    ]
  },
  footer: {
    links: [
      { label: '简介', href: '#hero' },
      { label: '平台经验', href: '#showcase' },
      { label: '项目作品', href: '#story' },
      { label: '关于摄影', href: '#testimonials' }
    ],
    copy: '© vibe coding: Codex 5.6/Opus 4.8/Sonnet 4.7/Cursor.'
  }
};

const galleryCluster = {
  centerX: 50,
  centerY: 30,
  spread: 0.55
};

const state = {
  showcaseHeight: 0,
  showcaseStart: 0,
  activeShowcaseIndex: 0,
  subscriptionHeight: 0,
  activeSubscriptionScene: 0,
  subscriptionWheelIntent: 0,
  subscriptionSnapAnimating: false,
  subscriptionUnlockDown: false,
  testimonialsVisible: false,
  testimonialIndex: 0,
  testimonialPrevIndex: null,
  testimonialProgress: 0,
  story3d: {
    x: 0,
    y: 0,
    z: 0,
    rotateX: 0,
    rotateY: 0
  },
  /** Horizontal translate (px) applied when the left/right slider is at center (0). */
  story3dBaselineX: 0,
  heroWave: {
    enabled: false,
    active: false,
    x: 50,
    y: 46,
    targetX: 50,
    targetY: 46,
    strength: 0,
    targetStrength: 0,
    dx: 0,
    dy: 0,
    targetDx: 0,
    targetDy: 0,
    phase: 0,
    titleChars: [],
    lastClientX: 0,
    lastClientY: 0
  },
  galleryDrag: {
    activeCard: null,
    pointerId: null,
    offsetX: 0,
    offsetY: 0,
    positions: new Map(),
    nextZ: 20
  },
  lastTimestamp: 0
};

const els = {
  body: document.body,
  desktopNav: document.getElementById('desktop-nav'),
  closeDrawer: document.getElementById('close-drawer'),
  previewDrawer: document.getElementById('preview-drawer'),
  previewBackdrop: document.getElementById('preview-backdrop'),
  drawerContent: document.getElementById('drawer-content'),
  heroSection: document.getElementById('hero'),
  heroMedia: document.getElementById('hero-media'),
  heroEyebrow: document.getElementById('hero-eyebrow'),
  heroTitle: document.getElementById('hero-title'),
  heroCopy: document.getElementById('hero-copy'),
  showcaseSection: document.getElementById('showcase'),
  showcaseList: document.getElementById('showcase-list'),
  whyEyebrow: document.getElementById('why-eyebrow'),
  whyTitle: document.getElementById('why-title'),
  whyCopy: document.getElementById('why-copy'),
  whyChips: document.getElementById('why-chips'),
  whyGrid: document.getElementById('why-grid'),
  whyButton: document.getElementById('why-button'),
  storySection: document.getElementById('story'),
  storyMedia: document.getElementById('story-media'),
  storyImage: document.getElementById('story-image'),
  storyEyebrow: document.getElementById('story-eyebrow'),
  storyTitle: document.getElementById('story-title'),
  storyCopy: document.getElementById('story-copy'),
  storyButton: document.getElementById('story-button'),
  storyControls: document.querySelectorAll('[data-story-control]'),
  storyReset: document.getElementById('story-reset'),
  statsEyebrow: document.getElementById('stats-eyebrow'),
  statsTitle: document.getElementById('stats-title'),
  statsGrid: document.getElementById('stats-grid'),
  subscriptionSection: document.getElementById('subscription'),
  subscriptionEyebrow: document.getElementById('subscription-eyebrow'),
  subscriptionButton: document.getElementById('subscription-button'),
  subscriptionItems: document.getElementById('subscription-items'),
  testimonialsMedia: document.getElementById('testimonials-media'),
  testimonialPrev: document.getElementById('testimonial-prev'),
  testimonialNext: document.getElementById('testimonial-next'),
  galleryEyebrow: document.getElementById('gallery-eyebrow'),
  galleryTitle: document.getElementById('gallery-title'),
  galleryCopy: document.getElementById('gallery-copy'),
  galleryButton: document.getElementById('gallery-button'),
  galleryStage: document.getElementById('gallery-stage'),
  footerNav: document.getElementById('footer-nav'),
  footerCopy: document.getElementById('footer-copy')
};

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const theme = entry.target.dataset.theme;
      if (theme) {
        els.heroTitle.dataset.theme = theme;
      }
    });
  },
  { threshold: 0.45 }
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  { threshold: 0.18 }
);

const testimonialsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      state.testimonialsVisible = entry.isIntersecting;
    });
  },
  { threshold: 0.3 }
);

function flattenHeroTitleForDataset(textOrLines) {
  if (typeof textOrLines === 'string') return textOrLines;
  const joinGroup = (g) => (typeof g === 'string' ? g : g.join(''));
  return textOrLines.map(joinGroup).join('\n');
}

function heroTitleAppendLine(container, line, { nowrap = false } = {}) {
  const lineEl = document.createElement('span');
  lineEl.className = 'hero__title-line';
  if (nowrap) lineEl.classList.add('hero__title-line--nowrap');

  line.split('').forEach((char) => {
    if (char === ' ') {
      lineEl.append(document.createTextNode(' '));
      return;
    }

    const span = document.createElement('span');
    span.className = 'hero__title-char';
    span.textContent = char;
    lineEl.append(span);
  });

  container.append(lineEl);
}

function renderHeroTitle(textOrLines) {
  els.heroTitle.textContent = '';
  els.heroTitle.dataset.title = flattenHeroTitleForDataset(textOrLines);

  const appendStandaloneLine = (line, opts) =>
    heroTitleAppendLine(els.heroTitle, line, opts);

  if (typeof textOrLines === 'string') {
    textOrLines.split(/\n/).forEach((line) => appendStandaloneLine(line));
  } else {
    textOrLines.forEach((item, idx) => {
      const isLast = idx === textOrLines.length - 1;
      if (Array.isArray(item)) {
        const group = document.createElement('span');
        group.className = 'hero__title-line-group';
        item.forEach((segment) =>
          heroTitleAppendLine(group, segment)
        );
        els.heroTitle.append(group);
      } else {
        appendStandaloneLine(item, { nowrap: isLast });
      }
    });
  }

  state.heroWave.titleChars = [...els.heroTitle.querySelectorAll('.hero__title-char')];
}

function createViewMoreIconMarkup() {
  return `
    <svg
      class="view-more-button__icon"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M5 12h14"
      />
      <path
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        d="m12 5 7 7-7 7"
      />
    </svg>
  `;
}

function applyViewMoreButton(button, label) {
  if (!button) return;
  button.classList.add('view-more-button');
  button.classList.remove('primary-button');
  button.setAttribute('aria-label', label);
  button.innerHTML = createViewMoreIconMarkup();
}

function fillText() {
  els.heroMedia.style.backgroundImage = `url("${content.hero.image}")`;
  els.heroEyebrow.textContent = content.hero.eyebrow;
  renderHeroTitle(content.hero.title);
  els.heroCopy.textContent = content.hero.copy;

  els.whyEyebrow.textContent = content.why.eyebrow;
  if (content.why.titleImage) {
    els.whyTitle.classList.add('why-title--image');
    els.whyTitle.textContent = '';

    const whyTitleImage = document.createElement('img');
    whyTitleImage.className = 'why-title__image';
    whyTitleImage.src = content.why.titleImage;
    whyTitleImage.alt = content.why.titleAlt || content.why.eyebrow || '';
    whyTitleImage.decoding = 'async';
    whyTitleImage.loading = 'lazy';
    els.whyTitle.append(whyTitleImage);
  } else {
    els.whyTitle.textContent = content.why.title;
  }
  els.whyCopy.textContent = content.why.copy;

  applyViewMoreButton(els.whyButton, content.why.button.label);
  els.whyButton.dataset.openDrawer = String(content.why.button.showcaseIndex ?? 0);

  els.storyImage.src = content.story.image;
  els.storyEyebrow.textContent = content.story.eyebrow;
  els.storyTitle.textContent = content.story.title;
  els.storyCopy.textContent = content.story.copy;
  applyViewMoreButton(els.storyButton, content.story.button.label);
  els.storyButton.dataset.openDrawer = String(content.story.button.showcaseIndex ?? 0);

  els.statsEyebrow.textContent = content.statsIntro.eyebrow;
  els.statsTitle.textContent = content.statsIntro.title;

  els.subscriptionEyebrow.textContent = content.subscription.eyebrow;
  applyViewMoreButton(els.subscriptionButton, content.subscription.button.label);
  els.subscriptionButton.dataset.openDrawer = String(content.subscription.button.showcaseIndex ?? 0);

  els.galleryEyebrow.textContent = content.gallery.eyebrow;
  els.galleryTitle.textContent = content.gallery.title;
  els.galleryCopy.textContent = content.gallery.copy;
  els.galleryButton.textContent = content.gallery.button.label;
  els.galleryButton.href = content.gallery.button.href;

  els.footerCopy.textContent = content.footer.copy;
}

function renderNav() {
  const markup = content.nav
    .map(
      (item) => `
        <li><a class="nav-link" href="${item.href}">${item.label}</a></li>
      `
    )
    .join('');

  els.desktopNav.innerHTML = markup;

  els.footerNav.innerHTML = content.footer.links
    .map(
      (item) => `
        <li><a class="nav-link" href="${item.href}">${item.label}</a></li>
      `
    )
    .join('');
}

function renderShowcase() {
  const PREVIEW_COUNT = 3;
  const folderTabs = ['VISION PRO', 'PC', 'APP'];

  els.showcaseList.innerHTML = content.showcase
    .map((item, index) => {
      const titleParts = item.title.split(' ');
      const accentWord = titleParts.pop();
      const baseTitle = titleParts.join(' ');

      const facts = item.facts
        .map(
          (fact) => `
            <div class="showcase-card__fact">
              <small>${fact.label}</small>
              <p>${fact.value}</p>
            </div>
          `
        )
        .join('');

      const actions = item.actions
        .filter((action) => action.type === 'drawer')
        .map(
          (action) =>
            `<button class="view-more-button" type="button" data-showcase-drawer="${index}" aria-label="${action.label}">${createViewMoreIconMarkup()}</button>`
        )
        .join('');

      const previewImages = (item.drawerImages || []).slice(0, PREVIEW_COUNT);
      const folderColor = /^#[0-9a-fA-F]{3,8}$/.test(item.folderColor || '')
        ? item.folderColor
        : '#f0d2c8';
      const thumbStack = previewImages.length
        ? `<div class="showcase-thumbs" data-showcase-drawer="${index}" style="--folder-color:${folderColor}">
            <div class="showcase-thumbs__stage">
              <span class="showcase-folder__ground" aria-hidden="true"></span>
              <div class="showcase-folder">
                <div class="showcase-folder__sizer" aria-hidden="true"></div>
                <div class="showcase-folder__back" aria-hidden="true"></div>
                <div class="showcase-folder__pocket">
                  <span class="showcase-folder__sheet showcase-folder__sheet--grid" aria-hidden="true"></span>
                  <span class="showcase-folder__sheet showcase-folder__sheet--plain" aria-hidden="true"></span>
                  ${previewImages
                    .map(
                      (src, peekIndex) =>
                        `<img class="showcase-folder__peek" src="${src}" alt="" loading="lazy" decoding="async" data-peek="${peekIndex}" />`
                    )
                    .join('')}
                </div>
                <div class="showcase-folder__front">
                  <span class="showcase-folder__tab">${folderTabs[index] || 'PROJECT'}</span>
                </div>
              </div>
            </div>
            <span class="showcase-thumbs__hint">+${(item.drawerImages || []).length} 张</span>
          </div>`
        : '';

      return `
        <li
          class="showcase-card"
          data-showcase-item="${index}"
          style="
            --card-accent: ${item.accent};
            --card-title-accent: ${item.titleAccent ?? item.accent};
            --card-bg: ${item.bg};
            --card-image: url('${item.image}');
            z-index: ${content.showcase.length - index};
          "
        >
          <article class="showcase-card__surface">
            <div class="showcase-card__topbar">${item.tone}</div>
            <div class="showcase-card__body">
              <div class="showcase-card__lead">
                ${thumbStack}
              </div>
              <div class="showcase-card__meta">
                <h2 class="showcase-card__title">${baseTitle} <span>${accentWord}</span></h2>
                <div class="showcase-card__facts">${facts}</div>
                <div class="showcase-card__actions">${actions}</div>
              </div>
            </div>
          </article>
        </li>
      `;
    })
    .join('');
}

function setupThumbsTilt() {
  const MAX_TILT = 8;
  document.querySelectorAll('.showcase-thumbs').forEach((container) => {
    const stage = container.querySelector('.showcase-thumbs__stage');
    if (!stage) return;

    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const cx = (e.clientX - rect.left) / rect.width - 0.5;
      const cy = (e.clientY - rect.top) / rect.height - 0.5;
      container.style.setProperty('--ry', `${cx * MAX_TILT}deg`);
      container.style.setProperty('--rx', `${-cy * MAX_TILT}deg`);
    });

    container.addEventListener('mouseleave', () => {
      container.style.setProperty('--ry', '0deg');
      container.style.setProperty('--rx', '0deg');
    });
  });
}

function renderWhy() {
  els.whyChips.innerHTML = content.why.chips
    .map(
      (chip) => `
        <div class="why__chip">
          <span class="why__chip-image" style="background-image:url('${chip.image}')"></span>
          <span>${chip.label}</span>
        </div>
      `
    )
    .join('');

  els.whyGrid.innerHTML = content.why.items
    .map(
      (item) => `
        <article class="why-card">
          <div class="why-card__icon" style="--card-bg:${item.bg}">${item.icon}</div>
          <h3 class="why-card__title">${item.title}</h3>
          <p class="why-card__copy">${item.copy}</p>
        </article>
      `
    )
    .join('');
}

function renderStats() {
  els.statsGrid.innerHTML = content.stats
    .map((item) => {
      const imageLayer = item.image
        ? `<div class="stats-card__media" style="background-image:url('${item.image}')"></div>`
        : '';
      const mode = item.kind === 'image' ? 'stats-card__content stats-card__content--image' : 'stats-card__content';

      return `
        <article class="stats-card">
          ${imageLayer}
          <div class="${mode}">
            ${item.value ? `<p class="stats-card__value">${item.value}</p>` : ''}
            ${item.text ? `<p class="stats-card__text">${item.text}</p>` : ''}
            ${
              item.button
                ? `<button class="view-more-button stats-card__button" type="button" data-open-drawer="${item.button.showcaseIndex ?? ''}" data-open-drawer-key="${item.button.drawerKey ?? ''}" aria-label="${item.button.label}">${createViewMoreIconMarkup()}</button>`
                : ''
            }
          </div>
        </article>
      `;
    })
    .join('');
}

function renderSubscriptionScene(scene, index) {
  const isActive = index === 0 ? ' is-active' : '';
  const commonAttrs = `class="pc-scene pc-scene--${scene.slug}${isActive}" data-subscription-scene="${index}" aria-hidden="${index === 0 ? 'false' : 'true'}"`;

  if (scene.slug === 'gaze') {
    return `
      <article ${commonAttrs}>
        <div class="pc-visual pc-visual--gaze" role="img" aria-label="${scene.ariaLabel}">
          <div class="pc-frame">
            <span class="pc-frame__camera"></span>
            <div class="pc-topbar">
              <span></span><span></span><span></span>
            </div>
            <div class="pc-dashboard">
              <span class="pc-widget pc-widget--hero"></span>
              <span class="pc-widget"></span>
              <span class="pc-widget pc-widget--chart"></span>
              <span class="pc-widget"></span>
              <span class="pc-widget pc-widget--wide"></span>
            </div>
            <svg class="pc-gaze-path" viewBox="0 0 520 320" aria-hidden="true">
              <path d="M74 72 C168 52 210 126 276 116 S356 170 434 154 S480 232 444 262" />
            </svg>
            <span class="pc-focus pc-focus--one"></span>
            <span class="pc-focus pc-focus--two"></span>
            <span class="pc-focus pc-focus--three"></span>
          </div>
        </div>
      </article>
    `;
  }

  if (scene.slug === 'windows') {
    return `
      <article ${commonAttrs}>
        <div class="pc-visual pc-visual--windows" role="img" aria-label="${scene.ariaLabel}">
          <div class="pc-window-stack">
            <span class="pc-window pc-window--back"></span>
            <span class="pc-window pc-window--side"></span>
            <span class="pc-window pc-window--front">
              <span class="pc-window__row"></span>
              <span class="pc-window__row"></span>
              <span class="pc-window__row"></span>
            </span>
            <span class="pc-link pc-link--a"></span>
            <span class="pc-link pc-link--b"></span>
            <span class="pc-cursor" aria-hidden="true"></span>
          </div>
        </div>
      </article>
    `;
  }

  return `
    <article ${commonAttrs}>
      <div class="pc-visual pc-visual--rail" role="img" aria-label="${scene.ariaLabel}">
        <div class="pc-wide-board">
          <div class="pc-action-dock">
            <span></span><span></span><span></span>
          </div>
          <div class="pc-data-rail">
            ${Array.from({ length: 18 }, (_, itemIndex) => `<span style="--rail-index:${itemIndex}"></span>`).join('')}
          </div>
          <span class="pc-rail-glow"></span>
        </div>
      </div>
    </article>
  `;
}

function renderSubscription() {
  const scenes = content.subscription.scenes || [];
  const dots = scenes
    .map(
      (_, index) => `
        <span class="pc-scroll-dot${index === 0 ? ' is-active' : ''}" data-subscription-dot="${index}" aria-hidden="true"></span>
      `
    )
    .join('');

  els.subscriptionItems.innerHTML = `
    <div class="pc-scroll-stage" style="--scene-count:${Math.max(scenes.length, 1)}">
      <div class="pc-scroll-stage__scenes">
        ${scenes.map(renderSubscriptionScene).join('')}
      </div>
      <div class="pc-scroll-dots" aria-hidden="true">${dots}</div>
    </div>
  `;
}

function renderTestimonials() {
  els.testimonialsMedia.innerHTML = content.testimonials
    .map(
      (item, index) => `
        <div class="testimonial-image${index === 0 ? ' is-active' : ''}" data-testimonial-image="${index}" style="background-image:url('${item.image}')"></div>
      `
    )
    .join('');
}

function renderGallery() {
  els.galleryStage.innerHTML = content.gallery.cards
    .map(
      (card, index) => `
        <div
          class="gallery-card"
          data-gallery-card="${index}"
          data-target-x="${card.x}"
          data-target-y="${card.y}"
          data-cluster-x="${card.clusterX}"
          data-cluster-y="${card.clusterY}"
          data-rotate-from="${card.rotateFrom}"
          style="--card-width:${card.width}; --card-height:${card.height}; --gallery-z:${card.z};"
        >
          <div class="gallery-card__media" style="background-image:url('${card.image}')"></div>
        </div>
      `
    )
    .join('');
}

function setupDrawer() {
  const getDrawerItemByKey = (rawKey) => {
    if (!rawKey) return null;
    const key = String(rawKey).trim();
    if (!key) return null;

    const item = content.drawerItems?.[key];
    if (!item) return null;

    return item;
  };

  const resolveDrawerIndex = (rawIndex, fallbackIndex = 0) => {
    const parsedIndex = Number(rawIndex);
    const maxIndex = Math.max(content.showcase.length - 1, 0);
    const normalizedFallback = Number.isFinite(fallbackIndex) ? fallbackIndex : 0;
    const candidate = Number.isFinite(parsedIndex) ? parsedIndex : normalizedFallback;
    return Math.min(Math.max(candidate, 0), maxIndex);
  };

  const openWithItem = (source = 0) => {
    const isCustomItem = typeof source === 'object' && source !== null;
    const safeIndex = isCustomItem
      ? resolveDrawerIndex(state.activeShowcaseIndex || 0, 0)
      : resolveDrawerIndex(source, state.activeShowcaseIndex || 0);
    const item = isCustomItem ? source : content.showcase[safeIndex];
    if (!item) return;
    const drawerImages = Array.isArray(item.drawerImages)
      ? item.drawerImages.filter((src) => typeof src === 'string' && src.trim() !== '')
      : [];
    const fallbackTitle = item.title || 'Project';
    const facts = Array.isArray(item.facts) ? item.facts : [];
    const mediaStack = drawerImages.length
      ? drawerImages
          .map(
            (src, imageIndex) => `
        <div class="preview-drawer__media-frame">
          <img class="preview-drawer__media-image" src="${src}" alt="${fallbackTitle} preview ${imageIndex + 1}" decoding="async" loading="lazy" />
        </div>
      `
          )
          .join('')
      : `
        <div class="preview-drawer__media-frame">
          <img class="preview-drawer__media-image" src="${item.image || ''}" alt="${fallbackTitle} preview" decoding="async" loading="lazy" />
        </div>
      `;
    const meta = facts
      .map(
        (fact) => `
          <div class="preview-drawer__meta-item">
            <strong>${fact.label}</strong>
            <span>${fact.value.replaceAll('\n', ' · ')}</span>
          </div>
        `
      )
      .join('');

    els.drawerContent.innerHTML = `
      <div class="preview-drawer__media-stack">
        ${mediaStack}
      </div>
      
      <div class="preview-drawer__meta">${meta}</div>
    `;

    els.previewDrawer.classList.add('is-open');
    els.previewDrawer.setAttribute('aria-hidden', 'false');
    els.body.classList.add('no-scroll');
  };

  const closeDrawer = () => {
    els.previewDrawer.classList.remove('is-open');
    els.previewDrawer.setAttribute('aria-hidden', 'true');
    els.body.classList.remove('no-scroll');
  };

  els.closeDrawer.addEventListener('click', closeDrawer);
  els.previewBackdrop.addEventListener('click', closeDrawer);

  els.showcaseList.addEventListener('click', (event) => {
    const button = event.target.closest('[data-showcase-drawer]');
    if (!button) return;
    openWithItem(resolveDrawerIndex(button.dataset.showcaseDrawer, 0));
  });

  els.statsGrid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-open-drawer], [data-open-drawer-key]');
    if (!button) return;

    const customDrawerItem = getDrawerItemByKey(button.dataset.openDrawerKey);
    if (customDrawerItem) {
      openWithItem(customDrawerItem);
      return;
    }

    const drawerIndex = resolveDrawerIndex(
      button.dataset.openDrawer,
      state.activeShowcaseIndex || 0
    );
    openWithItem(drawerIndex);
  });

  [els.storyButton, els.subscriptionButton, els.whyButton].forEach((button) => {
    if (!button) return;
    button.addEventListener('click', (event) => {
      event.preventDefault();
      const drawerIndex = resolveDrawerIndex(
        button.dataset.openDrawer,
        state.activeShowcaseIndex || 0
      );
      openWithItem(drawerIndex);
    });
  });
}

function setupSmoothAnchors() {
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;

    event.preventDefault();
    const offset = 16;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
}

function setupSubscriptionScrollSnap() {
  const WHEEL_INTENT_THRESHOLD = 55;

  const canUseStickyScroll = () => {
    if (window.innerWidth < 1024) return false;
    if (!els.subscriptionSection.classList.contains('subscription--scrolling')) return false;
    if (els.body.classList.contains('no-scroll')) return false; // drawer/menu open
    return true;
  };

  const getPinTop = () => {
    const card = els.subscriptionSection.querySelector('.subscription__card');
    if (!card) return 16;

    const top = Number.parseFloat(window.getComputedStyle(card).top);
    return Number.isFinite(top) ? top : 16;
  };

  const shouldHandle = () => {
    if (!canUseStickyScroll()) return false;
    const rect = els.subscriptionSection.getBoundingClientRect();
    const pinTop = getPinTop();
    const withinPinnedBand = rect.top <= pinTop + 1 && rect.bottom >= window.innerHeight - 48;
    return withinPinnedBand;
  };

  const getMetrics = () => {
    const rect = els.subscriptionSection.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(rect.height - window.innerHeight, 1);
    const scenes = [...document.querySelectorAll('[data-subscription-scene]')];
    return { sectionTop, scrollableDistance, sceneCount: Math.max(scenes.length, 1) };
  };

  const snapToPinnedStart = () => {
    const { sectionTop } = getMetrics();
    state.subscriptionUnlockDown = false;
    state.subscriptionWheelIntent = 0;
    state.subscriptionSnapAnimating = true;
    window.scrollTo({ top: sectionTop - getPinTop(), behavior: 'smooth' });

    window.setTimeout(() => {
      state.subscriptionSnapAnimating = false;
    }, 360);
  };

  const scrollToScene = (sceneIndex) => {
    const { sectionTop, scrollableDistance, sceneCount } = getMetrics();
    const clamped = Math.min(Math.max(sceneIndex, 0), sceneCount - 1);

    // Nudge into the scene bucket so the floor() math in updateSubscriptionAnimation is stable.
    const targetProgress = (clamped + 0.02) / sceneCount;
    const targetY = sectionTop + targetProgress * scrollableDistance;

    state.subscriptionSnapAnimating = true;
    window.scrollTo({ top: targetY, behavior: 'smooth' });

    window.setTimeout(() => {
      state.subscriptionSnapAnimating = false;
    }, 420);
  };

  const finishAndReleaseDown = () => {
    const { sectionTop, scrollableDistance } = getMetrics();
    state.subscriptionUnlockDown = true;
    state.subscriptionWheelIntent = 0;
    state.subscriptionSnapAnimating = true;
    window.scrollTo({ top: sectionTop + scrollableDistance + 2, behavior: 'smooth' });
    window.setTimeout(() => {
      state.subscriptionSnapAnimating = false;
    }, 380);
  };

  window.addEventListener(
    'wheel',
    (event) => {
      if (!canUseStickyScroll()) return;
      if (event.deltaY === 0 || Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;

      const rect = els.subscriptionSection.getBoundingClientRect();
      const direction = event.deltaY > 0 ? 1 : -1;
      const pinTop = getPinTop();
      const isApproachingFromAbove =
        direction > 0 && rect.top > pinTop + 1 && rect.top < window.innerHeight * 0.78;

      if (state.subscriptionSnapAnimating) {
        event.preventDefault();
        return;
      }

      if (isApproachingFromAbove) {
        event.preventDefault();
        snapToPinnedStart();
        return;
      }

      if (!shouldHandle()) return;
      if (state.subscriptionUnlockDown) return;

      state.subscriptionWheelIntent += event.deltaY;

      if (Math.abs(state.subscriptionWheelIntent) < WHEEL_INTENT_THRESHOLD) {
        event.preventDefault();
        return;
      }

      const snapDirection = state.subscriptionWheelIntent > 0 ? 1 : -1;
      state.subscriptionWheelIntent = 0;

      const scenes = [...document.querySelectorAll('[data-subscription-scene]')];
      const lastSceneIndex = Math.max(scenes.length - 1, 0);
      const active = state.activeSubscriptionScene || 0;

      if (snapDirection > 0) {
        if (active < lastSceneIndex) {
          event.preventDefault();
          scrollToScene(active + 1);
          return;
        }

        // Third "down" scroll: once we are on the last scene, release page scrolling.
        event.preventDefault();
        finishAndReleaseDown();
        return;
      }

      // Scrolling up: allow leaving the section naturally when already at the first scene.
      if (active <= 0) return;

      event.preventDefault();
      scrollToScene(active - 1);
    },
    { passive: false }
  );

  window.addEventListener('scroll', () => {
    // If the user scrolls back upward into the section, re-enable snapping for the next pass.
    const rect = els.subscriptionSection.getBoundingClientRect();
    const isAbovePinnedBand = rect.top > getPinTop() + 1;
    if (isAbovePinnedBand) state.subscriptionUnlockDown = false;
  });
}

function updateShowcaseMetrics() {
  const panelCount = Math.max(content.showcase.length, 1);
  // Keep the sticky scene pinned for one viewport-height scroll per configured panel.
  state.showcaseHeight = window.innerHeight * (panelCount + 1);
  els.showcaseSection.style.height = `${state.showcaseHeight}px`;
}

function updateShowcaseAnimation() {
  const cards = [...document.querySelectorAll('[data-showcase-item]')];
  const rect = els.showcaseSection.getBoundingClientRect();
  const sectionHeight = Math.max(rect.height - window.innerHeight, 1);
  const progress = Math.min(Math.max(-rect.top / sectionHeight, 0), 1);
  const panelCount = Math.max(cards.length, 1);
  const transitionCount = Math.max(panelCount - 1, 0);
  const activeIndex = Math.min(Math.floor(progress * panelCount), panelCount - 1);
  const activeItem = content.showcase[activeIndex];

  cards.forEach((card, index) => {
    const panelOffset = index === 0 ? 0 : window.innerHeight * 0.12;

    card.style.setProperty('--clip-bottom', '0%');
    card.style.setProperty('--clip-top', index === 0 ? '0%' : '100%');
    card.style.setProperty('--panel-y', `${panelOffset}px`);
    card.style.setProperty('--topbar-y', index === 0 ? '0px' : `${window.innerHeight - panelOffset}px`);
    card.setAttribute('aria-hidden', index === activeIndex ? 'false' : 'true');
  });

  for (let index = 0; index < transitionCount; index += 1) {
    const start = index / panelCount;
    const end = (index + 1) / panelCount;
    const local = Math.min(Math.max((progress - start) / Math.max(end - start, 0.0001), 0), 1);

    if (local <= 0) continue;

    const nextPanelOffset = (1 - local) * window.innerHeight * 0.12;
    const nextRevealY = (1 - local) * window.innerHeight;

    cards[index].style.setProperty('--clip-bottom', `${local * 100}%`);
    cards[index + 1].style.setProperty('--clip-top', `${(1 - local) * 100}%`);
    cards[index + 1].style.setProperty('--panel-y', `${nextPanelOffset}px`);
    cards[index + 1].style.setProperty('--topbar-y', `${nextRevealY - nextPanelOffset}px`);
  }

  state.activeShowcaseIndex = activeIndex;
  if (activeItem) {
    els.showcaseSection.style.setProperty('--showcase-active-bg', activeItem.bg);
    els.showcaseSection.style.setProperty('--showcase-active-accent', activeItem.accent);
  }
}

function updateSubscriptionMetrics() {
  const sceneCount = Math.max(content.subscription.scenes?.length || 1, 1);
  const canUseStickyStory = window.innerWidth >= 1024;

  if (!canUseStickyStory) {
    state.subscriptionHeight = 0;
    els.subscriptionSection.style.height = '';
    els.subscriptionSection.classList.remove('subscription--scrolling');
    return;
  }

  state.subscriptionHeight = window.innerHeight * (sceneCount + 0.85);
  els.subscriptionSection.style.height = `${state.subscriptionHeight}px`;
  els.subscriptionSection.classList.add('subscription--scrolling');
}

function updateSubscriptionAnimation() {
  const scenes = [...document.querySelectorAll('[data-subscription-scene]')];
  if (!scenes.length) return;

  const dots = [...document.querySelectorAll('[data-subscription-dot]')];
  const rect = els.subscriptionSection.getBoundingClientRect();
  const scrollableDistance = Math.max(rect.height - window.innerHeight, 1);
  const progress = Math.min(Math.max(-rect.top / scrollableDistance, 0), 1);
  const sceneProgress = progress * scenes.length;
  const activeIndex = Math.min(Math.floor(sceneProgress), scenes.length - 1);
  const localProgress = sceneProgress - activeIndex;

  els.subscriptionSection.style.setProperty('--subscription-progress', progress.toFixed(4));
  els.subscriptionSection.style.setProperty('--subscription-local-progress', localProgress.toFixed(4));
  els.subscriptionSection.dataset.activeScene = String(activeIndex);
  state.activeSubscriptionScene = activeIndex;

  scenes.forEach((scene, index) => {
    const isActive = index === activeIndex;
    const distance = index - sceneProgress;

    scene.classList.toggle('is-active', isActive);
    scene.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    scene.style.setProperty('--scene-distance', distance.toFixed(4));
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle('is-active', index === activeIndex);
  });
}

function updateHeroParallax(scrollY) {
  els.heroMedia.style.transform = `translateY(${scrollY * 0.18}px)`;

  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const isMobile = viewportWidth < 768;
  const progress = Math.min(scrollY / Math.max(viewportHeight * 0.55, 1), 1);

  const startTop = isMobile ? 164 : 120;
  const endTop = isMobile ? 16 : 18;
  // Start state should feel "full-bleed" across the viewport.
  // We keep comfortable padding in CSS, so here we can safely use 0 + 100vw.
  const startLeft = 0;
  const endLeft = isMobile ? 1 : 2;
  const startWidth = viewportWidth;
  const endWidth = isMobile ? 126 : 182;
  // This value overrides the CSS fallback via --hero-title-size.
  // Increase it so the hero title reads larger and can span the full width.
  const startSize = Math.min(viewportWidth * (isMobile ? 0.26 : 0.15034), isMobile ? 210 : 320);
  const endSize = isMobile ? 20 : 28;

  const currentTop = startTop + (endTop - startTop) * progress;
  const currentLeft = startLeft + (endLeft - startLeft) * progress;
  const currentWidth = startWidth + (endWidth - startWidth) * progress;
  const currentSize = startSize + (endSize - startSize) * progress;

  els.heroTitle.style.setProperty('--hero-title-top', `${currentTop}px`);
  els.heroTitle.style.setProperty('--hero-title-left', `${currentLeft}px`);
  els.heroTitle.style.setProperty('--hero-title-width', `${currentWidth}px`);
  els.heroTitle.style.setProperty('--hero-title-size', `${currentSize}px`);

  const titleNavActive = progress >= 0.45;
  els.heroTitle.classList.toggle('hero__title--nav', titleNavActive);
  if (titleNavActive) {
    els.heroTitle.setAttribute('title', '回到页面顶部');
    els.heroTitle.setAttribute('tabindex', '0');
  } else {
    els.heroTitle.removeAttribute('title');
    els.heroTitle.removeAttribute('tabindex');
  }
}

function applyHeroWaveState() {
  if (!els.heroSection) return;

  const wave = state.heroWave;
  els.heroSection.style.setProperty('--hero-wave-x', `${wave.x.toFixed(2)}%`);
  els.heroSection.style.setProperty('--hero-wave-y', `${wave.y.toFixed(2)}%`);
  els.heroSection.style.setProperty('--hero-wave-strength', wave.strength.toFixed(3));
  els.heroSection.style.setProperty('--hero-wave-dx', `${wave.dx.toFixed(2)}px`);
  els.heroSection.style.setProperty('--hero-wave-dy', `${wave.dy.toFixed(2)}px`);
  const idleShiftX = Math.sin(wave.phase) * 5.5;
  const idleShiftY = Math.cos(wave.phase * 0.82) * 3.8;
  els.heroSection.style.setProperty('--hero-wave-shift-x', `${((wave.dx + idleShiftX) * wave.strength).toFixed(2)}px`);
  els.heroSection.style.setProperty('--hero-wave-shift-y', `${((wave.dy + idleShiftY) * wave.strength).toFixed(2)}px`);
}

function setHeroWaveEnabled(enabled) {
  const wave = state.heroWave;
  wave.enabled = enabled;
  wave.active = false;

  if (!enabled) {
    wave.targetStrength = 0;
    wave.targetDx = 0;
    wave.targetDy = 0;
  }
}

function resetHeroTitleWave() {
  state.heroWave.titleChars.forEach((char) => {
    char.style.setProperty('--char-x', '0px');
    char.style.setProperty('--char-y', '0px');
    char.style.setProperty('--char-skew', '0deg');
  });
}

function setupHeroWave() {
  if (!els.heroSection) return;

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const pointerOnCompactNavTitle = (event) =>
    els.heroTitle.classList.contains('hero__title--nav') &&
    (event.target === els.heroTitle || els.heroTitle.contains(event.target));

  els.heroSection.addEventListener('pointerenter', (event) => {
    const wave = state.heroWave;
    if (!wave.enabled) return;
    if (pointerOnCompactNavTitle(event)) return;

    const rect = els.heroSection.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const y = ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 100;

    wave.x = x;
    wave.y = y;
    wave.targetX = x;
    wave.targetY = y;
    wave.lastClientX = event.clientX;
    wave.lastClientY = event.clientY;
    wave.targetStrength = 1;
    wave.active = true;
  });

  els.heroSection.addEventListener('pointermove', (event) => {
    const wave = state.heroWave;
    if (!wave.enabled) return;
    if (pointerOnCompactNavTitle(event)) {
      wave.active = false;
      wave.targetStrength = 0;
      wave.targetDx = 0;
      wave.targetDy = 0;
      return;
    }

    const rect = els.heroSection.getBoundingClientRect();
    const movementX = event.clientX - wave.lastClientX;
    const movementY = event.clientY - wave.lastClientY;

    wave.targetX = clampNumber(((event.clientX - rect.left) / Math.max(rect.width, 1)) * 100, 0, 100);
    wave.targetY = clampNumber(((event.clientY - rect.top) / Math.max(rect.height, 1)) * 100, 0, 100);
    wave.targetDx = clampNumber(movementX * 0.5, -18, 18);
    wave.targetDy = clampNumber(movementY * 0.42, -14, 14);
    wave.lastClientX = event.clientX;
    wave.lastClientY = event.clientY;
    wave.targetStrength = 1;
    wave.active = true;
  });

  els.heroSection.addEventListener('pointerleave', () => {
    const wave = state.heroWave;
    wave.active = false;
    wave.targetStrength = 0;
    wave.targetDx = 0;
    wave.targetDy = 0;
  });

  const syncEnabled = () => setHeroWaveEnabled(finePointer.matches && !reduceMotion.matches);
  finePointer.addEventListener('change', syncEnabled);
  reduceMotion.addEventListener('change', syncEnabled);
  applyHeroWaveState();
  syncEnabled();
}

function updateHeroWave(delta) {
  const wave = state.heroWave;
  if (!els.heroSection) return;

  if (!wave.enabled) {
    resetHeroTitleWave();
    return;
  }

  const follow = Math.min(delta / 110, 1);
  const settle = Math.min(delta / 180, 1);

  wave.phase += delta * 0.005 + Math.hypot(wave.dx, wave.dy) * 0.002;
  wave.x += (wave.targetX - wave.x) * follow;
  wave.y += (wave.targetY - wave.y) * follow;
  wave.strength += (wave.targetStrength - wave.strength) * settle;
  wave.dx += (wave.targetDx - wave.dx) * follow;
  wave.dy += (wave.targetDy - wave.dy) * follow;

  if (wave.active) {
    wave.targetDx *= 0.88;
    wave.targetDy *= 0.88;
  }

  applyHeroWaveState();

  const heroRect = els.heroSection.getBoundingClientRect();
  const pointerX = heroRect.left + heroRect.width * (wave.x / 100);
  const pointerY = heroRect.top + heroRect.height * (wave.y / 100);

  wave.titleChars.forEach((char, index) => {
    const rect = char.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distance = Math.hypot((centerX - pointerX) * 0.72, (centerY - pointerY) * 0.92);
    const local = clampNumber(1 - distance / 760, 0, 1);
    const base = wave.active ? 0.34 : 0;
    const influence = (base + local * 0.66) * wave.strength;
    const titleWave = Math.sin(index * 0.74 + wave.phase + pointerX * 0.006);
    const secondaryWave = Math.cos(index * 0.52 + wave.phase * 0.8 + pointerY * 0.004);
    const x = wave.dx * 0.22 * influence + secondaryWave * 4.8 * influence;
    const y = wave.dy * 0.28 * influence + titleWave * 13 * influence;
    const skew = titleWave * 3.2 * influence;

    char.style.setProperty('--char-x', `${x.toFixed(2)}px`);
    char.style.setProperty('--char-y', `${y.toFixed(2)}px`);
    char.style.setProperty('--char-skew', `${skew.toFixed(2)}deg`);
  });
}

function updateParallaxMedia(scrollY) {
  document.querySelectorAll('.parallax-media').forEach((media) => {
    const rect = media.getBoundingClientRect();
    const speed = 0.08;
    const offset = (window.innerHeight * 0.5 - rect.top) * speed;
    media.style.transform = `translateY(${offset}px)`;
  });
}

function updateStory3dPreview() {
  const baselineX = Number(state.story3dBaselineX || 0);
  const { x, y, z, rotateX, rotateY } = state.story3d;

  els.storyImage.style.setProperty('--story-x', `${baselineX + x}px`);
  els.storyImage.style.setProperty('--story-y', `${y}px`);
  els.storyImage.style.setProperty('--story-z', `${z}px`);
  els.storyImage.style.setProperty('--story-rotate-x', `${rotateX}deg`);
  els.storyImage.style.setProperty('--story-rotate-y', `${-10 + rotateY}deg`);
}

function clampNumber(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getCenteredStoryOffsetX() {
  if (!els.storySection || !els.storyImage) return 0;

  const sectionRect = els.storySection.getBoundingClientRect();
  const imageRect = els.storyImage.getBoundingClientRect();
  if (sectionRect.width <= 0 || imageRect.width <= 0) return 0;

  const currentCenterX = imageRect.left + imageRect.width / 2;
  const currentX = Number(state.story3dBaselineX || 0) + Number(state.story3d?.x || 0);
  // Remove current translateX so we can recover the neutral/base image center.
  const baseCenterX = currentCenterX - currentX;
  const targetCenterX = sectionRect.left + sectionRect.width / 2;

  return Math.round(targetCenterX - baseCenterX);
}

function getStory3dDefaultState() {
  return {
    x: 0,
    y: 0,
    z: 0,
    rotateX: 0,
    rotateY: 0
  };
}

function updateStoryControlTrackProgress(control) {
  const min = Number(control.min);
  const max = Number(control.max);
  const value = Number(control.value);
  const span = max - min;
  const progressPercent = span > 0 ? clampNumber((value - min) / span, 0, 1) * 100 : 0;
  control.style.setProperty('--story-slider-progress', `${progressPercent}%`);
}

function syncStory3dControlsWithState() {
  els.storyControls.forEach((control) => {
    const axis = control.dataset.storyControl;
    if (!(axis in state.story3d)) return;

    const min = Number(control.min);
    const max = Number(control.max);
    const nextValue = clampNumber(state.story3d[axis], min, max);
    state.story3d[axis] = nextValue;
    control.value = String(nextValue);
    updateStoryControlTrackProgress(control);
  });
}

function clearStoryImageTilt() {
  els.storyImage.classList.remove('is-tilting');
  state.story3d.rotateX = 0;
  state.story3d.rotateY = 0;
  updateStory3dPreview();
}

function updateStoryImageTilt(event) {
  const rect = els.storyImage.getBoundingClientRect();
  const isInsideImage =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;

  if (!isInsideImage) {
    if (els.storyImage.classList.contains('is-tilting')) {
      clearStoryImageTilt();
    }
    return;
  }

  const xProgress = clampNumber((event.clientX - rect.left) / Math.max(rect.width, 1), 0, 1);
  const yProgress = clampNumber((event.clientY - rect.top) / Math.max(rect.height, 1), 0, 1);

  els.storyImage.classList.add('is-tilting');
  state.story3d.rotateX = (0.5 - yProgress) * 60;
  state.story3d.rotateY = (xProgress - 0.5) * 76;
  updateStory3dPreview();
}

function resetStory3dPreview() {
  state.story3dBaselineX = getCenteredStoryOffsetX();
  state.story3d = getStory3dDefaultState();
  els.storyImage.classList.remove('is-tilting');
  syncStory3dControlsWithState();

  updateStory3dPreview();
}

function setupStory3dPreview() {
  resetStory3dPreview();

  els.storyControls.forEach((control) => {
    control.addEventListener('input', () => {
      const axis = control.dataset.storyControl;
      state.story3d[axis] = Number(control.value);
      updateStoryControlTrackProgress(control);
      updateStory3dPreview();
    });
  });

  els.storyReset.addEventListener('click', resetStory3dPreview);

  els.storySection.addEventListener('pointermove', (event) => {
    if (event.target.closest('.feature-cta__controls')) {
      clearStoryImageTilt();
      return;
    }

    updateStoryImageTilt(event);
  });

  els.storySection.addEventListener('pointerleave', clearStoryImageTilt);
}

function updateTestimonialNavDisabled() {
  const n = content.testimonials.length;
  const idx = state.testimonialIndex;
  if (!els.testimonialPrev || !els.testimonialNext || n <= 0) return;
  els.testimonialPrev.disabled = idx <= 0;
  els.testimonialNext.disabled = idx >= n - 1;
}

function setTestimonial(index) {
  const images = [...document.querySelectorAll('[data-testimonial-image]')];

  state.testimonialPrevIndex = state.testimonialIndex;
  state.testimonialIndex = index;
  state.testimonialProgress = 0;

  images.forEach((image, imageIndex) => {
    image.classList.remove('is-active', 'is-prev');
    if (imageIndex === state.testimonialPrevIndex && state.testimonialPrevIndex !== index) {
      image.classList.add('is-prev');
    }
    if (imageIndex === index) {
      image.classList.add('is-active');
    }
  });

  updateTestimonialNavDisabled();
}

function advanceTestimonials(delta) {
  if (!state.testimonialsVisible) return;
  const n = content.testimonials.length;
  if (n === 0) return;
  /* 与「末张禁用下一条」一致：到最后一张后不再自动切回第一张 */
  if (state.testimonialIndex >= n - 1) return;

  const duration = 4000;
  state.testimonialProgress += delta / duration;

  if (state.testimonialProgress >= 1) {
    const nextIndex = state.testimonialIndex + 1;
    if (nextIndex < n) {
      setTestimonial(nextIndex);
    }
  }
}

function setupTestimonialsControls() {
  const n = content.testimonials.length;
  if (n > 0) {
    els.testimonialPrev.addEventListener('click', () => {
      const i = state.testimonialIndex;
      if (i <= 0) return;
      setTestimonial(i - 1);
    });
    els.testimonialNext.addEventListener('click', () => {
      const i = state.testimonialIndex;
      if (i >= n - 1) return;
      setTestimonial(i + 1);
    });
  }

  testimonialsObserver.observe(document.getElementById('testimonials'));
}

function clampDragValue(value, min, max, fallback) {
  if (min > max) return fallback;
  return Math.min(Math.max(value, min), max);
}

function setGalleryCardManualPosition(card, x, y) {
  const stageRect = els.galleryStage.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const halfWidth = cardRect.width / 2;
  const halfHeight = cardRect.height / 2;
  const clampedX = clampDragValue(x, halfWidth, stageRect.width - halfWidth, stageRect.width / 2);
  const clampedY = clampDragValue(y, halfHeight, stageRect.height - halfHeight, stageRect.height / 2);
  const left = (clampedX / stageRect.width) * 100;
  const top = (clampedY / stageRect.height) * 100;

  state.galleryDrag.positions.set(card.dataset.galleryCard, { left, top });
  card.style.left = `${left}%`;
  card.style.top = `${top}%`;
}

function setupGalleryDrag() {
  const getCard = (event) => event.target.closest('[data-gallery-card]');

  els.galleryStage.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    const card = getCard(event);
    if (!card) return;

    event.preventDefault();
    const stageRect = els.galleryStage.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const cardCenterX = cardRect.left - stageRect.left + cardRect.width / 2;
    const cardCenterY = cardRect.top - stageRect.top + cardRect.height / 2;

    state.galleryDrag.activeCard = card;
    state.galleryDrag.pointerId = event.pointerId;
    state.galleryDrag.offsetX = event.clientX - cardRect.left - cardRect.width / 2;
    state.galleryDrag.offsetY = event.clientY - cardRect.top - cardRect.height / 2;
    card.classList.add('is-dragging');
    card.style.setProperty('--gallery-z', state.galleryDrag.nextZ);
    state.galleryDrag.nextZ += 1;
    setGalleryCardManualPosition(card, cardCenterX, cardCenterY);
    card.setPointerCapture(event.pointerId);
  });

  els.galleryStage.addEventListener('pointermove', (event) => {
    const card = state.galleryDrag.activeCard;
    if (!card || event.pointerId !== state.galleryDrag.pointerId) return;

    const stageRect = els.galleryStage.getBoundingClientRect();
    setGalleryCardManualPosition(
      card,
      event.clientX - stageRect.left - state.galleryDrag.offsetX,
      event.clientY - stageRect.top - state.galleryDrag.offsetY
    );
  });

  const endDrag = (event) => {
    const card = state.galleryDrag.activeCard;
    if (!card || event.pointerId !== state.galleryDrag.pointerId) return;

    card.classList.remove('is-dragging');
    if (card.hasPointerCapture(event.pointerId)) {
      card.releasePointerCapture(event.pointerId);
    }
    state.galleryDrag.activeCard = null;
    state.galleryDrag.pointerId = null;
  };

  els.galleryStage.addEventListener('pointerup', endDrag);
  els.galleryStage.addEventListener('pointercancel', endDrag);
}

function updateGalleryParallax() {
  const section = document.getElementById('gallery');
  const cards = [...document.querySelectorAll('[data-gallery-card]')];
  const rect = section.getBoundingClientRect();
  const scrollableDistance = Math.max(rect.height - window.innerHeight, 1);
  const progress = Math.min(Math.max(-rect.top / scrollableDistance, 0), 1);
  const eased = 1 - (1 - progress) ** 3;

  cards.forEach((card) => {
    const manualPosition = state.galleryDrag.positions.get(card.dataset.galleryCard);
    if (manualPosition) {
      card.style.left = `${manualPosition.left}%`;
      card.style.top = `${manualPosition.top}%`;
      return;
    }

    const targetX = Number.parseFloat(card.dataset.targetX);
    const targetY = Number.parseFloat(card.dataset.targetY);
    const clusterX = Number.parseFloat(card.dataset.clusterX);
    const clusterY = Number.parseFloat(card.dataset.clusterY);
    const rotateFrom = Number(card.dataset.rotateFrom || '0');
    const startLeft = galleryCluster.centerX + clusterX * galleryCluster.spread;
    const startTop = galleryCluster.centerY + clusterY * galleryCluster.spread;
    const currentLeft = startLeft + (targetX - startLeft) * eased;
    const currentTop = startTop + (targetY - startTop) * eased;

    card.style.left = `${currentLeft}%`;
    card.style.top = `${currentTop}%`;
    card.style.setProperty('--gallery-rotate', `${rotateFrom * (1 - eased)}deg`);
    card.style.setProperty('--gallery-scale', `${1.2 - eased * 0.2}`);
  });
}

function setupObservers() {
  document.querySelectorAll('[data-theme]').forEach((section) => sectionObserver.observe(section));
  document.querySelectorAll('.reveal').forEach((section) => revealObserver.observe(section));
}

function onFrame(timestamp) {
  if (!state.lastTimestamp) state.lastTimestamp = timestamp;
  const delta = timestamp - state.lastTimestamp;
  state.lastTimestamp = timestamp;

  const scrollY = window.scrollY;
  updateHeroParallax(scrollY);
  updateHeroWave(delta);
  updateParallaxMedia(scrollY);
  updateShowcaseAnimation();
  updateSubscriptionAnimation();
  updateGalleryParallax();
  advanceTestimonials(delta);

  requestAnimationFrame(onFrame);
}

function bindResize() {
  window.addEventListener('resize', updateShowcaseMetrics);
  window.addEventListener('resize', updateSubscriptionMetrics);
  updateShowcaseMetrics();
  updateSubscriptionMetrics();
}

function setupHeroTitleNav() {
  if (!els.heroTitle) return;
  els.heroTitle.addEventListener('click', (event) => {
    if (!els.heroTitle.classList.contains('hero__title--nav')) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  els.heroTitle.addEventListener('keydown', (event) => {
    if (!els.heroTitle.classList.contains('hero__title--nav')) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function init() {
  renderNav();
  fillText();
  renderShowcase();
  renderWhy();
  renderStats();
  renderSubscription();
  renderTestimonials();
  renderGallery();
  setTestimonial(0);

  setupDrawer();
  setupThumbsTilt();
  setupSmoothAnchors();
  setupHeroWave();
  setupHeroTitleNav();
  setupSubscriptionScrollSnap();
  setupStory3dPreview();
  setupTestimonialsControls();
  setupGalleryDrag();
  setupObservers();
  bindResize();
  requestAnimationFrame(onFrame);
}

init();
