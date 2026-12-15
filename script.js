// ===== 프로젝트 데이터 =====
// 여기만 고치면 프로젝트 카드 내용이 바뀌어요.
const projects = [
  {
    icon: '🌐',
    title: '나의 프로필 웹사이트',
    description: '지금 보고 계신 이 사이트예요. 반응형 레이아웃과 다크모드를 직접 만들어 봤어요.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: '#home',
    theme: 'from-brand to-brand-dark',
  },
  {
    icon: '🔋',
    title: '전극 공정 데이터 대시보드',
    description: '코팅 두께와 압연 밀도 데이터를 한눈에 볼 수 있도록 정리한 페이지예요.',
    tags: ['JavaScript', '차트', '데이터'],
    link: '#',
    theme: 'from-slate-400 to-slate-700',
  },
  {
    icon: '👨‍👦',
    title: '우리 가족 추억 앨범',
    description: '아들과 함께한 소중한 순간들을 모아 둔 사진 갤러리 페이지예요.',
    tags: ['HTML', 'CSS'],
    link: '#',
    theme: 'from-accent to-brand',
  },
];

// ===== 프로젝트 카드 그리기 =====
function renderProjects() {
  const list = document.getElementById('project-list');

  list.innerHTML = projects
    .map(
      (p) => `
      <article class="project-card card reveal overflow-hidden flex flex-col">
        <div class="project-thumb relative overflow-hidden h-40 bg-gradient-to-br ${p.theme} grid place-items-center">
          <span class="project-icon text-6xl drop-shadow-lg">${p.icon}</span>
        </div>
        <div class="p-6 flex flex-col flex-1">
          <h3 class="project-title text-lg font-bold text-slate-900 dark:text-white">${p.title}</h3>
          <p class="mt-2 text-slate-600 dark:text-slate-400 flex-1">${p.description}</p>
          <div class="mt-4 flex flex-wrap gap-2">
            ${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
          </div>
          <a href="${p.link}" class="project-link mt-5 inline-flex items-center gap-1 font-bold text-brand dark:text-brand-light">
            자세히 보기 <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>`
    )
    .join('');
}

// ===== 모바일 메뉴 =====
function setupMobileMenu() {
  const button = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');

  const close = () => {
    menu.classList.add('hidden');
    button.setAttribute('aria-expanded', 'false');
  };

  button.addEventListener('click', () => {
    const isOpen = !menu.classList.toggle('hidden');
    button.setAttribute('aria-expanded', String(isOpen));
  });

  // 메뉴 항목을 누르면 닫기
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));

  // 화면이 넓어지면 닫기
  window.matchMedia('(min-width: 768px)').addEventListener('change', close);
}

// ===== 다크모드 =====
function setupThemeToggle() {
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch (e) {
      // 저장이 막혀 있어도 전환 자체는 동작해요.
    }
  });
}

// ===== 스크롤하면 헤더에 그림자 =====
function setupHeaderShadow() {
  const header = document.getElementById('header');
  const update = () => header.classList.toggle('scrolled', window.scrollY > 10);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

// ===== 스크롤 등장 효과 =====
function setupReveal() {
  const items = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((el) => observer.observe(el));
}

// ===== 현재 섹션 메뉴 강조 =====
function setupActiveNav() {
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const setActive = (id) => {
    links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    // 화면 가운데 부근에 걸친 섹션을 "현재 섹션"으로 봐요.
    { rootMargin: '-45% 0px -50% 0px' }
  );

  sections.forEach((s) => observer.observe(s));
  setActive('home');
}

// ===== 이메일 복사 =====
function setupCopyEmail() {
  const button = document.getElementById('copy-email');
  const original = button.textContent;

  button.addEventListener('click', async () => {
    const email = button.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch (e) {
      // 클립보드 API를 못 쓰는 환경(예: 파일로 열었을 때 일부 브라우저)용 예비 방법
      const input = document.createElement('textarea');
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      input.remove();
    }

    button.textContent = '복사됨! ✓';
    button.classList.add('copied');
    setTimeout(() => {
      button.textContent = original;
      button.classList.remove('copied');
    }, 2000);
  });
}

// ===== 시작 =====
renderProjects();
setupMobileMenu();
setupThemeToggle();
setupHeaderShadow();
setupReveal();
setupActiveNav();
setupCopyEmail();
