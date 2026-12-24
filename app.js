/* =====================================================
   ĐỖ PHÚ KHẢI — INTERACTIVE ANIMATION ENGINE
   ===================================================== */

(() => {
  'use strict';

  // ===== Bilingual Dictionary (VI default, EN toggle) =====
  const I18N = {
    vi: {
      nav_about: 'Giới thiệu',
      nav_skills: 'Kỹ năng',
      nav_projects: 'Dự án',
      nav_gallery: 'Thư viện',
      nav_contact: 'Liên hệ',
      hero_loc: 'Đà Nẵng · Hội An, VN',
      hero_sub: 'Nhận diện thương hiệu, bao bì sáng tạo & bố cục thị giác mang đậm cá tính — thiết kế bởi <strong>Đỗ Phú Khải</strong>.',
      hero_cta_work: '<span>Xem dự án</span><span class="btn-arrow">↓</span>',
      hero_cta_contact: '<span>Liên hệ ngay</span>',
      mascot_hint: '✦ Nhấn vào mình đi!',
      scroll_down: 'Cuộn xuống',
      bio_p1: 'Mình là <strong>Đỗ Phú Khải</strong>, một Graphic Designer đam mê tạo dựng hệ thống nhận diện thương hiệu ấn tượng và giải pháp thị giác sáng tạo. Thế mạnh của mình nằm ở <em>Branding &amp; Identity Design</em>, <em>Packaging Design</em>, <em>Graphic Layout</em> và <em>Visual Communication</em>.',
      bio_p2: 'Mình luôn khao khát khám phá ý tưởng mới, sẵn sàng hợp tác hiệu quả cùng đội ngũ, học hỏi không ngừng và trau dồi kỹ năng để mang đến những sản phẩm thiết kế chất lượng cao và giàu sức lan tỏa.',
      tl_edu: 'Học vấn',
      tl_edu_sub: 'Chuyên ngành Digital Art (Nghệ thuật số)',
      tl_exp: 'Kinh nghiệm',
      tl_exp_sub: 'Thực tập sinh Thiết kế đồ họa & Freelance Design',
      tl_ach: 'Thành tích',
      tl_ach_sub: 'Ra mắt & phân phối thành công thiết kế bao bì thương mại cho DANA ELITE',
      toc_eyebrow: 'Mục lục dự án',
      toc_lead: 'Chọn một dự án để khám phá câu chuyện thiết kế tương tác, bản phác thảo, truyện tranh mini &amp; chuyển động lớp.',
      filter_all: 'Tất cả (07)',
      p1_sub: 'Logo thương hiệu du lịch thám hiểm — explore the unknown',
      p1_desc: 'Ngôn ngữ hình học sắc nét từ các đỉnh núi trùng điệp, khéo léo tận dụng không gian âm để gợi hình chiếc lều cắm trại — đồng hành cùng những tâm hồn tự do chinh phục đỉnh cao mới.',
      p2_sub: 'Thiết kế bao bì nhang trầm thư giãn — DANA ELITE',
      p2_desc: '“Trầm hương cần thời gian để thành trầm. Chúng ta cũng cần thời gian để thành mình.” Bao bì kết hợp minh họa chú cá đáng yêu, truyện tranh mini 6 khung &amp; sản phẩm đã thương mại hóa thực tế.',
      p3_sub: 'Hệ thống nhận diện thương hiệu trekking &amp; khám phá thiên nhiên',
      p3_desc: 'Typography biểu cảm kết hợp đường viền rừng núi nhiều lớp và chữ T cách điệu biển chỉ đường màu cam — truyền tải tinh thần định hướng, bền bỉ và khám phá.',
      p4_sub: 'Hệ thống infographic triển lãm trầm hương cho gian hàng DANA ELITE',
      p4_desc: 'Bộ 6 pano song ngữ Việt – Anh kể hành trình trầm hương từ <em>Miền Đất Sinh Trầm</em>, <em>Vẻ Đẹp Thời Gian</em> đến tâm linh, y học, mỹ nghệ &amp; thưởng hương — kết hợp gương check-in tương tác giữa không gian ánh đèn ấm áp tại Bảo tàng Đà Nẵng.',
      p5_sub: 'Thiết kế &amp; dựng hình không gian bếp 3D isometric bằng Blender',
      p5_desc: 'Mô hình tiểu cảnh căn bếp ấm cúng theo góc nhìn isometric 3/4 với vật liệu gỗ óc chó, kính mờ hắt nắng chiều, thép xước và hàng chục đạo cụ nhỏ giàu sức kể chuyện — xuất bản đủ file <code>.blend</code>, <code>.fbx</code> &amp; 3 góc render 1920².',
      p6_sub: 'Hệ thống bao bì thức ăn cho mèo 3 cấp — Hạt, Pate &amp; Thùng vận chuyển',
      p6_desc: 'Thiết kế bao bì vui tươi xoay quanh 4 nhân vật mèo lấp ló theo từng vị (<em>Thịt Bò, Cá Hồi, Cá Ngừ, Thịt Gà</em>), phân biệt màu sắc rực rỡ từ lon pate 150g, hộp hạt 350g, hộp combo 4 lon đến thùng carton <em>“hi, paw pal!”</em> và bộ poster quảng bá.',
      p7_sub: 'Thiết kế lịch để bàn, lịch treo tường &amp; bộ bao lì xì Tết Bính Ngọ',
      p7_desc: '12 trang lịch minh họa 12 biểu tượng văn hóa Tết cổ truyền Việt Nam — từ <em>Múa Lân, Bính Ngọ, Bánh Chưng, Hoa Đào</em> đến <em>Rồng, Thần Tài, Ngũ Quả, Cá Chép</em> — phối nhịp xen kẽ đỏ son &amp; xanh cobalt cùng họa tiết mây cổ và bộ 6 bao lì xì đồng bộ.',
      btn_explore: 'Khám phá case study',
      btn_explore_dana: 'Xem bao bì &amp; comic động',
      btn_explore_museum: 'Tham quan triển lãm &amp; 6 pano',
      btn_explore_iso: 'Khám phá phòng bếp 3D',
      btn_explore_pawpal: 'Khám phá 4 vị &amp; bao bì 3 cấp',
      btn_explore_tet: 'Lật 12 tháng &amp; bộ Lì Xì',
      gal_eyebrow: 'Chuyển động tác phẩm',
      gal_title: 'Thư viện ảnh động',
      gal_note: 'Rê chuột để tạm dừng · Nhấn ảnh để phóng to',
      contact_sub: 'Sẵn sàng hợp tác cho dự án thương hiệu, bao bì hoặc thiết kế sáng tạo tiếp theo của bạn!',
      copy_label: 'Copy'
    },
    en: {
      nav_about: 'About',
      nav_skills: 'Skills',
      nav_projects: 'Projects',
      nav_gallery: 'Gallery',
      nav_contact: 'Contact',
      hero_loc: 'Da Nang · Hoi An, VN',
      hero_sub: 'Compelling brand identities, creative packaging &amp; visual layouts crafted with personality — by <strong>Đỗ Phú Khải</strong>.',
      hero_cta_work: '<span>Explore Work</span><span class="btn-arrow">↓</span>',
      hero_cta_contact: '<span>Get in Touch</span>',
      mascot_hint: '✦ Click me!',
      scroll_down: 'Scroll down',
      bio_p1: 'My name is <strong>Đỗ Phú Khải</strong>, a Graphic Designer passionate about creating visually compelling brand identities and creative visual solutions. My strengths lie in <em>Branding &amp; Identity Design</em>, <em>Packaging Design</em>, <em>Graphic Layout</em>, and <em>Visual Communication</em>.',
      bio_p2: 'I aspire to explore new ideas and am always ready to collaborate effectively with teams, learn continuously, and refine my skills to deliver high-quality, impactful design solutions.',
      tl_edu: 'Education',
      tl_edu_sub: 'Major in Digital Art',
      tl_exp: 'Experience',
      tl_exp_sub: 'Graphics Design Intern & Freelance Design',
      tl_ach: 'Achievement',
      tl_ach_sub: 'Successfully Launched & Distributed Commercial Packaging Design for DANA ELITE',
      toc_eyebrow: 'Table of Contents',
      toc_lead: 'Open any project to explore interactive design stories, sketch-to-grid morphing, animated mini comics &amp; layered parallax.',
      filter_all: 'All (07)',
      p1_sub: 'Adventure brand logo — explore the unknown',
      p1_desc: 'Sharp geometric language evoking cascading mountain peaks while using negative space to reveal a camping tent — inspiring free souls to conquer new heights.',
      p2_sub: 'Agarwood incense packaging design — DANA ELITE',
      p2_desc: '“Agarwood takes time to form. We also need time to become ourselves.” Packaging featuring a charming fish mascot, a 6-panel mini comic &amp; real commercial production.',
      p3_sub: 'Mountain & forest trekking brand identity system',
      p3_desc: 'Expressive display typography and layered forest-ridge silhouettes paired with an orange trail-sign T conveying direction, stamina, and discovery.',
      p4_sub: 'Exhibition infographic series for the DANA ELITE booth at Da Nang Museum',
      p4_desc: 'Six bilingual (VI/EN) vertical panels charting Vietnamese agarwood from <em>Land of Agarwood</em> and <em>Beauty of Time</em> to spirituality, medicine, craft &amp; incense culture — paired with an interactive check-in mirror at Da Nang Museum.',
      p5_sub: '3D isometric kitchen diorama modeled &amp; rendered in Blender',
      p5_desc: 'A cozy miniature kitchen framed in 3/4 isometric view with warm walnut grain, sunlit frosted glass, brushed steel, and rich micro-props — packaged with <code>.blend</code>, <code>.fbx</code> source files &amp; three 1920² renders.',
      p6_sub: '3-tier cat food packaging system — Kibble, Pate &amp; Shipping Carton',
      p6_desc: 'Playful color-coded packaging featuring 4 peeking cat mascots (<em>Beef, Salmon, Tuna, Chicken</em>) across 150g pate cans, 350g kibble boxes, 4-can gift packs, kraft shipping cartons &amp; promo posters.',
      p7_sub: 'Desk calendar, wall calendar &amp; lucky envelope set for Tết Bính Ngọ 2026',
      p7_desc: 'Twelve illustrated sheets celebrating Vietnam’s Lunar New Year icons — from <em>Lion Dance, Horse 2026, Bánh Chưng</em> to <em>Dragon, God of Wealth, Five-Fruit Tray &amp; Carp</em> — alternating crimson and cobalt with a matching 6-envelope Lì Xì set.',
      btn_explore: 'Explore case study',
      btn_explore_dana: 'Packaging &amp; animated comic',
      btn_explore_museum: 'Tour exhibition &amp; 6 panels',
      btn_explore_iso: 'Explore 3D kitchen scene',
      btn_explore_pawpal: '4 flavors &amp; 3-tier packaging',
      btn_explore_tet: 'Flip 12 months &amp; Lì Xì set',
      gal_eyebrow: 'Motion Archive',
      gal_title: 'Animated Gallery',
      gal_note: 'Hover to pause · Click any artwork to zoom',
      contact_sub: 'Open for brand identity, packaging design, and creative collaborations!',
      copy_label: 'Copy'
    }
  };

  let currentLang = 'vi';
  let motionPaused = false;
  let comicTimer = null;
  let smokeRaf = null;
  let agarTimer = null;
  let agarRaf = null;
  let isoRaf = null;
  let pawTimer = null;
  let pawRaf = null;
  let tetTimer = null;
  let tetRaf = null;

  // ===== Toast helper =====
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  // ===== Sparkle Burst FX =====
  const sparkleLayer = document.getElementById('sparkleLayer');
  const sparkColors = ['#C86446', '#E09145', '#3C508B', '#185aa6', '#367f6e', '#E88130'];
  function spawnSparkles(x, y, count = 10) {
    if (motionPaused) return;
    const symbols = ['✦', '★', '●', '✧'];
    for (let i = 0; i < count; i++) {
      const sp = document.createElement('span');
      sp.className = 'burst-spark';
      sp.textContent = symbols[i % symbols.length];
      sp.style.left = x + 'px';
      sp.style.top = y + 'px';
      sp.style.color = sparkColors[i % sparkColors.length];
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 42 + Math.random() * 68;
      sp.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      sp.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
      sp.style.setProperty('--rot', `${(Math.random() - 0.5) * 180}deg`);
      sparkleLayer.appendChild(sp);
      setTimeout(() => sp.remove(), 820);
    }
  }

  // ===== Hero Floating Canvas Particles =====
  const heroCanvas = document.getElementById('heroCanvas');
  if (heroCanvas) {
    const ctx = heroCanvas.getContext('2d');
    let particles = [];
    const resize = () => {
      heroCanvas.width = heroCanvas.offsetWidth;
      heroCanvas.height = heroCanvas.offsetHeight;
    };
    const initParticles = () => {
      resize();
      particles = Array.from({ length: 24 }, () => ({
        x: Math.random() * heroCanvas.width,
        y: Math.random() * heroCanvas.height,
        size: 3 + Math.random() * 6,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.25 - Math.random() * 0.35,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.02,
        color: ['#C86446', '#E09145', '#3C508B'][Math.floor(Math.random() * 3)],
        alpha: 0.2 + Math.random() * 0.35
      }));
    };
    const drawStar = (cx, cy, r, rot, color, alpha) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * r * 0.35, Math.sin(a + Math.PI / 4) * r * 0.35);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };
    const tick = () => {
      ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
      if (!motionPaused) {
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vr;
          if (p.y < -20) {
            p.y = heroCanvas.height + 20;
            p.x = Math.random() * heroCanvas.width;
          }
          drawStar(p.x, p.y, p.size, p.rot, p.color, p.alpha);
        }
      }
      requestAnimationFrame(tick);
    };
    initParticles();
    window.addEventListener('resize', resize);
    tick();
  }

  // ===== Scroll Progress, Nav & Back-to-Top =====
  const scrollProgress = document.getElementById('scrollProgress');
  const siteNav = document.getElementById('siteNav');
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const scrolled = doc.scrollTop;
    const max = doc.scrollHeight - doc.clientHeight;
    scrollProgress.style.width = max > 0 ? `${(scrolled / max) * 100}%` : '0%';
    siteNav.classList.toggle('scrolled', scrolled > 40);
    backToTop.classList.toggle('visible', scrolled > 520);
  }, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ===== Hero Cursor Parallax =====
  const parallaxItems = document.querySelectorAll('.parallax-item');
  const heroSection = document.getElementById('hero');
  heroSection.addEventListener('mousemove', (e) => {
    if (motionPaused) return;
    const rect = heroSection.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    parallaxItems.forEach((el) => {
      const depth = parseFloat(el.dataset.depth || '0.03');
      el.style.transform = `translate3d(${nx * depth * 420}px, ${ny * depth * 360}px, 0)`;
    });
  });

  // ===== Interactive Chibi Mascot Quips =====
  const heroMascot = document.getElementById('heroMascot');
  const contactMascot = document.getElementById('contactMascot');
  const mascotBubble = document.getElementById('mascotBubble');
  const quips = {
    vi: ['Hi!! 👋', 'Chào từ Đà Nẵng!', 'Designer mê cà phê ☕', 'Chillstyle thôi ✨', 'Xem 7 dự án nhé!', 'Từ Từ Tiến nha 🐟', 'Ghé Bảo tàng Đà Nẵng nha!', 'Mới có phòng bếp 3D nè 🍳', 'Meow! Xem PAWPAL đi 🐾', 'Chúc mừng Bính Ngọ 2026 🧧'],
    en: ['Hi!! 👋', 'Greetings from Da Nang!', 'Coffee-powered designer ☕', 'Keep it chill ✨', 'Check out my 7 projects!', 'Steady forward! 🐟', 'Visit Da Nang Museum!', 'New 3D kitchen scene! 🍳', 'Meow! Try PAWPAL 🐾', 'Happy Tết 2026! 🧧']
  };
  let quipIdx = 0;
  function bounceMascot(btn, updateBubble = false) {
    btn.classList.remove('boing');
    void btn.offsetWidth;
    btn.classList.add('boing');
    const r = btn.getBoundingClientRect();
    spawnSparkles(r.left + r.width / 2, r.top + r.height / 2, 12);
    if (updateBubble && mascotBubble) {
      quipIdx = (quipIdx + 1) % quips[currentLang].length;
      mascotBubble.textContent = quips[currentLang][quipIdx];
    }
  }
  heroMascot?.addEventListener('click', () => bounceMascot(heroMascot, true));
  contactMascot?.addEventListener('click', () => {
    bounceMascot(contactMascot, false);
    showToast(currentLang === 'vi' ? 'Cảm ơn bạn đã ghé xem portfolio! ✨' : 'Much thanks for visiting! ✨');
  });

  // ===== Personality Stickers Click FX =====
  document.querySelectorAll('.trait-sticker').forEach((st) => {
    st.addEventListener('click', (e) => {
      const r = st.getBoundingClientRect();
      spawnSparkles(r.left + r.width / 2, r.top + r.height / 2, 8);
      showToast(st.dataset.note);
    });
  });

  // ===== Heritage Badges click =====
  document.querySelectorAll('.hero-badge').forEach((b) => {
    b.addEventListener('click', () => {
      const r = b.getBoundingClientRect();
      spawnSparkles(r.left + r.width / 2, r.top + r.height / 2, 10);
      showToast(b.title + ' — Home of ĐP. Khải ✨');
    });
  });

  // ===== Scroll Reveal + Animated Skill Counters =====
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach((el) => revealObs.observe(el));

  const skillsPanel = document.getElementById('skills');
  const skillObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !skillsPanel.classList.contains('animated')) {
        skillsPanel.classList.add('animated');
        skillsPanel.querySelectorAll('.skill-pct').forEach((el) => {
          const target = parseInt(el.dataset.target, 10);
          let cur = 0;
          const step = Math.max(1, Math.round(target / 34));
          const timer = setInterval(() => {
            cur += step;
            if (cur >= target) {
              cur = target;
              clearInterval(timer);
            }
            el.textContent = cur + '%';
          }, 28);
        });
      }
    });
  }, { threshold: 0.25 });
  if (skillsPanel) skillObs.observe(skillsPanel);

  // ===== 3D Perspective Tilt on Project Cards =====
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      if (motionPaused || window.innerWidth < 960) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(1200px) rotateY(${x * 5}deg) rotateX(${-y * 4}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ===== TOC Filter Pills =====
  const filterBtns = document.querySelectorAll('.toc-pill');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      projectCards.forEach((card) => {
        const match = f === 'all' || card.dataset.category === f;
        card.classList.toggle('hidden-card', !match);
      });
    });
  });

  // ===== Language Switcher =====
  const langToggle = document.getElementById('langToggle');
  function applyLang(lang) {
    currentLang = lang;
    langToggle.querySelectorAll('.lang-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.lang === lang);
    });
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (I18N[lang][key] !== undefined) {
        el.innerHTML = I18N[lang][key];
      }
    });
    if (mascotBubble) mascotBubble.textContent = quips[lang][0];
    document.documentElement.lang = lang;
  }
  langToggle.addEventListener('click', () => {
    applyLang(currentLang === 'vi' ? 'en' : 'vi');
    showToast(currentLang === 'vi' ? 'Đã chuyển sang Tiếng Việt 🇻🇳' : 'Switched to English 🇬🇧');
  });

  // ===== Motion Toggle =====
  const motionToggle = document.getElementById('motionToggle');
  motionToggle.addEventListener('click', () => {
    motionPaused = !motionPaused;
    document.body.classList.toggle('reduce-motion', motionPaused);
    motionToggle.classList.toggle('paused', motionPaused);
    showToast(motionPaused ? 'Đã tạm dừng chuyển động' : 'Đã bật hiệu ứng động ✦');
  });

  // ===== Mobile Menu =====
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  menuToggle.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    mobileMenu.setAttribute('aria-hidden', !open);
  });
  mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }));

  // ===== Copy Contact Info =====
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.copy;
      navigator.clipboard?.writeText(val).catch(() => {});
      const r = btn.getBoundingClientRect();
      spawnSparkles(r.left + r.width / 2, r.top + r.height / 2, 10);
      showToast((currentLang === 'vi' ? 'Đã sao chép: ' : 'Copied: ') + val);
    });
  });

  // ===== CASE STUDY DATA & MODAL =====
  const modal = document.getElementById('caseModal');
  const modalContent = document.getElementById('modalContent');
  const modalClose = document.getElementById('modalClose');

  const COMIC_PANELS = [
    { img: 'assets/comic-1.jpg', num: '01 / 06', captionVi: '“Hic, nghĩ mãi không ra cách, áp lực quá…” — Chú cá văn phòng rối bời vì deadline!', captionEn: '“Sigh, I can’t figure it out, so stressed…” — Overwhelmed office fish under deadline pressure!' },
    { img: 'assets/comic-2.jpg', num: '02 / 06', captionVi: '“Ây, từ từ!” — Khoảnh khắc dừng lại để hít thở thật sâu.', captionEn: '“Hey, take it slow!” — A pause to breathe deeply.' },
    { img: 'assets/comic-3.jpg', num: '03 / 06', captionVi: '“Mình có bảo bối mà!” — Rút hộp nhang trầm Từ Từ Tiến.', captionEn: '“I have a secret weapon!” — Pulling out the Steady Forward incense box.' },
    { img: 'assets/comic-4.jpg', num: '04 / 06', captionVi: 'Mở hộp… kéo ống trầm nhẹ nhàng và tinh tế.', captionEn: 'Slide open the box… pull out the tube effortlessly.' },
    { img: 'assets/comic-5.jpg', num: '05 / 06', captionVi: 'Rút một que trầm… “Thắp lên nào!”', captionEn: 'Take one incense stick… “Let’s light it up!”' },
    { img: 'assets/comic-6.jpg', num: '06 / 06', captionVi: 'Tạm nghỉ 15 phút… “Dễ chịu quá!” → “Yass! Nghĩ ra cách rồi!!”', captionEn: 'Take a 15-minute break… “So soothing!” → “Yass! I got the idea!!”' }
  ];

  const MUSEUM_PANELS = [
    {
      img: 'assets/museum-panel-land.jpg',
      num: '01 / 06',
      short: 'Miền Đất',
      toneVi: 'Tông kem · Parchment',
      toneEn: 'Parchment Cream',
      titleVi: 'Miền Đất Sinh Trầm',
      subEn: 'LAND OF AGARWOOD',
      descVi: 'Bản đồ Việt Nam minh họa dọc dãy Trường Sơn, làm nổi bật 3 vùng trầm danh tiếng Hà Tĩnh, Quảng Nam và Khánh Hòa cùng điều kiện thổ nhưỡng tạo nên trầm hương &amp; kỳ nam quý hiếm.',
      descEn: 'Illustrated map of Vietnam along the Trường Sơn Range spotlighting Hà Tĩnh, Quảng Nam, and Khánh Hòa — regions celebrated for producing world-class agarwood and Kyara.',
      tags: ['Hà Tĩnh', 'Quảng Nam', 'Khánh Hòa', 'Bản đồ minh họa']
    },
    {
      img: 'assets/museum-panel-time.jpg',
      num: '02 / 06',
      short: 'Thời Gian',
      toneVi: 'Tông kem · Parchment',
      toneEn: 'Parchment Cream',
      titleVi: 'Vẻ Đẹp Thời Gian',
      subEn: 'THE BEAUTY OF TIME',
      descVi: 'Lý giải cơ chế tự vệ kỳ diệu của cây Dó Bầu (Aquilaria crassna) qua ba giai đoạn Giác Trầm → Trầm Tốc → Trầm Hương, kết hợp trưng bày mẫu gỗ thật ngay trên kệ khung gỗ của pano.',
      descEn: 'Explains how Aquilaria crassna forms resin in response to injury across three stages — Giác Trầm, Trầm Tốc, and Trầm Hương — paired with real wood specimens mounted on the wooden stand.',
      tags: ['Dó Bầu', 'Giác → Tốc → Trầm', 'Mẫu vật thật']
    },
    {
      img: 'assets/museum-panel-spiritual.jpg',
      num: '03 / 06',
      short: 'Tâm Linh',
      toneVi: 'Tông nâu đồng · Oud Bronze',
      toneEn: 'Oud Bronze',
      titleVi: 'Đời Sống Tâm Linh',
      subEn: 'SPIRITUAL LIFE',
      descVi: 'Tái hiện nét đẹp tín ngưỡng và nghi lễ Việt qua minh họa nét vẽ tay lư hương cổ, ảnh tư liệu đen trắng và lớp nền trầm hương hòa quyện trang nghiêm.',
      descEn: 'Honors Vietnamese worship traditions and rituals through delicate hand-drawn censer line art, archival monochrome imagery, and warm layered oud tones.',
      tags: ['Lư hương line-art', 'Nghi lễ Việt', 'Bột bời lời']
    },
    {
      img: 'assets/museum-panel-medicine.jpg',
      num: '04 / 06',
      short: 'Y Học',
      toneVi: 'Tông nâu đồng · Oud Bronze',
      toneEn: 'Oud Bronze',
      titleVi: 'Y Học Trị Liệu',
      subEn: 'TRADITIONAL MEDICINE & WELL-BEING',
      descVi: 'Ghi chép giá trị dược liệu của trầm hương trong Nam dược thần hiệu &amp; Hải Thượng y tông tâm lĩnh, cùng tác dụng thư giãn thần kinh và cải thiện giấc ngủ.',
      descEn: 'Documents agarwood’s heritage in classical texts (Nam dược thần hiệu &amp; Hải Thượng y tông tâm lĩnh) alongside its soothing benefits for sleep and focus.',
      tags: ['Đông y Việt', 'Cối giã minh họa', 'Trị liệu hương']
    },
    {
      img: 'assets/museum-panel-craft.jpg',
      num: '05 / 06',
      short: 'Mỹ Nghệ',
      toneVi: 'Tông nâu đồng · Oud Bronze',
      toneEn: 'Oud Bronze',
      titleVi: 'Thủ Công Mỹ Nghệ',
      subEn: 'AGARWOOD CRAFTSMANSHIP',
      descVi: 'Tôn vinh bàn tay nghệ nhân Việt chế tác chuỗi hạt, vòng tay, mặt dây và tượng trầm — từng là lễ phẩm, cống phẩm ngoại giao kết tinh thiên nhiên và mỹ thuật.',
      descEn: 'Celebrates Vietnamese artisans carving prayer beads, bracelets, pendants, and sculptures — historically prized as diplomatic tributes and meaningful gifts.',
      tags: ['Chế tác thủ công', 'Chuỗi hạt', 'Quà tặng ngoại giao']
    },
    {
      img: 'assets/museum-panel-art.jpg',
      num: '06 / 06',
      short: 'Thưởng Hương',
      toneVi: 'Tông nâu đồng · Oud Bronze',
      toneEn: 'Oud Bronze',
      titleVi: 'Nghệ Thuật Thưởng Hương',
      subEn: 'THE ART OF ENJOYING AGARWOOD',
      descVi: 'Khép lại hành trình từ đời sống cung đình xưa đến nụ trầm và nhang không tăm hiện đại, nổi bật với minh họa đỉnh trầm tỏa khói mảnh tinh tế.',
      descEn: 'Bridges royal-court fragrance traditions with contemporary incense cones and coreless sticks, accented by an ornate hand-drawn brass censer illustration.',
      tags: ['Cung đình xưa', 'Đỉnh trầm khói', 'Đời sống hiện đại']
    }
  ];

  const AGAR_STAGES = [
    {
      badgeVi: 'Giai đoạn 01',
      badgeEn: 'Stage 01',
      name: 'GIÁC TRẦM',
      en: 'Outer Transformation',
      descVi: 'Vùng gỗ bao quanh vết thương trên thân cây Dó Bầu bắt đầu chuyển hóa, tích tụ những vệt nhựa đầu tiên và ngả màu nhẹ — tượng trưng cho khởi đầu của sự tích lũy.',
      descEn: 'The outer wood layer surrounding an injury begins transforming and shifting tone — symbolizing the stage of growth, learning, and accumulation.',
      noteVi: 'Tương ứng góc gương: “Khởi đầu của sự tích lũy”',
      noteEn: 'Mirror quote: “The stage of growth, learning, and accumulation”'
    },
    {
      badgeVi: 'Giai đoạn 02',
      badgeEn: 'Stage 02',
      name: 'TRẦM TỐC',
      en: 'Resin Veins Forming',
      descVi: 'Dầu trầm tiếp tục tích tụ và lan tỏa thành các đường vân sẫm dọc theo thớ gỗ — hình ảnh ẩn dụ cho việc vượt qua thử thách để trở nên vững vàng.',
      descEn: 'Resin accumulates and weaves distinct vein patterns along the grain — reflecting how challenges are gradually transformed into resilience.',
      noteVi: 'Tương ứng góc gương: “Vượt thử thách để vững vàng”',
      noteEn: 'Mirror quote: “When challenges transform into resilience”'
    },
    {
      badgeVi: 'Giai đoạn 03',
      badgeEn: 'Stage 03',
      name: 'TRẦM HƯƠNG',
      en: 'Deep Mature Core',
      descVi: 'Phần lõi tích tụ tinh dầu đậm đặc qua hàng chục đến hàng trăm năm, tỏa hương sâu lắng bền bỉ — khi nội lực đủ sâu để tạo giá trị lan tỏa.',
      descEn: 'The ultimate core enriched with concentrated resin over decades or centuries, emitting a deep lasting scent — inner strength matured into lasting value.',
      noteVi: 'Tương ứng góc gương: “Nội lực tạo giá trị bền vững”',
      noteEn: 'Mirror quote: “Inner strength matured into lasting value”'
    }
  ];

  const ISO_VIEWS = [
    {
      img: 'assets/iso-kitchen-iso.jpg',
      tabVi: '01 · Isometric 3/4',
      tabEn: '01 · Isometric 3/4',
      hud: 'ORTHO · 3/4 ISOMETRIC',
      titleVi: 'Góc nhìn Isometric tổng thể',
      titleEn: 'Full 3/4 Isometric Diorama',
      descVi: 'Toàn cảnh căn bếp chữ L đặt trên nền đen studio để làm nổi bật khối kiến trúc, chất liệu gỗ óc chó ấm áp và vệt nắng chiều xiên qua cửa sổ in bóng lên sàn gạch và ghế đẩu.',
      descEn: 'Complete L-shaped kitchen framed on a dark studio void so walnut grain, warm geometry, and diagonal afternoon window shadows take center stage.'
    },
    {
      img: 'assets/iso-kitchen-front.jpg',
      tabVi: '02 · Chính diện',
      tabEn: '02 · Front Cutaway',
      hud: 'ORTHO · FRONT ELEVATION',
      titleVi: 'Góc cắt trực diện',
      titleEn: 'Front Orthographic Cutaway',
      descVi: 'Khung hình trực diện cân đối giúp kiểm tra tỷ lệ hệ tủ treo, giá mở ly tách, bố trí bồn rửa – máy rửa chén và sự gọn gàng của từng khối đạo cụ bên hông bếp.',
      descEn: 'Balanced orthographic cutaway revealing upper cabinet proportions, open shelf rhythm, sink-to-dishwasher alignment, and compact stove-side storage.'
    },
    {
      img: 'assets/iso-kitchen-closeup.jpg',
      tabVi: '03 · Cận cảnh',
      tabEn: '03 · Interior Close-up',
      hud: 'PERSP · MATERIAL DETAIL',
      titleVi: 'Cận cảnh ánh sáng & vật liệu',
      titleEn: 'Lighting & Shader Close-up',
      descVi: 'Góc máy ngang tầm mắt khoe rõ kết cấu vân gỗ, mặt kính mờ hắt ánh sáng ấm, độ phản chiếu thép xước trên vòi nước – máy rửa chén cùng bề mặt tường sần tự nhiên.',
      descEn: 'Eye-level shot highlighting walnut texture, sunlit frosted glass glow, brushed stainless reflections on faucet and dishwasher, and subtle plaster wall bump.'
    }
  ];

  const ISO_HOTSPOTS = [
    {
      num: '1', x: '70%', y: '37%',
      shortVi: 'Ánh nắng & Kính mờ',
      shortEn: 'Sunbeam & Glass',
      titleVi: 'Cửa sổ kính mờ & Nắng chiều',
      titleEn: 'Frosted Window & Sunlight',
      descVi: 'Nguồn sáng chính xiên góc tạo mảng sáng – tối tương phản giàu chiều sâu, đổ bóng song cửa sổ rõ nét qua mặt bàn bếp, ghế đẩu gỗ và nền gạch nung.',
      descEn: 'Directional afternoon sun casts crisp mullion shadows diagonally across the countertop, wooden stool, and textured floor tiles.'
    },
    {
      num: '2', x: '42%', y: '23%',
      shortVi: 'Tủ gỗ óc chó',
      shortEn: 'Walnut Cabinetry',
      titleVi: 'Hệ tủ bếp & Vân gỗ PBR',
      titleEn: 'Walnut Cabinets & PBR Grain',
      descVi: 'Thiết kế hệ tủ chữ L liền mạch với các hộc mở, cánh soi chỉ và kệ treo. Vật liệu gỗ được điều hướng vân theo từng mặt cánh để tạo cảm giác thủ công chân thật.',
      descEn: 'L-shaped cabinetry with recessed panels, open shelving, and directionally mapped walnut wood grain for authentic handcrafted warmth.'
    },
    {
      num: '3', x: '35%', y: '52%',
      shortVi: 'Thép xước & Bếp',
      shortEn: 'Steel & Appliances',
      titleVi: 'Bồn rửa, Máy rửa chén & Hút mùi',
      titleEn: 'Sink, Dishwasher & Hood',
      descVi: 'Cân bằng độ nhám (Roughness/Metallic) giữa máy rửa chén, chậu rửa inox, bếp lò và chụp hút mùi đen nhám giúp không gian mang nét hiện đại xen lẫn cổ điển.',
      descEn: 'Balanced roughness and metallic contrast across brushed steel dishwasher, sink, stove, and matte-black range hood grounds the cozy wood tones.'
    },
    {
      num: '4', x: '56%', y: '43%',
      shortVi: 'Đạo cụ kể chuyện',
      shortEn: 'Storytelling Props',
      titleVi: 'Hệ đạo cụ mini chi tiết',
      titleEn: 'Micro-Storytelling Props',
      descVi: 'Bát cà chua đỏ tạo điểm nhấn màu ấm, cùng ly thủy tinh, đĩa chồng, thớt dao, khăn xanh, chậu cây nhỏ, chai gia vị và đồng hồ bát giác giúp căn bếp sống động như có người ở.',
      descEn: 'A vibrant red bowl, glassware, stacked plates, cutting board, blue dishcloth, potted plants, spice bottles, and octagonal clock give the scene lived-in charm.'
    }
  ];

  const PAWPAL_FLAVORS = [
    {
      img: 'assets/pawpal-can-beef.png',
      nameVi: 'Thịt Bò',
      nameEn: 'Beef Flavor',
      catVi: 'Mèo Trắng lấp ló · Berry Pink',
      catEn: 'Peeking White Cat · Berry Pink',
      accent: '#EF4C79',
      bg: 'linear-gradient(135deg, #fff0f5, #ffdbe7)',
      descVi: 'Phối sắc hồng dâu rực rỡ đi cùng chú mèo trắng mắt tròn nổi bật trên kệ hàng, nhấn mạnh dòng thịt bò giàu dinh dưỡng cho mèo trưởng thành (Adult 1+).',
      descEn: 'Vibrant berry pink paired with an adorable white peeking cat for instant shelf pop, highlighting hearty beef nutrition for Adult 1+ cats.',
      specs: ['150g / lon', 'Adult 1+', 'Nắp dấu chân hồng', 'Không chất bảo quản']
    },
    {
      img: 'assets/pawpal-can-salmon.png',
      nameVi: 'Cá Hồi',
      nameEn: 'Salmon Flavor',
      catVi: 'Mèo Cam lấp ló · Mint Teal',
      catEn: 'Peeking Ginger Cat · Mint Teal',
      accent: '#2BB3A3',
      bg: 'linear-gradient(135deg, #ebfbf8, #ccf4ec)',
      descVi: 'Sắc xanh bạc hà tươi mát kết hợp chú mèo cam đáng yêu và lát cá hồi minh họa sắc nét, mang cảm giác hải sản sạch giàu Omega-3.',
      descEn: 'Fresh mint teal teamed with a cheerful ginger cat and clean salmon illustration, signaling fresh Omega-3 rich nutrition.',
      specs: ['150g / lon', 'Adult 1+', '13% Đạm · 6% Béo', 'Không phụ gia hóa học']
    },
    {
      img: 'assets/pawpal-can-tuna.png',
      nameVi: 'Cá Ngừ',
      nameEn: 'Tuna Flavor',
      catVi: 'Mèo Đen lấp ló · Tuna Blue',
      catEn: 'Peeking Black Cat · Tuna Blue',
      accent: '#1489F2',
      bg: 'linear-gradient(135deg, #ebf5ff, #cce5ff)',
      descVi: 'Gam xanh dương đại dương sâu lắng giúp chú mèo đen mắt vàng tỏa sáng cực kỳ bắt mắt — đồng bộ với dải poster chính “Mỗi lon Pate một niềm vui”.',
      descEn: 'Ocean tuna blue lets the golden-eyed black cat shine unmistakably, matching the hero campaign poster “Every can of pate brings joy.”',
      specs: ['150g / lon', 'Adult 1+', '85% Độ ẩm', 'Hỗ trợ đường ruột']
    },
    {
      img: 'assets/pawpal-can-chicken.png',
      nameVi: 'Thịt Gà',
      nameEn: 'Chicken Flavor',
      catVi: 'Mèo Xám nâu lấp ló · Sunny Yellow',
      catEn: 'Peeking Brown Cat · Sunny Yellow',
      accent: '#FFDA3E',
      bg: 'linear-gradient(135deg, #fffbe6, #fff0b3)',
      descVi: 'Tông vàng nắng ấm áp tạo năng lượng vui vẻ, tương phản mềm với sắc nâu sẫm phần đáy và chú mèo xám nâu tinh nghịch.',
      descEn: 'Sunny yellow radiates playful energy, balanced against warm roasted-brown wave accents and a curious brown tabby.',
      specs: ['150g / lon', 'Adult 1+', '1% Chất xơ', 'Dễ tiêu hóa']
    }
  ];

  const TET_MONTHS = [
    { m: '01', img: 'assets/tet-m01.jpg', theme: 'cobalt', nameVi: 'Múa Lân', short: 'Lân', en: 'LION DANCE', descVi: 'Mở màn năm mới rộn rã với tiếng trống múa lân xua tan điều cũ, mang lại may mắn và khí thế hân hoan trên nền xanh cobalt &amp; mây cổ.', descEn: 'Kicks off the year with lively lion dance drums warding off bad luck and ushering in fortune against deep cobalt clouds.' },
    { m: '02', img: 'assets/tet-m02.jpg', theme: 'crimson', nameVi: 'Bính Ngọ', short: 'Bính Ngọ', en: 'YEAR OF THE HORSE 2026', descVi: 'Linh vật ngựa vàng Bính Ngọ 2026 tung vó giữa tiền xu và thỏi vàng trên sắc đỏ son — biểu trưng cho bứt phá, thịnh vượng và khởi hành thuận lợi.', descEn: 'The golden horse of 2026 gallops amid coins and ingots on festive crimson, symbolizing momentum, strength, and prosperity.' },
    { m: '03', img: 'assets/tet-m03.jpg', theme: 'cobalt', nameVi: 'Bánh Chưng', short: 'Bánh Chưng', en: 'SQUARE RICE CAKE', descVi: 'Lá dong xanh buộc lạt hồng xếp trên mâm Tết gợi nhớ sự tích Lang Liêu, lòng biết ơn tổ tiên và hương vị sum vầy.', descEn: 'Layered green bánh chưng tied in pink ribbon celebrates ancestral gratitude, harvest abundance, and family reunion.' },
    { m: '04', img: 'assets/tet-m04.jpg', theme: 'crimson', nameVi: 'Hoa Đào', short: 'Hoa Đào', en: 'PEACH BLOSSOM', descVi: 'Cánh đào phai điểm tròn trên nền xanh trời tạo tương phản dịu mắt với đỏ son, báo hiệu sắc xuân miền Bắc ấm áp và sinh sôi.', descEn: 'Delicate pink peach blossoms framed by a bright sky circle herald northern Vietnam’s gentle spring renewal.' },
    { m: '05', img: 'assets/tet-m05.jpg', theme: 'cobalt', nameVi: 'Lì Xì', short: 'Lì Xì', en: 'LUCKY MONEY ENVELOPES', descVi: 'Phong bao đỏ họa tiết sóng nước kèm đồng tiền vàng óng tượng trưng cho lời chúc bình an, tài lộc đầu xuân trao nhau.', descEn: 'Wave-patterned red envelopes spilling golden coins embody New Year blessings exchanged between loved ones.' },
    { m: '06', img: 'assets/tet-m06.jpg', theme: 'crimson', nameVi: 'Rồng', short: 'Rồng', en: 'ROYAL DRAGON', descVi: 'Hình tượng rồng uốn lượn trên mây xanh thể hiện uy nghi phương Đông, tinh thần con Rồng cháu Tiên và khát vọng vươn cao.', descEn: 'A stylized dragon weaving through cyan clouds evokes eastern nobility, Vietnamese heritage, and bold aspiration.' },
    { m: '07', img: 'assets/tet-m07.jpg', theme: 'cobalt', nameVi: 'Thần Tài', short: 'Thần Tài', en: 'GOD OF WEALTH', descVi: 'Nét vẽ hóm hỉnh chú Thần Tài nâng thỏi vàng lớn, mang năng lượng tích cực cầu mong sung túc và công việc hanh thông.', descEn: 'A cheerful chibi God of Wealth hoisting a giant gold ingot brings lighthearted wishes for abundance and success.' },
    { m: '08', img: 'assets/tet-m08.jpg', theme: 'crimson', nameVi: 'Ngũ Quả', short: 'Ngũ Quả', en: 'FIVE-FRUIT TRAY', descVi: 'Mâm ngũ quả miền Nam đầy màu sắc (mãng cầu, dừa, đu đủ, xoài, sung) gửi gắm lời chúc “Cầu vừa đủ xài” thật trọn vẹn.', descEn: 'The colorful southern five-fruit tray expresses Vietnam’s beloved phonetic wish for a full and comfortable year.' },
    { m: '09', img: 'assets/tet-m09.jpg', theme: 'cobalt', nameVi: 'Pháo Tết', short: 'Pháo Tết', en: 'TET FIRECRACKERS', descVi: 'Chùm pháo đỏ bung nở tia hoa lửa rực rỡ trên nền xanh cobalt tái hiện âm thanh náo nức đêm giao thừa xưa.', descEn: 'Festive firecracker strings bursting into sparkling blossoms recall the joyful crackle of Lunar New Year’s Eve.' },
    { m: '10', img: 'assets/tet-m10.jpg', theme: 'crimson', nameVi: 'Đèn Lồng', short: 'Đèn Lồng', en: 'FESTIVE LANTERNS', descVi: 'Những chiếc đèn lồng ngũ sắc treo lung linh lấy cảm hứng từ phố cổ, thắp sáng không gian ấm cúng những ngày đầu năm.', descEn: 'Glowing multi-shape lanterns inspired by historic streets illuminate cozy winter-spring evenings with warm nostalgia.' },
    { m: '11', img: 'assets/tet-m11.jpg', theme: 'cobalt', nameVi: 'Cành Mai', short: 'Cành Mai', en: 'APRICOT BLOSSOM', descVi: 'Sắc vàng rực của cành mai bung nở trên nền xanh sâu làm bừng sáng tinh thần Tết phương Nam giàu phúc lộc và tươi vui.', descEn: 'Vibrant yellow apricot blossoms gleam boldly against royal cobalt, capturing southern Vietnam’s bright spring spirit.' },
    { m: '12', img: 'assets/tet-m12.jpg', theme: 'crimson', nameVi: 'Cá Chép', short: 'Cá Chép', en: 'KOI / CARP', descVi: 'Đôi cá chép đỏ trắng uốn lượn trong vòng nước xanh khép lại 12 tháng, gắn với tục tiễn ông Công ông Táo và ước nguyện vượt vũ môn.', descEn: 'Twin red-and-white carp swirling in cobalt ripples close the year, honoring Kitchen God traditions and perseverance.' }
  ];

  function buildCaseHTML(id) {
    if (id === 'odyseeia') {
      return `
        <div class="cs-hero ody">
          <div class="cs-hero-inner">
            <div class="cs-eyebrow">01 · LOGO DESIGN · ADVENTURE BRAND</div>
            <h2 class="cs-title">ODYSEEIA</h2>
            <p class="cs-quote">“We accompany free souls, connect a community of traveling enthusiasts and inspire them to conquer new heights.”</p>
          </div>
        </div>
        <div class="cs-body">
          <div class="cs-meta-grid">
            <div class="cs-meta-box">
              <h4>Introduction</h4>
              <p>ODYSSEIA is a leader in adventure travel and trekking, specializing in the design and organization of premier expeditions.</p>
            </div>
            <div class="cs-meta-box">
              <h4>Brief</h4>
              <p>Geometric language: sharp triangular shapes evoke cascading mountain peaks, utilizing negative space to suggest the form of a tent.</p>
            </div>
            <div class="cs-meta-box">
              <h4>Role &amp; Type</h4>
              <p><strong>Role:</strong> Individual project · Student subject<br/><strong>Font:</strong> Be Vietnam Pro (Light → Black)</p>
            </div>
          </div>

          <div class="morph-box">
            <h4>${currentLang === 'vi' ? 'So sánh tương tác: Phác thảo → Lưới hình học' : 'Interactive Slider: Sketch → Geometric Grid'}</h4>
            <p style="font-size:0.9rem;color:#5f4f48">${currentLang === 'vi' ? 'Kéo thanh trượt để xem quá trình chuyển từ bản vẽ tay sang hệ lưới chuẩn.' : 'Drag the slider to compare the hand-drawn sketch with the precision construction grid.'}</p>
            <div class="morph-stage">
              <img src="assets/odyseeia-grid.png" alt="ODYSEEIA Geometric Grid" />
              <div class="morph-overlay" id="morphOverlay">
                <img src="assets/odyseeia-sketch.jpg" alt="ODYSEEIA Hand Sketch" />
              </div>
              <div class="morph-handle" id="morphHandle"></div>
            </div>
            <input type="range" class="morph-range" id="morphRange" min="0" max="100" value="50" aria-label="Compare sketch and grid" />
            <div class="morph-labels"><span>✏ Hand Sketch (La bàn / Núi + Lều trại)</span><span>⊞ Digital Grid Construction</span></div>
          </div>

          <div>
            <h4 style="font-family:var(--font-display);color:var(--terracotta-bright);margin-bottom:0.8rem">COLOR &amp; LOGO VERSIONS</h4>
            <div class="palette-grid" style="margin-bottom:1.1rem">
              <button class="palette-chip" data-hex="#E56A3D"><div class="chip-color" style="background:#E56A3D"></div><div class="chip-info"><strong>Expedition Orange</strong><span>#E56A3D</span></div></button>
              <button class="palette-chip" data-hex="#1A1A1A"><div class="chip-color" style="background:#1A1A1A"></div><div class="chip-info"><strong>Summit Black</strong><span>#1A1A1A</span></div></button>
              <button class="palette-chip" data-hex="#FFFFFF"><div class="chip-color" style="background:#FFFFFF"></div><div class="chip-info"><strong>Cloud White</strong><span>#FFFFFF</span></div></button>
            </div>
            <div class="cs-gallery">
              <figure class="cs-img-card cs-zoom" data-src="assets/odyseeia-logo-light.png" data-caption="ODYSEEIA — Primary Logo on White"><img src="assets/odyseeia-logo-light.png" alt="ODYSEEIA Light Logo" style="object-fit:contain;padding:12px"/><figcaption>Primary Logo · Light</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/odyseeia-logo-orange.png" data-caption="ODYSEEIA — Reverse Logo on Orange"><img src="assets/odyseeia-logo-orange.png" alt="ODYSEEIA Orange Logo" style="object-fit:contain;background:#e56a3d;padding:12px"/><figcaption>Reverse Logo · Brand Orange</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/odyseeia-suitcase.jpg" data-caption="ODYSEEIA — Suitcase Mockup"><img src="assets/odyseeia-suitcase.jpg" alt="ODYSEEIA Suitcase"/><figcaption>Luggage Application</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/odyseeia-mockups-right.jpg" data-caption="ODYSEEIA — Wristbands &amp; T-shirt"><img src="assets/odyseeia-mockups-right.jpg" alt="ODYSEEIA Mockups"/><figcaption>Wristbands &amp; Apparel</figcaption></figure>
            </div>
          </div>
        </div>
      `;
    }

    if (id === 'dana') {
      return `
        <div class="cs-hero dana">
          <canvas id="smokeCanvas" class="smoke-canvas" aria-hidden="true"></canvas>
          <div class="cs-hero-inner">
            <div class="cs-eyebrow">02 · PACKAGING DESIGN · DANA ELITE</div>
            <h2 class="cs-title">Từ Từ Tiến — Steady Forward</h2>
            <p class="cs-quote">“Trầm hương cần thời gian để thành trầm. Chúng ta cũng cần thời gian để thành mình. Bình tĩnh Rồi… Từ Từ Tiến về phía trước nhé!”</p>
          </div>
        </div>
        <div class="cs-body">
          <div class="cs-meta-grid">
            <div class="cs-meta-box blue">
              <h4>Sản phẩm / Product</h4>
              <p>Tim trầm thư giãn (Agarwood Incense Stick) · 5g (13–15 sticks) · Thời gian cháy 15–20 phút · Kèm ống đựng &amp; đế cắm.</p>
            </div>
            <div class="cs-meta-box blue">
              <h4>Câu chuyện / Story</h4>
              <p>Agarwood takes time to form. We also need time to become ourselves. Stay calm, and move steadily forward!</p>
            </div>
            <div class="cs-meta-box blue">
              <h4>Thương mại hóa</h4>
              <p><strong>Client:</strong> Dana Elite (Đà Nẵng)<br/><strong>Status:</strong> Successfully launched &amp; distributed!</p>
            </div>
          </div>

          <div class="comic-player">
            <div class="comic-header">
              <h4>${currentLang === 'vi' ? 'Truyện tranh mini tương tác (6 khung)' : 'Interactive 6-Panel Mini Comic'}</h4>
              <div class="comic-controls">
                <button class="comic-btn" id="comicPrev" type="button">‹ Prev</button>
                <button class="comic-btn active" id="comicPlay" type="button">⏸ Auto</button>
                <button class="comic-btn" id="comicNext" type="button">Next ›</button>
              </div>
            </div>
            <div class="comic-grid-wrap">
              <div>
                <div class="comic-stage"><img id="comicImg" src="${COMIC_PANELS[0].img}" alt="Mini comic panel" /></div>
                <div class="comic-dots" id="comicDots">
                  ${COMIC_PANELS.map((_, i) => `<button class="comic-dot ${i === 0 ? 'active' : ''}" data-i="${i}" type="button" aria-label="Panel ${i + 1}"></button>`).join('')}
                </div>
              </div>
              <div class="comic-caption-box">
                <div class="comic-panel-num" id="comicNum">${COMIC_PANELS[0].num}</div>
                <p class="comic-caption-text" id="comicCaption">${currentLang === 'vi' ? COMIC_PANELS[0].captionVi : COMIC_PANELS[0].captionEn}</p>
                <p style="font-size:0.84rem;color:#5f4f48;margin-top:0.8rem">${currentLang === 'vi' ? 'Nhấn vào từng chấm tròn hoặc Next/Prev để xem câu chuyện chú cá thư giãn cùng trầm Từ Từ Tiến.' : 'Click dots or Next/Prev to follow the office fish relaxing with Steady Forward incense.'}</p>
              </div>
            </div>
          </div>

          <div>
            <h4 style="font-family:var(--font-display);color:var(--dana-blue);margin-bottom:0.8rem">HƯỚNG DẪN SỬ DỤNG / HOW TO USE</h4>
            <div class="ritual-grid">
              <div class="ritual-card"><span class="ritual-num">1</span><p>Rời khỏi màn hình và tạm gác công việc.<br/><em>Step away from screens.</em></p></div>
              <div class="ritual-card"><span class="ritual-num">2</span><p>Dùng bật lửa / diêm để đốt một que tim.<br/><em>Light one incense stick.</em></p></div>
              <div class="ritual-card"><span class="ritual-num">3</span><p>Phẩy / vuốt nhẹ để que tim cháy âm ỉ tỏa hương.<br/><em>Let the smoke drift.</em></p></div>
              <div class="ritual-card"><span class="ritual-num">4</span><p>Dành 15 phút nghỉ ngơi và thư giãn cùng Từ Từ Tiến.<br/><em>Rest, unwind &amp; recharge.</em></p></div>
            </div>
          </div>

          <div>
            <h4 style="font-family:var(--font-display);color:var(--dana-blue);margin-bottom:0.8rem">PALETTE &amp; DELIVERABLES</h4>
            <div class="palette-grid" style="margin-bottom:1.1rem;max-width:340px">
              <button class="palette-chip" data-hex="#185aa6"><div class="chip-color" style="background:#185aa6"></div><div class="chip-info"><strong>Dana Ocean Blue</strong><span>#185aa6</span></div></button>
              <button class="palette-chip" data-hex="#FFFFFF"><div class="chip-color" style="background:#FFFFFF"></div><div class="chip-info"><strong>Calm White</strong><span>#FFFFFF</span></div></button>
            </div>
            <div class="cs-gallery">
              <figure class="cs-img-card cs-zoom" data-src="assets/dana-dieline.jpg" data-caption="Từ Từ Tiến — Complete Packaging Dieline"><img src="assets/dana-dieline.jpg" alt="Dana Dieline"/><figcaption>Packaging Dieline</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/dana-social.jpg" data-caption="Social Post — Chú cá lú quá... Coming Soon 15.09.2026"><img src="assets/dana-social.jpg" alt="Dana Social Post"/><figcaption>Social Launch Post</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/dana-comic.jpg" data-caption="Full 6-Panel Mini Comic"><img src="assets/dana-comic.jpg" alt="Dana Full Comic"/><figcaption>Full Mini Comic</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/dana-in-produce.jpg" data-caption="Real Production Photo — In Produce"><img src="assets/dana-in-produce.jpg" alt="Dana In Produce"/><figcaption>Real Product Photo</figcaption></figure>
            </div>
          </div>
        </div>
      `;
    }

    if (id === 'museum') {
      const p0 = MUSEUM_PANELS[0];
      const s0 = AGAR_STAGES[0];
      return `
        <div class="cs-hero agar">
          <canvas id="agarSmokeCanvas" class="smoke-canvas" aria-hidden="true"></canvas>
          <div class="cs-hero-inner">
            <div class="cs-eyebrow">04 · EXHIBITION INFOGRAPHIC · DANA ELITE × BẢO TÀNG ĐÀ NẴNG</div>
            <h2 class="cs-title">Trầm Hương — Bảo Tàng Đà Nẵng</h2>
            <p class="cs-quote">${currentLang === 'vi'
              ? '“Mỗi khối trầm mang một hành trình riêng. Thời gian là yếu tố tạo nên chiều sâu màu sắc, vân dầu, mùi hương và giá trị di sản trầm hương Việt.”'
              : '“Every piece of agarwood carries its own story. Time shapes its rich color, distinctive resin patterns, captivating fragrance, and cultural worth.”'}</p>
          </div>
        </div>
        <div class="cs-body">
          <div class="cs-meta-grid">
            <div class="cs-meta-box agar">
              <h4>${currentLang === 'vi' ? 'Tổng quan' : 'Overview'}</h4>
              <p>${currentLang === 'vi'
                ? 'Chuỗi infographic triển lãm tại gian hàng <strong>Dana Elite</strong> trong <strong>Bảo tàng Đà Nẵng</strong>, dẫn dắt khách tham quan từ tự nhiên đến chiều sâu văn hóa trầm Việt.'
                : 'Exhibition infographic suite designed for the <strong>Dana Elite</strong> booth at <strong>Da Nang Museum</strong>, guiding visitors from nature to Vietnamese cultural heritage.'}</p>
            </div>
            <div class="cs-meta-box agar">
              <h4>${currentLang === 'vi' ? 'Quy mô thiết kế' : 'Deliverables'}</h4>
              <p>${currentLang === 'vi'
                ? '<strong>6 pano song ngữ (Việt – Anh)</strong>: 2 pano mở đầu tông kem + 4 pano di sản tông nâu đồng &amp; <strong>1 gương check-in tương tác</strong>.'
                : '<strong>6 bilingual vertical panels (VI/EN)</strong>: 2 parchment openers + 4 oud-bronze heritage panels &amp; <strong>1 interactive mirror stand</strong>.'}</p>
            </div>
            <div class="cs-meta-box agar">
              <h4>${currentLang === 'vi' ? 'Ứng dụng thực tế' : 'Installation'}</h4>
              <p>${currentLang === 'vi'
                ? 'In ấn dựng khung gỗ thông mộc mạc dưới đèn rọi ấm, tích hợp kệ trưng bày mẫu vật thật (<em>Giác · Tốc · Trầm</em>) &amp; đạo cụ chụp ảnh.'
                : 'Mounted on natural pine-wood frames under warm museum spotlights, integrating real wood specimens (<em>Giác · Tốc · Trầm</em>) &amp; photo props.'}</p>
            </div>
          </div>

          <div class="exhibit-viewer">
            <div class="exhibit-header">
              <div>
                <h4>${currentLang === 'vi' ? 'Tường triển lãm tương tác — 6 Pano Infographic' : 'Interactive Exhibition Wall — 6 Infographic Panels'}</h4>
                <p>${currentLang === 'vi' ? 'Chọn từng khung gỗ bên dưới để đọc nội dung chi tiết hoặc nhấn vào pano để phóng to toàn màn hình.' : 'Select any framed panel below to explore the story or click the artwork to zoom full-screen.'}</p>
              </div>
              <div class="exhibit-controls">
                <button class="exhibit-btn" id="exPrev" type="button">‹ Prev</button>
                <button class="exhibit-btn active" id="exPlay" type="button">⏸ Auto</button>
                <button class="exhibit-btn" id="exNext" type="button">Next ›</button>
              </div>
            </div>

            <div class="exhibit-stage-grid">
              <div class="exhibit-spotlight">
                <div class="exhibit-frame" id="exFrame" title="${currentLang === 'vi' ? 'Nhấn để phóng to' : 'Click to zoom'}">
                  <img id="exImg" src="${p0.img}" alt="${p0.titleVi}" />
                  <span class="exhibit-zoom-hint">⤢ Zoom</span>
                </div>
              </div>
              <div class="exhibit-info-card">
                <div class="exhibit-panel-meta">
                  <span class="exhibit-panel-num" id="exNum">${p0.num}</span>
                  <span class="exhibit-panel-tone" id="exTone">${currentLang === 'vi' ? p0.toneVi : p0.toneEn}</span>
                </div>
                <h5 class="exhibit-panel-title" id="exTitle">${p0.titleVi}</h5>
                <div class="exhibit-panel-sub" id="exSub">${p0.subEn}</div>
                <p class="exhibit-panel-desc" id="exDesc">${currentLang === 'vi' ? p0.descVi : p0.descEn}</p>
                <div class="exhibit-tags" id="exTags">${p0.tags.map((t) => `<span>${t}</span>`).join('')}</div>
                <button class="exhibit-zoom-btn" id="exZoomBtn" type="button">⤢ ${currentLang === 'vi' ? 'Xem toàn bộ pano' : 'Inspect full panel'}</button>
              </div>
            </div>

            <div class="exhibit-rail" id="exRail">
              ${MUSEUM_PANELS.map((p, i) => `
                <button class="exhibit-thumb ${i === 0 ? 'active' : ''}" data-i="${i}" type="button">
                  <img src="${p.img}" alt="${p.titleVi}" />
                  <span>0${i + 1}. ${p.short}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="agar-stages">
            <div class="agar-stages-head">
              <h4>${currentLang === 'vi' ? 'Hành trình chuyển hóa — Giác · Tốc · Trầm' : 'Transformation Journey — Giác · Tốc · Trầm'}</h4>
              <span>${currentLang === 'vi' ? '“Bạn là Giác, Tốc hay Trầm?”' : '“Are you Giác, Tốc, or Trầm?”'}</span>
            </div>
            <div class="agar-stage-tabs" id="agarStageTabs">
              ${AGAR_STAGES.map((s, i) => `
                <button class="agar-stage-tab ${i === 0 ? 'active' : ''}" data-stage="${i}" type="button">
                  <span class="stage-badge">${currentLang === 'vi' ? s.badgeVi : s.badgeEn}</span>
                  <strong>${s.name}</strong>
                  <small>${s.en}</small>
                </button>
              `).join('')}
            </div>
            <div class="agar-stage-detail" id="agarStageDetail">
              <span id="agarStageDesc">${currentLang === 'vi' ? s0.descVi : s0.descEn}</span>
              <em id="agarStageNote">${currentLang === 'vi' ? s0.noteVi : s0.noteEn}</em>
            </div>
          </div>

          <div class="mirror-highlight">
            <div class="mirror-text">
              <div class="mirror-sub">INTERACTIVE CHECK-IN STAND</div>
              <h4>Soi mình Trong gương — Look Into The Mirror</h4>
              <p>${currentLang === 'vi'
                ? 'Điểm nhấn màu xanh thương hiệu Dana Elite tương phản tinh tế giữa không gian gỗ nâu ấm, mời khách tham quan cầm hashtag chụp ảnh và soi chiếu hành trình của chính mình qua ẩn dụ Giác · Tốc · Trầm.'
                : 'A signature Dana Elite blue accent contrasting against the warm wood gallery, inviting visitors to snap check-in photos and reflect on their own growth through the Giác · Tốc · Trầm metaphor.'}</p>
            </div>
            <div class="mirror-thumbs">
              <figure class="cs-zoom" data-src="assets/museum-mirror-1.jpg" data-caption="Soi mình Trong gương — Khoảnh khắc khách tham quan tại Bảo tàng Đà Nẵng"><img src="assets/museum-mirror-1.jpg" alt="Visitors smiling at mirror" /></figure>
              <figure class="cs-zoom" data-src="assets/museum-checkin.jpg" data-caption="Toàn cảnh khung gương tương tác — Bạn là Giác, Tốc hay Trầm?"><img src="assets/museum-checkin.jpg" alt="Full check-in mirror stand" /></figure>
            </div>
          </div>

          <div>
            <h4 style="font-family:var(--font-body);font-weight:900;color:var(--agar-espresso);margin-bottom:0.8rem">COLOR SYSTEM (CLICK TO COPY)</h4>
            <div class="palette-grid">
              <button class="palette-chip" data-hex="#F5F0E9"><div class="chip-color" style="background:#F5F0E9"></div><div class="chip-info"><strong>Parchment Cream</strong><span>#F5F0E9</span></div></button>
              <button class="palette-chip" data-hex="#4F2816"><div class="chip-color" style="background:#4F2816"></div><div class="chip-info"><strong>Agarwood Espresso</strong><span>#4F2816</span></div></button>
              <button class="palette-chip" data-hex="#774C2F"><div class="chip-color" style="background:#774C2F"></div><div class="chip-info"><strong>Warm Bark</strong><span>#774C2F</span></div></button>
              <button class="palette-chip" data-hex="#A07A55"><div class="chip-color" style="background:#A07A55"></div><div class="chip-info"><strong>Oud Bronze</strong><span>#A07A55</span></div></button>
              <button class="palette-chip" data-hex="#E29B47"><div class="chip-color" style="background:#E29B47"></div><div class="chip-info"><strong>Golden Amber</strong><span>#E29B47</span></div></button>
            </div>
          </div>

          <div>
            <h4 style="font-family:var(--font-body);font-weight:900;color:var(--agar-espresso);margin-bottom:0.8rem">${currentLang === 'vi' ? 'ẢNH CHỤP THỰC TẾ TẠI BẢO TÀNG ĐÀ NẴNG' : 'EXHIBITION PHOTOS AT DA NANG MUSEUM'}</h4>
            <div class="cs-gallery">
              <figure class="cs-img-card cs-zoom" data-src="assets/museum-overview.jpg" data-caption="Toàn cảnh không gian trưng bày trầm hương Dana Elite tại Bảo tàng Đà Nẵng"><img src="assets/museum-overview.jpg" alt="Museum Exhibition Overview"/><figcaption>Không gian toàn cảnh</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/museum-visitors-1.jpg" data-caption="Khách tham quan tìm hiểu pano Vẻ Đẹp Thời Gian &amp; Miền Đất Sinh Trầm"><img src="assets/museum-visitors-1.jpg" alt="Visitors reading opening panels"/><figcaption>Vẻ Đẹp Thời Gian &amp; Bản đồ</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/museum-visitors-2.jpg" data-caption="Nhân sự Dana Elite thuyết minh về quá trình hình thành trầm hương"><img src="assets/museum-visitors-2.jpg" alt="Staff presenting agarwood story"/><figcaption>Thuyết minh gian hàng</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/museum-visitors-3.jpg" data-caption="Khách dừng chân đọc cụm pano Thủ Công Mỹ Nghệ"><img src="assets/museum-visitors-3.jpg" alt="Visitor at Craftsmanship panel"/><figcaption>Cụm pano di sản</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/museum-visitors-4.jpg" data-caption="Khách ngồi đọc chi tiết Y Học Trị Liệu &amp; Thủ Công Mỹ Nghệ"><img src="assets/museum-visitors-4.jpg" alt="Seated visitors reading"/><figcaption>Trải nghiệm đọc gần</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/museum-mirror-2.jpg" data-caption="Khách check-in bên pano Nghệ Thuật Thưởng Hương &amp; gương tương tác"><img src="assets/museum-mirror-2.jpg" alt="Mirror and art panel"/><figcaption>Nghệ Thuật Thưởng Hương &amp; Gương</figcaption></figure>
            </div>
          </div>
        </div>
      `;
    }

    if (id === 'iso') {
      const v0 = ISO_VIEWS[0];
      const h0 = ISO_HOTSPOTS[0];
      return `
        <div class="cs-hero iso">
          <canvas id="isoGridCanvas" class="smoke-canvas" aria-hidden="true"></canvas>
          <div class="cs-hero-inner">
            <div class="cs-eyebrow">05 · 3D MODELING &amp; LIGHTING · BLENDER</div>
            <h2 class="cs-title">Isometric Kitchen</h2>
            <p class="cs-quote">${currentLang === 'vi'
              ? '“Từng mảng gỗ, vệt nắng xiên qua khung cửa kính mờ và đạo cụ nhỏ trong bếp được dựng bằng Blender để tạo nên một tiểu cảnh 3D ấm áp, gọn gàng và giàu sức sống.”'
              : '“Walnut wood grain, diagonal afternoon sunbeams through frosted glass, and tiny everyday props crafted in Blender to bring a warm miniature kitchen diorama to life.”'}</p>
          </div>
        </div>
        <div class="cs-body">
          <div class="cs-meta-grid">
            <div class="cs-meta-box iso">
              <h4>${currentLang === 'vi' ? 'Ý tưởng' : 'Concept'}</h4>
              <p>${currentLang === 'vi'
                ? 'Không gian bếp chữ L theo góc nhìn isometric 3/4 đặt cô lập trên nền tối để tôn lên hình khối kiến trúc, sắc gỗ ấm và tương phản sáng tối.'
                : 'A cozy L-shaped kitchen diorama isolated on an obsidian studio void so silhouette, warm wood tones, and dramatic sunlit shadows pop.'}</p>
            </div>
            <div class="cs-meta-box iso">
              <h4>${currentLang === 'vi' ? 'Quy trình &amp; Vật liệu' : '3D Pipeline'}</h4>
              <p>${currentLang === 'vi'
                ? 'Dựng hình đa giác sạch, gán shader PBR (gỗ óc chó, kính mờ, thép xước, tường sần, gạch nung) và cân ánh nắng chiều tự nhiên trong <strong>Blender</strong>.'
                : 'Clean modeling, PBR shading (walnut wood, frosted glass, brushed stainless steel, plaster, floor tile), and warm directional lighting in <strong>Blender</strong>.'}</p>
            </div>
            <div class="cs-meta-box iso">
              <h4>${currentLang === 'vi' ? 'Tài nguyên xuất bản' : 'Deliverables'}</h4>
              <p><strong>Blender:</strong> Isometric Kitchen.blend<br/><strong>Mesh:</strong> Isometric Kitchen.fbx · <strong>Renders:</strong> 3 × 1920² PNG</p>
            </div>
          </div>

          <div class="iso-viewport">
            <div class="iso-vp-header">
              <div>
                <div class="iso-vp-title">
                  <span class="iso-vp-dot" aria-hidden="true"></span>
                  <h4>${currentLang === 'vi' ? 'Trình xem 3 góc render &amp; điểm nhấn' : 'Interactive 3D Camera &amp; Detail Inspector'}</h4>
                </div>
                <p>${currentLang === 'vi' ? 'Đổi góc máy, rê chuột nhẹ lên khung render để cảm nhận chiều sâu hoặc nhấn các chốt cam 1–4 để xem chi tiết.' : 'Switch camera angles, hover to gently tilt the diorama, or click pins 1–4 to inspect modeling highlights.'}</p>
              </div>
              <div class="iso-vp-tabs" id="isoViewTabs">
                ${ISO_VIEWS.map((v, i) => `
                  <button class="iso-vp-tab ${i === 0 ? 'active' : ''}" data-view="${i}" type="button">${currentLang === 'vi' ? v.tabVi : v.tabEn}</button>
                `).join('')}
              </div>
            </div>

            <div class="iso-vp-body">
              <div class="iso-stage" id="isoStage">
                <span class="iso-hud-badge" id="isoHud">${v0.hud}</span>
                <img id="isoImg" src="${v0.img}" alt="${v0.titleEn}" />
                <div class="iso-hotspots" id="isoHotspots">
                  ${ISO_HOTSPOTS.map((h, i) => `
                    <button class="iso-pin ${i === 0 ? 'active' : ''}" data-hs="${i}" style="--x:${h.x}; --y:${h.y}" type="button" title="${currentLang === 'vi' ? h.shortVi : h.shortEn}">${h.num}</button>
                  `).join('')}
                </div>
                <span class="iso-hud-res">1920 × 1920 px</span>
              </div>

              <div class="iso-info-panel">
                <div class="iso-card-box">
                  <div class="iso-card-kicker" id="isoViewKicker">${v0.hud}</div>
                  <h5 id="isoViewTitle">${currentLang === 'vi' ? v0.titleVi : v0.titleEn}</h5>
                  <p id="isoViewDesc">${currentLang === 'vi' ? v0.descVi : v0.descEn}</p>
                </div>

                <div class="iso-card-box">
                  <div class="iso-card-kicker">${currentLang === 'vi' ? 'Ghi chú chi tiết #' : 'Scene Breakdown #' }<span id="isoHsNum">${h0.num}</span></div>
                  <h5 id="isoHsTitle">${currentLang === 'vi' ? h0.titleVi : h0.titleEn}</h5>
                  <p id="isoHsDesc">${currentLang === 'vi' ? h0.descVi : h0.descEn}</p>
                </div>

                <div class="iso-hotspot-list" id="isoHsList">
                  ${ISO_HOTSPOTS.map((h, i) => `
                    <button class="iso-hs-chip ${i === 0 ? 'active' : ''}" data-hs="${i}" type="button">${h.num}. ${currentLang === 'vi' ? h.shortVi : h.shortEn}</button>
                  `).join('')}
                </div>

                <div class="iso-action-row">
                  <button class="iso-btn-zoom" id="isoZoomBtn" type="button">⤢ ${currentLang === 'vi' ? 'Phóng to ảnh render' : 'Inspect full render'}</button>
                  <a class="iso-btn-drive" href="https://drive.google.com/drive/folders/1xTj8zXcUf2qoXr1s0I1GpDHCvnRhOzug?usp=sharing" target="_blank" rel="noopener noreferrer">↗ ${currentLang === 'vi' ? 'File .blend &amp; .fbx trên Drive' : '.blend &amp; .fbx on Drive'}</a>
                </div>

                <div class="iso-file-strip">
                  <span>Isometric Kitchen.blend</span>
                  <span>Isometric Kitchen.fbx</span>
                  <span>Scene1–3.png</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 style="font-family:var(--font-body);font-weight:900;color:var(--iso-slate);margin-bottom:0.8rem">MATERIAL &amp; LIGHTING PALETTE (CLICK TO COPY)</h4>
            <div class="palette-grid">
              <button class="palette-chip" data-hex="#141312"><div class="chip-color" style="background:#141312"></div><div class="chip-info"><strong>Studio Void</strong><span>#141312</span></div></button>
              <button class="palette-chip" data-hex="#222121"><div class="chip-color" style="background:#222121"></div><div class="chip-info"><strong>Matte Hood</strong><span>#222121</span></div></button>
              <button class="palette-chip" data-hex="#8E5733"><div class="chip-color" style="background:#8E5733"></div><div class="chip-info"><strong>Warm Walnut</strong><span>#8E5733</span></div></button>
              <button class="palette-chip" data-hex="#BF9775"><div class="chip-color" style="background:#BF9775"></div><div class="chip-info"><strong>Sunlit Tile</strong><span>#BF9775</span></div></button>
              <button class="palette-chip" data-hex="#E87D0D"><div class="chip-color" style="background:#E87D0D"></div><div class="chip-info"><strong>Blender Orange</strong><span>#E87D0D</span></div></button>
            </div>
          </div>

          <div>
            <h4 style="font-family:var(--font-body);font-weight:900;color:var(--iso-slate);margin-bottom:0.8rem">${currentLang === 'vi' ? 'BỘ 3 ẢNH RENDER (1920 × 1920)' : 'STUDIO RENDER SET (1920 × 1920)'}</h4>
            <div class="cs-gallery">
              <figure class="cs-img-card cs-zoom" data-src="assets/iso-kitchen-iso.jpg" data-caption="Isometric Kitchen — Scene 01: Full 3/4 Isometric Diorama"><img src="assets/iso-kitchen-iso.jpg" alt="Scene 1 Isometric"/><figcaption>Scene 01 · Isometric 3/4</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/iso-kitchen-front.jpg" data-caption="Isometric Kitchen — Scene 02: Front Orthographic Cutaway"><img src="assets/iso-kitchen-front.jpg" alt="Scene 2 Front"/><figcaption>Scene 02 · Front Cutaway</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/iso-kitchen-closeup.jpg" data-caption="Isometric Kitchen — Scene 03: Interior Material &amp; Lighting Close-up"><img src="assets/iso-kitchen-closeup.jpg" alt="Scene 3 Close-up"/><figcaption>Scene 03 · Interior Close-up</figcaption></figure>
            </div>
          </div>
        </div>
      `;
    }

    if (id === 'pawpal') {
      const f0 = PAWPAL_FLAVORS[0];
      return `
        <div class="cs-hero pawpal">
          <canvas id="pawCanvas" class="smoke-canvas" aria-hidden="true"></canvas>
          <div class="cs-hero-inner">
            <div class="cs-eyebrow">06 · PACKAGING SYSTEM · CAT FOOD BRAND</div>
            <h2 class="cs-title">PAWPAL</h2>
            <p class="cs-quote">${currentLang === 'vi'
              ? '“Mỗi lon pate một niềm vui — dinh dưỡng trọn vẹn cho mèo cưng mỗi ngày với hệ thống bao bì 3 cấp rực rỡ, thân thiện và dễ nhận diện.”'
              : '“Every can of pate brings joy — complete daily nutrition wrapped in a joyful, color-coded 3-tier packaging system.”'}</p>
          </div>
        </div>
        <div class="cs-body">
          <div class="cs-meta-grid">
            <div class="cs-meta-box pawpal">
              <h4>${currentLang === 'vi' ? 'Ý tưởng thương hiệu' : 'Concept'}</h4>
              <p>${currentLang === 'vi'
                ? '<strong>PAWPAL</strong> sử dụng họa tiết mèo lấp ló đáng yêu, logo bo tròn dáng dấu chân và bảng màu rực rỡ để biến mỗi bữa ăn của mèo thành khoảnh khắc vui nhộn.'
                : '<strong>PAWPAL</strong> pairs peeking cat mascots, rounded paw-inspired wordmark, and vibrant color blocking to turn every mealtime into pure joy.'}</p>
            </div>
            <div class="cs-meta-box pawpal">
              <h4>${currentLang === 'vi' ? 'Cấu trúc bao bì 3 cấp' : '3-Tier Packaging'}</h4>
              <p>${currentLang === 'vi'
                ? '<strong>Cấp 1:</strong> Lon pate 150g (4 vị) &amp; Hộp hạt 350g (3 vị).<br/><strong>Cấp 2:</strong> Hộp 4 lon combo. <strong>Cấp 3:</strong> Thùng carton vận chuyển.'
                : '<strong>Tier 1:</strong> 150g pate cans (4 flavors) &amp; 350g kibble boxes (3 flavors).<br/><strong>Tier 2:</strong> 4-can gift box. <strong>Tier 3:</strong> Kraft shipping carton.'}</p>
            </div>
            <div class="cs-meta-box pawpal">
              <h4>${currentLang === 'vi' ? 'Ấn phẩm hoàn thiện' : 'Deliverables'}</h4>
              <p>${currentLang === 'vi'
                ? 'Logo dấu chân · Dieline hộp &amp; nhãn lon (đầy đủ bảng dinh dưỡng, mã vạch, ISO) · Mockup 3 cấp · 2 Poster quảng bá.'
                : 'Paw logo · Print-ready box &amp; can dielines (nutrition, barcode, ISO) · 3-tier mockups · 2 campaign posters.'}</p>
            </div>
          </div>

          <div class="pawpal-shelf" id="pawShelf">
            <div class="pawpal-shelf-head">
              <div>
                <h4>${currentLang === 'vi' ? 'Tủ trưng bày tương tác — 4 vị Pate 150g' : 'Interactive 4-Flavor Pate Can Shelf'}</h4>
                <p>${currentLang === 'vi' ? 'Chọn từng vị để xem màu bao bì &amp; nhân vật mèo đặc trưng thay đổi trực tiếp.' : 'Pick any flavor to switch cans, peeking cat mascot &amp; mood palette live.'}</p>
              </div>
              <div class="pawpal-controls">
                ${PAWPAL_FLAVORS.map((f, i) => `
                  <button class="paw-flavor-btn ${i === 0 ? 'active' : ''}" data-flavor="${i}" style="--accent:${f.accent}" type="button">
                    <i style="background:${f.accent}"></i>${currentLang === 'vi' ? f.nameVi : f.nameEn}
                  </button>
                `).join('')}
                <button class="paw-auto-btn" id="pawAuto" type="button">⏸ Auto</button>
              </div>
            </div>

            <div class="pawpal-stage-grid">
              <div class="pawpal-can-stage" id="pawCanStage" title="${currentLang === 'vi' ? 'Nhấn để phóng to' : 'Click to zoom'}">
                <div class="pawpal-can-glow" aria-hidden="true"></div>
                <img id="pawCanImg" src="${f0.img}" alt="PAWPAL ${f0.nameVi}" />
              </div>
              <div class="pawpal-flavor-card" id="pawFlavorCard">
                <span class="pawpal-flavor-kicker" id="pawFlavorKicker">${currentLang === 'vi' ? f0.catVi : f0.catEn}</span>
                <h5 id="pawFlavorName">${currentLang === 'vi' ? f0.nameVi : f0.nameEn}</h5>
                <p id="pawFlavorDesc">${currentLang === 'vi' ? f0.descVi : f0.descEn}</p>
                <div class="pawpal-specs" id="pawFlavorSpecs">${f0.specs.map((s) => `<span>${s}</span>`).join('')}</div>
                <button class="pawpal-zoom-btn" id="pawZoomBtn" type="button">⤢ ${currentLang === 'vi' ? 'Xem cận cảnh 4 lon' : 'Zoom all 4 cans'}</button>
              </div>
            </div>
          </div>

          <div>
            <h4 style="font-family:var(--font-display);color:var(--paw-pink);margin-bottom:0.8rem">${currentLang === 'vi' ? 'HỆ THỐNG BAO BÌ 3 CẤP' : '3-TIER PACKAGING ARCHITECTURE'}</h4>
            <div class="pawpal-tiers">
              <div class="paw-tier-card cs-zoom" data-src="assets/pawpal-kibble-mock.jpg" data-caption="Cấp 1 — Bộ 3 hộp hạt cho mèo 350g (Thịt Bò · Cá Hồi · Cá Ngừ)">
                <img src="assets/pawpal-kibble-mock.jpg" alt="Tier 1 Kibble Boxes" />
                <div class="paw-tier-meta"><span>${currentLang === 'vi' ? 'Bao bì Cấp 1' : 'Tier 1 · Primary'}</span><strong>Hộp hạt 350g (3 vị)</strong><small>Thịt Bò · Cá Hồi · Cá Ngừ</small></div>
              </div>
              <div class="paw-tier-card cs-zoom" data-src="assets/pawpal-pate-box.jpg" data-caption="Cấp 2 — Hộp combo 4 lon Pate Dinh Dưỡng (150g × 4)">
                <img src="assets/pawpal-pate-box.jpg" alt="Tier 2 4-can box" />
                <div class="paw-tier-meta"><span>${currentLang === 'vi' ? 'Bao bì Cấp 2' : 'Tier 2 · Secondary'}</span><strong>Hộp Pate Dinh Dưỡng</strong><small>150g × 4 · Hỗ trợ đường ruột</small></div>
              </div>
              <div class="paw-tier-card cs-zoom" data-src="assets/pawpal-carton.jpg" data-caption="Cấp 3 — Thùng carton vận chuyển hi, paw pal!">
                <img src="assets/pawpal-carton.jpg" alt="Tier 3 Shipping Carton" />
                <div class="paw-tier-meta"><span>${currentLang === 'vi' ? 'Bao bì Cấp 3' : 'Tier 3 · Shipping'}</span><strong>Thùng Carton “hi, paw pal!”</strong><small>4 vị ăn thỏa thích · Mã vạch</small></div>
              </div>
            </div>
          </div>

          <div>
            <h4 style="font-family:var(--font-display);color:var(--paw-pink);margin-bottom:0.8rem">FLAVOR COLOR SYSTEM (CLICK TO COPY)</h4>
            <div class="palette-grid">
              <button class="palette-chip" data-hex="#EF4C79"><div class="chip-color" style="background:#EF4C79"></div><div class="chip-info"><strong>Berry Pink (Beef)</strong><span>#EF4C79</span></div></button>
              <button class="palette-chip" data-hex="#FFB3CD"><div class="chip-color" style="background:#FFB3CD"></div><div class="chip-info"><strong>Soft Paw Pink</strong><span>#FFB3CD</span></div></button>
              <button class="palette-chip" data-hex="#6FD9C7"><div class="chip-color" style="background:#6FD9C7"></div><div class="chip-info"><strong>Mint Teal (Salmon)</strong><span>#6FD9C7</span></div></button>
              <button class="palette-chip" data-hex="#1489F2"><div class="chip-color" style="background:#1489F2"></div><div class="chip-info"><strong>Tuna Blue</strong><span>#1489F2</span></div></button>
              <button class="palette-chip" data-hex="#FFDA3E"><div class="chip-color" style="background:#FFDA3E"></div><div class="chip-info"><strong>Sunny Yellow (Chicken)</strong><span>#FFDA3E</span></div></button>
            </div>
          </div>

          <div>
            <h4 style="font-family:var(--font-display);color:var(--paw-pink);margin-bottom:0.8rem">${currentLang === 'vi' ? 'POSTER QUẢNG BÁ &amp; BẢN TRẢI DIELINE' : 'CAMPAIGN POSTERS &amp; PRINT DIELINES'}</h4>
            <div class="cs-gallery">
              <figure class="cs-img-card cs-zoom" data-src="assets/pawpal-posters-mock.jpg" data-caption="PAWPAL — Mockup khung đôi Poster ngoài trời"><img src="assets/pawpal-posters-mock.jpg" alt="Framed Posters Mockup"/><figcaption>Poster Mockup</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/pawpal-poster-pate.jpg" data-caption="Poster — Mỗi lon Pate một niềm vui"><img src="assets/pawpal-poster-pate.jpg" alt="Pate Campaign Poster"/><figcaption>Poster · Pate</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/pawpal-poster-kibble.jpg" data-caption="Poster — Dinh dưỡng trọn vẹn cho mèo cưng mỗi ngày"><img src="assets/pawpal-poster-kibble.jpg" alt="Kibble Campaign Poster"/><figcaption>Poster · Hạt khô</figcaption></figure>
              <figure class="cs-img-card cs-zoom contain-img" data-src="assets/pawpal-dieline-box.jpg" data-caption="Bản trải Dieline — Hộp hạt Thịt Bò 350g"><img src="assets/pawpal-dieline-box.jpg" alt="Kibble Box Dieline"/><figcaption>Dieline · Hộp hạt 350g</figcaption></figure>
              <figure class="cs-img-card cs-zoom contain-img" data-src="assets/pawpal-dieline-can.jpg" data-caption="Nhãn trải lon Pate Cá Ngừ 150g (13% Đạm · 6% Béo · 1% Xơ · 85% Ẩm)"><img src="assets/pawpal-dieline-can.jpg" alt="Tuna Can Wrap Label"/><figcaption>Dieline · Nhãn lon 150g</figcaption></figure>
            </div>
          </div>
        </div>
      `;
    }

    if (id === 'tet') {
      const t0 = TET_MONTHS[0];
      return `
        <div class="cs-hero tet">
          <canvas id="tetCanvas" class="smoke-canvas" aria-hidden="true"></canvas>
          <div class="cs-hero-inner">
            <div class="cs-eyebrow">07 · CALENDAR &amp; ILLUSTRATION · ĐỒ ÁN CS4</div>
            <h2 class="cs-title">12 Đặc Trưng Tết Việt — Bính Ngọ 2026</h2>
            <p class="cs-quote">${currentLang === 'vi'
              ? '“Chúc mừng năm mới Bính Ngọ 2026 — hành trình 12 tháng tôn vinh bản sắc Tết cổ truyền Việt Nam qua minh họa vector hiện đại, chữ cách điệu và bảng màu đỏ son – xanh cobalt lễ hội.”'
              : '“Happy Tết Bính Ngọ 2026 — a 12-month visual celebration of Vietnamese Lunar New Year icons crafted with modern vector illustration, custom lettering, and alternating crimson–cobalt palettes.”'}</p>
          </div>
        </div>
        <div class="cs-body">
          <div class="cs-meta-grid">
            <div class="cs-meta-box tet">
              <h4>${currentLang === 'vi' ? 'Ý tưởng &amp; Chủ đề' : 'Concept'}</h4>
              <p>${currentLang === 'vi'
                ? 'Chuyển hóa <strong>12 biểu tượng Tết quen thuộc</strong> thành ngôn ngữ đồ họa trẻ trung, kết hợp mây cổ uốn lượn, chữ thư pháp cách điệu và số lịch âm – dương rõ nét.'
                : 'Reimagines <strong>12 beloved Tết icons</strong> in vibrant contemporary vector style with stylized clouds, expressive Vietnamese typography, and dual solar–lunar dates.'}</p>
            </div>
            <div class="cs-meta-box tet">
              <h4>${currentLang === 'vi' ? 'Hệ thống màu &amp; nhịp' : 'Color Rhythm'}</h4>
              <p>${currentLang === 'vi'
                ? '<strong>Đỏ son (#ED1651)</strong> &amp; <strong>Xanh cobalt (#034DA2)</strong> luân phiên theo từng tháng lẻ – chẵn, nhấn bằng <strong>Vàng kem (#FFEEC2)</strong> sang trọng.'
                : '<strong>Crimson (#ED1651)</strong> and <strong>Royal Cobalt (#034DA2)</strong> alternate across odd and even months, unified by warm <strong>Gold Cream (#FFEEC2)</strong>.'}</p>
            </div>
            <div class="cs-meta-box tet">
              <h4>${currentLang === 'vi' ? 'Bộ sản phẩm hoàn thiện' : 'Deliverables'}</h4>
              <p>${currentLang === 'vi'
                ? 'Lịch để bàn (13 tờ) · Lịch treo tường (7 tờ) · <strong>Bộ 6 bao lì xì</strong> (<em>Tết đến / Xuân sang</em>) · File AI &amp; PDF in ấn.'
                : 'Desk calendar (13 sheets) · Wall calendar (7 sheets) · <strong>6-envelope Lì Xì set</strong> · Print-ready AI &amp; PDF files.'}</p>
            </div>
          </div>

          <div class="tet-viewer" id="tetViewer">
            <div class="tet-vp-head">
              <div>
                <h4>${currentLang === 'vi' ? 'Lật lịch tương tác — 12 Đặc Trưng Tết Việt' : 'Interactive 12-Month Tết Calendar'}</h4>
                <p>${currentLang === 'vi' ? 'Nhấn chọn từng tháng bên dưới — nền tự đổi màu đỏ son / xanh cobalt đúng nhịp bộ lịch thật.' : 'Pick any month below — the stage alternates between cobalt and crimson just like the printed set.'}</p>
              </div>
              <div class="tet-controls">
                <button class="tet-btn" id="tetPrev" type="button">‹ Prev</button>
                <button class="tet-btn active" id="tetAuto" type="button">⏸ Auto</button>
                <button class="tet-btn" id="tetNext" type="button">Next ›</button>
              </div>
            </div>

            <div class="tet-stage-grid">
              <div class="tet-sheet-frame" id="tetFrame" title="${currentLang === 'vi' ? 'Nhấn để phóng to' : 'Click to zoom'}">
                <img id="tetImg" src="${t0.img}" alt="Tháng ${t0.m} — ${t0.nameVi}" />
              </div>
              <div class="tet-info-card">
                <div class="tet-meta-row">
                  <span class="tet-month-num" id="tetNum">THÁNG ${t0.m} / 12</span>
                  <span class="tet-palette-pill" id="tetTone">Cobalt · #034DA2</span>
                </div>
                <h5 id="tetTitle">${t0.nameVi}</h5>
                <div class="tet-en-sub" id="tetSub">${t0.en}</div>
                <p id="tetDesc">${currentLang === 'vi' ? t0.descVi : t0.descEn}</p>
                <button class="tet-zoom-btn" id="tetZoomBtn" type="button">⤢ ${currentLang === 'vi' ? 'Phóng to cả 12 tháng' : 'Inspect all 12 sheets'}</button>
              </div>
            </div>

            <div class="tet-month-grid" id="tetMonthGrid">
              ${TET_MONTHS.map((it, i) => `
                <button class="tet-month-pill ${i === 0 ? 'active' : ''}" data-m="${i}" type="button">
                  <strong>T${it.m}</strong>
                  <span>${it.short}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="tet-lixi-band">
            <div>
              <span class="tet-badge">COMPANION SET · LIXIFINAL.PDF</span>
              <h4>${currentLang === 'vi' ? 'Bộ 6 Bao Lì Xì “Tết Đến · Xuân Sang”' : '6-Envelope Lì Xì Companion Set'}</h4>
              <p>${currentLang === 'vi'
                ? 'Chắt lọc 6 biểu tượng nổi bật nhất từ bộ lịch để phát triển thành dòng bao lì xì nắp vòm đồng bộ: mặt trước chữ Bính Ngọ 2026 vàng kem, mặt sau minh họa nổi khối trên mây sóng.'
                : 'Adapts six signature motifs from the calendar into arched-flap lucky envelopes pairing gold-cream Bính Ngọ 2026 fronts with layered cloud-backed illustrations.'}</p>
              <div class="tet-lixi-tags">
                <span class="red">Tết đến · Rồng</span>
                <span class="blue">Xuân sang · Cành Mai</span>
                <span class="red">Tết đến · Cá Chép</span>
                <span class="blue">Xuân sang · Pháo Tết</span>
                <span class="red">Tết đến · Hoa Đào</span>
                <span class="blue">Xuân sang · Thần Tài</span>
              </div>
            </div>
            <div class="tet-lixi-preview cs-zoom" data-src="assets/tet-lixi-set.jpg" data-caption="Bộ 6 bao lì xì Bính Ngọ 2026 — Tết đến &amp; Xuân sang (LiXiFinal.pdf)">
              <img src="assets/tet-lixi-set.jpg" alt="6 Bao Lì Xì Bính Ngọ 2026" />
            </div>
          </div>

          <div>
            <h4 style="font-family:var(--font-display);color:var(--tet-crimson);margin-bottom:0.8rem">COLOR SYSTEM (CLICK TO COPY)</h4>
            <div class="palette-grid">
              <button class="palette-chip" data-hex="#ED1651"><div class="chip-color" style="background:#ED1651"></div><div class="chip-info"><strong>Tết Crimson</strong><span>#ED1651</span></div></button>
              <button class="palette-chip" data-hex="#034DA2"><div class="chip-color" style="background:#034DA2"></div><div class="chip-info"><strong>Royal Cobalt</strong><span>#034DA2</span></div></button>
              <button class="palette-chip" data-hex="#FFEEC2"><div class="chip-color" style="background:#FFEEC2"></div><div class="chip-info"><strong>Golden Cream</strong><span>#FFEEC2</span></div></button>
              <button class="palette-chip" data-hex="#B81749"><div class="chip-color" style="background:#B81749"></div><div class="chip-info"><strong>Deep Wine</strong><span>#B81749</span></div></button>
              <button class="palette-chip" data-hex="#192FA7"><div class="chip-color" style="background:#192FA7"></div><div class="chip-info"><strong>Cloud Indigo</strong><span>#192FA7</span></div></button>
            </div>
          </div>

          <div>
            <h4 style="font-family:var(--font-display);color:var(--tet-crimson);margin-bottom:0.8rem">${currentLang === 'vi' ? 'MOCKUP LỊCH ĐỂ BÀN, TREO TƯỜNG &amp; BÌA CHÍNH' : 'DESK, WALL MOCKUPS &amp; COVER ARTWORK'}</h4>
            <div class="cs-gallery">
              <figure class="cs-img-card cs-zoom" data-src="assets/tet-mock-desk.jpg" data-caption="Mockup lịch để bàn đôi — Bìa Bính Ngọ 2026 &amp; trang lịch Hoa Đào"><img src="assets/tet-mock-desk.jpg" alt="Dual Desk Calendar Mockup"/><figcaption>Desk Calendar Mockup</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/tet-mock-wall-cover.jpg" data-caption="Mockup lịch treo tường — Bìa Bính Ngọ 2026 Ngựa vàng"><img src="assets/tet-mock-wall-cover.jpg" alt="Wall Calendar Cover Mockup"/><figcaption>Wall Calendar · Cover</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/tet-mock-wall-spread.jpg" data-caption="Mockup lịch treo tường — Trang đôi Tháng 05 Lì Xì &amp; Tháng 06 Rồng"><img src="assets/tet-mock-wall-spread.jpg" alt="Wall Calendar Spread Mockup"/><figcaption>Wall Calendar · T05–T06</figcaption></figure>
              <figure class="cs-img-card cs-zoom" data-src="assets/tet-mock-dragon.jpg" data-caption="Lịch để bàn — Cận cảnh Tháng 06 Rồng"><img src="assets/tet-mock-dragon.jpg" alt="Dragon Month Desk Mockup"/><figcaption>Desk Close-up · Rồng</figcaption></figure>
              <figure class="cs-img-card cs-zoom contain-img" data-src="assets/tet-cover-desk.jpg" data-caption="Bản thiết kế phẳng — Bìa lịch để bàn Bính Ngọ 2026"><img src="assets/tet-cover-desk.jpg" alt="Desk Cover Flat"/><figcaption>Artwork · Bìa để bàn</figcaption></figure>
              <figure class="cs-img-card cs-zoom contain-img" data-src="assets/tet-cover-wall.jpg" data-caption="Bản thiết kế phẳng — Bìa lịch treo tường Bính Ngọ 2026"><img src="assets/tet-cover-wall.jpg" alt="Wall Cover Flat"/><figcaption>Artwork · Bìa treo tường</figcaption></figure>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="cs-hero pq">
        <div class="cs-hero-inner">
          <div class="cs-eyebrow">03 · BRAND IDENTITY · TEAM PROJECT</div>
          <h2 class="cs-title">PEAKQUEST</h2>
          <p class="cs-quote">“To guide adventurers into wild mountain and forest trails through safe, well-crafted expeditions that spark genuine connection, resilience, and respect for nature.”</p>
        </div>
      </div>
      <div class="cs-body">
        <div class="pq-parallax-banner" id="pqBanner">
          <svg class="pq-layer" data-speed="0.03" viewBox="0 0 1200 180" preserveAspectRatio="none" style="height:145px">
            <path d="M0,120 Q150,40 320,95 T680,75 T1040,100 T1200,60 L1200,180 L0,180 Z" fill="#58a591" opacity="0.7"/>
          </svg>
          <svg class="pq-layer" data-speed="0.06" viewBox="0 0 1200 180" preserveAspectRatio="none" style="height:115px">
            <path d="M0,95 L40,70 L80,100 L140,45 L200,105 L270,55 L340,100 L420,40 L510,95 L590,50 L670,100 L760,42 L850,92 L940,48 L1030,96 L1120,52 L1200,90 L1200,180 L0,180 Z" fill="#367f6e"/>
          </svg>
          <svg class="pq-layer" data-speed="0.1" viewBox="0 0 1200 180" preserveAspectRatio="none" style="height:78px">
            <path d="M0,80 L30,45 L55,80 L85,35 L110,80 L145,50 L175,85 L220,30 L260,82 L310,48 L360,85 L410,32 L460,80 L520,44 L570,82 L630,28 L690,82 L750,42 L810,85 L870,30 L930,82 L990,46 L1050,80 L1110,34 L1170,82 L1200,60 L1200,180 L0,180 Z" fill="#0e362c"/>
          </svg>
          <div class="pq-title-overlay"><span>PEAK QUES</span><span class="pq-t-arrow">┳▸</span></div>
        </div>

        <div class="cs-meta-grid">
          <div class="cs-meta-box green">
            <h4>Introduction</h4>
            <p>PEAKQUEST is an adventure travel brand specializing in guided mountain and forest trekking tours for explorers seeking untamed trails.</p>
          </div>
          <div class="cs-meta-box green">
            <h4>Brief</h4>
            <p>Expressive display typography and layered forest-ridge silhouettes paired with an orange trail-sign T convey direction, stamina, and discovery.</p>
          </div>
          <div class="cs-meta-box green">
            <h4>Role</h4>
            <p><strong>Team Project</strong> · Design Core<br/>Deliverables: Identity, Poster, Brochure, Stationery &amp; Merch.</p>
          </div>
        </div>

        <div>
          <h4 style="font-family:var(--font-display);color:var(--pq-deep);margin-bottom:0.8rem">COLOR SYSTEM (CLICK TO COPY)</h4>
          <div class="palette-grid">
            <button class="palette-chip" data-hex="#f4ebde"><div class="chip-color" style="background:#f4ebde"></div><div class="chip-info"><strong>Trail Parchment</strong><span>#f4ebde</span></div></button>
            <button class="palette-chip" data-hex="#0e362c"><div class="chip-color" style="background:#0e362c"></div><div class="chip-info"><strong>Deep Canopy</strong><span>#0e362c</span></div></button>
            <button class="palette-chip" data-hex="#367f6e"><div class="chip-color" style="background:#367f6e"></div><div class="chip-info"><strong>Ridge Spruce</strong><span>#367f6e</span></div></button>
            <button class="palette-chip" data-hex="#58a591"><div class="chip-color" style="background:#58a591"></div><div class="chip-info"><strong>Valley Sage</strong><span>#58a591</span></div></button>
            <button class="palette-chip" data-hex="#E88130"><div class="chip-color" style="background:#E88130"></div><div class="chip-info"><strong>Trail Sign Orange</strong><span>#E88130</span></div></button>
          </div>
        </div>

        <div>
          <h4 style="font-family:var(--font-display);color:var(--pq-deep);margin-bottom:0.8rem">BRAND DELIVERABLES</h4>
          <div class="cs-gallery">
            <figure class="cs-img-card cs-zoom" data-src="assets/peakquest-poster.jpg" data-caption="PEAKQUEST — Hike and Connect Poster"><img src="assets/peakquest-poster.jpg" alt="Poster"/><figcaption>Event Poster</figcaption></figure>
            <figure class="cs-img-card cs-zoom" data-src="assets/peakquest-brochure.jpg" data-caption="PEAKQUEST — Tri-fold Brochure"><img src="assets/peakquest-brochure.jpg" alt="Brochure"/><figcaption>Tri-fold Brochure</figcaption></figure>
            <figure class="cs-img-card cs-zoom" data-src="assets/peakquest-cards.jpg" data-caption="PEAKQUEST — Business Cards"><img src="assets/peakquest-cards.jpg" alt="Business Cards"/><figcaption>Business Cards</figcaption></figure>
            <figure class="cs-img-card cs-zoom" data-src="assets/peakquest-lanyard.jpg" data-caption="PEAKQUEST — Staff Lanyard / ID"><img src="assets/peakquest-lanyard.jpg" alt="Lanyard"/><figcaption>Staff Lanyard</figcaption></figure>
            <figure class="cs-img-card cs-zoom" data-src="assets/peakquest-folder.jpg" data-caption="PEAKQUEST — Presentation Folder"><img src="assets/peakquest-folder.jpg" alt="Folder"/><figcaption>Presentation Folder</figcaption></figure>
            <figure class="cs-img-card cs-zoom" data-src="assets/peakquest-tshirt.jpg" data-caption="PEAKQUEST — Branded T-shirt"><img src="assets/peakquest-tshirt.jpg" alt="T-shirt"/><figcaption>Branded Apparel</figcaption></figure>
          </div>
        </div>
      </div>
    `;
  }

  function startSmokeCanvas() {
    const canvas = document.getElementById('smokeCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const puffs = Array.from({ length: 26 }, () => ({
      x: canvas.width * (0.72 + (Math.random() - 0.5) * 0.25),
      y: canvas.height + Math.random() * 160,
      r: 10 + Math.random() * 24,
      vy: 0.45 + Math.random() * 0.65,
      sway: Math.random() * Math.PI * 2,
      alpha: 0.14 + Math.random() * 0.16
    }));
    const loop = () => {
      if (!modal.classList.contains('open')) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!motionPaused) {
        puffs.forEach((p) => {
          p.y -= p.vy;
          p.sway += 0.025;
          p.x += Math.sin(p.sway) * 0.65;
          p.r += 0.08;
          const fade = Math.max(0, (p.y / canvas.height) * p.alpha);
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          grad.addColorStop(0, `rgba(255,255,255,${fade})`);
          grad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          if (p.y < -40) {
            p.y = canvas.height + 20;
            p.x = canvas.width * (0.72 + (Math.random() - 0.5) * 0.25);
            p.r = 10 + Math.random() * 20;
          }
        });
      }
      smokeRaf = requestAnimationFrame(loop);
    };
    loop();
  }

  function startAgarCanvas() {
    const canvas = document.getElementById('agarSmokeCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const wisps = Array.from({ length: 22 }, () => ({
      x: canvas.width * (0.62 + (Math.random() - 0.5) * 0.48),
      y: canvas.height + Math.random() * 140,
      r: 12 + Math.random() * 26,
      vy: 0.35 + Math.random() * 0.55,
      sway: Math.random() * Math.PI * 2,
      alpha: 0.1 + Math.random() * 0.14
    }));
    const motes = Array.from({ length: 18 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.4 + Math.random() * 2.2,
      vy: 0.15 + Math.random() * 0.25,
      sway: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.4
    }));
    const loop = () => {
      if (!modal.classList.contains('open')) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!motionPaused) {
        wisps.forEach((p) => {
          p.y -= p.vy;
          p.sway += 0.02;
          p.x += Math.sin(p.sway) * 0.7;
          p.r += 0.06;
          const fade = Math.max(0, (p.y / canvas.height) * p.alpha);
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          grad.addColorStop(0, `rgba(245, 224, 192, ${fade})`);
          grad.addColorStop(1, 'rgba(226, 155, 71, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          if (p.y < -40) {
            p.y = canvas.height + 24;
            p.x = canvas.width * (0.62 + (Math.random() - 0.5) * 0.48);
            p.r = 12 + Math.random() * 22;
          }
        });
        motes.forEach((m) => {
          m.y -= m.vy;
          m.sway += 0.03;
          m.x += Math.sin(m.sway) * 0.35;
          ctx.fillStyle = `rgba(255, 219, 158, ${m.alpha})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
          if (m.y < -10) {
            m.y = canvas.height + 10;
            m.x = Math.random() * canvas.width;
          }
        });
      }
      agarRaf = requestAnimationFrame(loop);
    };
    loop();
  }

  function startIsoCanvas() {
    const canvas = document.getElementById('isoGridCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    let t = 0;
    const motes = Array.from({ length: 16 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.5 + Math.random() * 2.3,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.15 - Math.random() * 0.2,
      a: 0.25 + Math.random() * 0.45
    }));
    const loop = () => {
      if (!modal.classList.contains('open')) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const stepX = 56;
      const stepY = 32;
      ctx.strokeStyle = 'rgba(232, 125, 13, 0.14)';
      ctx.lineWidth = 1;
      const shift = motionPaused ? 0 : (t * 0.18) % stepX;
      for (let x = -canvas.height * 2; x < canvas.width + canvas.height * 2; x += stepX) {
        ctx.beginPath();
        ctx.moveTo(x + shift, 0);
        ctx.lineTo(x + shift + canvas.height * (stepX / stepY), canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x - shift, 0);
        ctx.lineTo(x - shift - canvas.height * (stepX / stepY), canvas.height);
        ctx.stroke();
      }
      if (!motionPaused) {
        t += 1;
        motes.forEach((m) => {
          m.x += m.vx;
          m.y += m.vy;
          ctx.fillStyle = `rgba(255, 198, 128, ${m.a})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
          if (m.y < -8) { m.y = canvas.height + 8; m.x = Math.random() * canvas.width; }
        });
      }
      isoRaf = requestAnimationFrame(loop);
    };
    loop();
  }

  function startPawCanvas() {
    const canvas = document.getElementById('pawCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const paws = Array.from({ length: 14 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      s: 9 + Math.random() * 10,
      vy: 0.35 + Math.random() * 0.45,
      rot: (Math.random() - 0.5) * 0.8,
      sway: Math.random() * Math.PI * 2,
      a: 0.16 + Math.random() * 0.2,
      color: i % 2 === 0 ? '255,255,255' : '255,218,62'
    }));
    const drawPaw = (x, y, s, rot, col, a) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = `rgba(${col},${a})`;
      ctx.beginPath();
      ctx.ellipse(0, s * 0.3, s * 0.55, s * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      [[-0.55, -0.25], [-0.2, -0.58], [0.22, -0.58], [0.56, -0.22]].forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.ellipse(dx * s, dy * s, s * 0.2, s * 0.26, 0, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    };
    const loop = () => {
      if (!modal.classList.contains('open')) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!motionPaused) {
        paws.forEach((p) => {
          p.y -= p.vy;
          p.sway += 0.025;
          p.x += Math.sin(p.sway) * 0.45;
          drawPaw(p.x, p.y, p.s, p.rot, p.color, p.a);
          if (p.y < -30) { p.y = canvas.height + 24; p.x = Math.random() * canvas.width; }
        });
      }
      pawRaf = requestAnimationFrame(loop);
    };
    loop();
  }

  function startTetCanvas() {
    const canvas = document.getElementById('tetCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const flakes = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      s: 4 + Math.random() * 6,
      vy: 0.35 + Math.random() * 0.5,
      sway: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI,
      kind: i % 3
    }));
    const loop = () => {
      if (!modal.classList.contains('open')) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!motionPaused) {
        flakes.forEach((f) => {
          f.y -= f.vy;
          f.sway += 0.024;
          f.x += Math.sin(f.sway) * 0.6;
          f.rot += 0.015;
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot);
          if (f.kind === 0) {
            ctx.fillStyle = 'rgba(255, 238, 194, 0.55)';
            ctx.fillRect(-f.s * 0.5, -f.s * 0.5, f.s, f.s);
          } else if (f.kind === 1) {
            ctx.fillStyle = 'rgba(255, 204, 218, 0.5)';
            ctx.beginPath();
            ctx.ellipse(0, 0, f.s * 0.75, f.s * 0.42, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.strokeStyle = 'rgba(255, 238, 194, 0.42)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(0, 0, f.s * 0.55, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
          if (f.y < -18) { f.y = canvas.height + 16; f.x = Math.random() * canvas.width; }
        });
      }
      tetRaf = requestAnimationFrame(loop);
    };
    loop();
  }

  function wireCaseStudyInteractions(id) {
    // Palette copy chips
    modalContent.querySelectorAll('.palette-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const hex = chip.dataset.hex;
        navigator.clipboard?.writeText(hex).catch(() => {});
        const r = chip.getBoundingClientRect();
        spawnSparkles(r.left + r.width / 2, r.top + r.height / 2, 8);
        showToast((currentLang === 'vi' ? 'Đã sao chép mã màu: ' : 'Copied color: ') + hex);
      });
    });

    // Zoomable case images
    modalContent.querySelectorAll('.cs-zoom').forEach((fig) => {
      fig.addEventListener('click', () => openLightbox([{ src: fig.dataset.src, caption: fig.dataset.caption }], 0));
    });

    // ODYSEEIA Morph slider
    if (id === 'odyseeia') {
      const range = document.getElementById('morphRange');
      const overlay = document.getElementById('morphOverlay');
      const handle = document.getElementById('morphHandle');
      range?.addEventListener('input', () => {
        const v = range.value;
        overlay.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
        handle.style.left = `${v}%`;
      });
    }

    // DANA smoke + animated comic reader
    if (id === 'dana') {
      startSmokeCanvas();
      let idx = 0;
      let playing = true;
      const img = document.getElementById('comicImg');
      const num = document.getElementById('comicNum');
      const cap = document.getElementById('comicCaption');
      const dots = document.querySelectorAll('#comicDots .comic-dot');
      const playBtn = document.getElementById('comicPlay');

      const showPanel = (n) => {
        idx = (n + COMIC_PANELS.length) % COMIC_PANELS.length;
        const p = COMIC_PANELS[idx];
        img.style.animation = 'none';
        void img.offsetWidth;
        img.style.animation = '';
        img.src = p.img;
        num.textContent = p.num;
        cap.textContent = currentLang === 'vi' ? p.captionVi : p.captionEn;
        dots.forEach((d, i) => d.classList.toggle('active', i === idx));
      };
      const resetAuto = () => {
        clearInterval(comicTimer);
        if (playing) comicTimer = setInterval(() => showPanel(idx + 1), 3200);
      };
      document.getElementById('comicPrev')?.addEventListener('click', () => { showPanel(idx - 1); resetAuto(); });
      document.getElementById('comicNext')?.addEventListener('click', () => { showPanel(idx + 1); resetAuto(); });
      dots.forEach((d) => d.addEventListener('click', () => { showPanel(parseInt(d.dataset.i, 10)); resetAuto(); }));
      playBtn?.addEventListener('click', () => {
        playing = !playing;
        playBtn.textContent = playing ? '⏸ Auto' : '▶ Auto';
        playBtn.classList.toggle('active', playing);
        resetAuto();
      });
      resetAuto();
    }

    // PEAKQUEST parallax forest banner
    if (id === 'peakquest') {
      const banner = document.getElementById('pqBanner');
      const layers = banner?.querySelectorAll('.pq-layer') || [];
      banner?.addEventListener('mousemove', (e) => {
        if (motionPaused) return;
        const r = banner.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        layers.forEach((l) => {
          const sp = parseFloat(l.dataset.speed || '0.04');
          l.style.transform = `translateX(${nx * sp * 320}px)`;
        });
      });
    }

    // DANA ELITE MUSEUM interactive exhibition wall + 3-stage tabs
    if (id === 'museum') {
      startAgarCanvas();
      let idx = 0;
      let playing = true;
      const img = document.getElementById('exImg');
      const num = document.getElementById('exNum');
      const tone = document.getElementById('exTone');
      const title = document.getElementById('exTitle');
      const sub = document.getElementById('exSub');
      const desc = document.getElementById('exDesc');
      const tags = document.getElementById('exTags');
      const thumbs = document.querySelectorAll('#exRail .exhibit-thumb');
      const playBtn = document.getElementById('exPlay');

      const showPanel = (n) => {
        idx = (n + MUSEUM_PANELS.length) % MUSEUM_PANELS.length;
        const p = MUSEUM_PANELS[idx];
        img.style.animation = 'none';
        void img.offsetWidth;
        img.style.animation = '';
        img.src = p.img;
        img.alt = p.titleVi;
        num.textContent = p.num;
        tone.textContent = currentLang === 'vi' ? p.toneVi : p.toneEn;
        title.textContent = p.titleVi;
        sub.textContent = p.subEn;
        desc.innerHTML = currentLang === 'vi' ? p.descVi : p.descEn;
        tags.innerHTML = p.tags.map((t) => `<span>${t}</span>`).join('');
        thumbs.forEach((th, i) => th.classList.toggle('active', i === idx));
      };
      const resetAuto = () => {
        clearInterval(agarTimer);
        if (playing) agarTimer = setInterval(() => showPanel(idx + 1), 4200);
      };
      const openAllPanelsLightbox = () => {
        const items = MUSEUM_PANELS.map((p) => ({
          src: p.img,
          caption: `${p.num} · ${p.titleVi} — ${p.subEn}`
        }));
        openLightbox(items, idx);
      };

      document.getElementById('exPrev')?.addEventListener('click', () => { showPanel(idx - 1); resetAuto(); });
      document.getElementById('exNext')?.addEventListener('click', () => { showPanel(idx + 1); resetAuto(); });
      document.getElementById('exFrame')?.addEventListener('click', openAllPanelsLightbox);
      document.getElementById('exZoomBtn')?.addEventListener('click', openAllPanelsLightbox);
      thumbs.forEach((th) => th.addEventListener('click', () => { showPanel(parseInt(th.dataset.i, 10)); resetAuto(); }));
      playBtn?.addEventListener('click', () => {
        playing = !playing;
        playBtn.textContent = playing ? '⏸ Auto' : '▶ Auto';
        playBtn.classList.toggle('active', playing);
        resetAuto();
      });
      resetAuto();

      const stageTabs = document.querySelectorAll('#agarStageTabs .agar-stage-tab');
      const stageDesc = document.getElementById('agarStageDesc');
      const stageNote = document.getElementById('agarStageNote');
      stageTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          const si = parseInt(tab.dataset.stage, 10);
          const s = AGAR_STAGES[si];
          stageTabs.forEach((t, i) => t.classList.toggle('active', i === si));
          stageDesc.textContent = currentLang === 'vi' ? s.descVi : s.descEn;
          stageNote.textContent = currentLang === 'vi' ? s.noteVi : s.noteEn;
        });
      });
    }

    // ISOMETRIC KITCHEN (BLENDER 3D) camera switcher, tilt & hotspot inspector
    if (id === 'iso') {
      startIsoCanvas();
      let viewIdx = 0;
      const stage = document.getElementById('isoStage');
      const img = document.getElementById('isoImg');
      const hud = document.getElementById('isoHud');
      const hsLayer = document.getElementById('isoHotspots');
      const viewKicker = document.getElementById('isoViewKicker');
      const viewTitle = document.getElementById('isoViewTitle');
      const viewDesc = document.getElementById('isoViewDesc');
      const viewTabs = document.querySelectorAll('#isoViewTabs .iso-vp-tab');
      const hsNum = document.getElementById('isoHsNum');
      const hsTitle = document.getElementById('isoHsTitle');
      const hsDesc = document.getElementById('isoHsDesc');
      const hsPins = document.querySelectorAll('#isoHotspots .iso-pin');
      const hsChips = document.querySelectorAll('#isoHsList .iso-hs-chip');

      const setView = (i) => {
        viewIdx = (i + ISO_VIEWS.length) % ISO_VIEWS.length;
        const v = ISO_VIEWS[viewIdx];
        img.style.animation = 'none';
        void img.offsetWidth;
        img.style.animation = '';
        img.src = v.img;
        img.alt = v.titleEn;
        hud.textContent = v.hud;
        viewKicker.textContent = v.hud;
        viewTitle.textContent = currentLang === 'vi' ? v.titleVi : v.titleEn;
        viewDesc.textContent = currentLang === 'vi' ? v.descVi : v.descEn;
        viewTabs.forEach((b, bi) => b.classList.toggle('active', bi === viewIdx));
        if (hsLayer) hsLayer.style.display = viewIdx === 0 ? '' : 'none';
      };

      const setHotspot = (i) => {
        const h = ISO_HOTSPOTS[i];
        hsNum.textContent = h.num;
        hsTitle.textContent = currentLang === 'vi' ? h.titleVi : h.titleEn;
        hsDesc.textContent = currentLang === 'vi' ? h.descVi : h.descEn;
        hsPins.forEach((p, pi) => p.classList.toggle('active', pi === i));
        hsChips.forEach((c, ci) => c.classList.toggle('active', ci === i));
        if (viewIdx !== 0) setView(0);
      };

      const openRendersLightbox = () => {
        const items = ISO_VIEWS.map((v) => ({
          src: v.img,
          caption: `Isometric Kitchen — ${currentLang === 'vi' ? v.titleVi : v.titleEn} (${v.hud})`
        }));
        openLightbox(items, viewIdx);
      };

      viewTabs.forEach((b) => b.addEventListener('click', () => setView(parseInt(b.dataset.view, 10))));
      hsPins.forEach((p) => p.addEventListener('click', (e) => { e.stopPropagation(); setHotspot(parseInt(p.dataset.hs, 10)); }));
      hsChips.forEach((c) => c.addEventListener('click', () => setHotspot(parseInt(c.dataset.hs, 10))));
      img?.addEventListener('click', openRendersLightbox);
      document.getElementById('isoZoomBtn')?.addEventListener('click', openRendersLightbox);

      stage?.addEventListener('mousemove', (e) => {
        if (motionPaused || window.innerWidth < 960) return;
        const r = stage.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        stage.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 5}deg)`;
      });
      stage?.addEventListener('mouseleave', () => {
        if (stage) stage.style.transform = '';
      });
    }

    // PAWPAL interactive 4-flavor pate can switcher
    if (id === 'pawpal') {
      startPawCanvas();
      let fIdx = 0;
      let autoOn = true;
      const shelf = document.getElementById('pawShelf');
      const canImg = document.getElementById('pawCanImg');
      const card = document.getElementById('pawFlavorCard');
      const kicker = document.getElementById('pawFlavorKicker');
      const name = document.getElementById('pawFlavorName');
      const desc = document.getElementById('pawFlavorDesc');
      const specs = document.getElementById('pawFlavorSpecs');
      const btns = modalContent.querySelectorAll('.paw-flavor-btn');
      const autoBtn = document.getElementById('pawAuto');

      const showFlavor = (i) => {
        fIdx = (i + PAWPAL_FLAVORS.length) % PAWPAL_FLAVORS.length;
        const f = PAWPAL_FLAVORS[fIdx];
        canImg.style.animation = 'none';
        void canImg.offsetWidth;
        canImg.style.animation = '';
        canImg.src = f.img;
        canImg.alt = `PAWPAL ${f.nameVi}`;
        shelf.style.background = f.bg;
        shelf.style.borderColor = f.accent;
        card.style.borderLeftColor = f.accent;
        kicker.textContent = currentLang === 'vi' ? f.catVi : f.catEn;
        name.textContent = currentLang === 'vi' ? f.nameVi : f.nameEn;
        desc.textContent = currentLang === 'vi' ? f.descVi : f.descEn;
        specs.innerHTML = f.specs.map((s) => `<span>${s}</span>`).join('');
        btns.forEach((b, bi) => b.classList.toggle('active', bi === fIdx));
      };
      const resetAuto = () => {
        clearInterval(pawTimer);
        if (autoOn) pawTimer = setInterval(() => showFlavor(fIdx + 1), 3400);
      };
      const openAllCans = () => {
        const items = PAWPAL_FLAVORS.map((f) => ({
          src: f.img,
          caption: `PAWPAL Pate 150g — ${currentLang === 'vi' ? f.nameVi : f.nameEn} (${currentLang === 'vi' ? f.catVi : f.catEn})`
        }));
        openLightbox(items, fIdx);
      };

      btns.forEach((b) => b.addEventListener('click', () => { showFlavor(parseInt(b.dataset.flavor, 10)); resetAuto(); }));
      autoBtn?.addEventListener('click', () => {
        autoOn = !autoOn;
        autoBtn.textContent = autoOn ? '⏸ Auto' : '▶ Auto';
        resetAuto();
      });
      document.getElementById('pawCanStage')?.addEventListener('click', openAllCans);
      document.getElementById('pawZoomBtn')?.addEventListener('click', openAllCans);
      resetAuto();
    }

    // TET 2026 interactive 12-month calendar flipper
    if (id === 'tet') {
      startTetCanvas();
      let mIdx = 0;
      let autoOn = true;
      const viewer = document.getElementById('tetViewer');
      const img = document.getElementById('tetImg');
      const num = document.getElementById('tetNum');
      const tone = document.getElementById('tetTone');
      const title = document.getElementById('tetTitle');
      const sub = document.getElementById('tetSub');
      const desc = document.getElementById('tetDesc');
      const pills = modalContent.querySelectorAll('#tetMonthGrid .tet-month-pill');
      const autoBtn = document.getElementById('tetAuto');

      const showMonth = (i) => {
        mIdx = (i + TET_MONTHS.length) % TET_MONTHS.length;
        const t = TET_MONTHS[mIdx];
        img.style.animation = 'none';
        void img.offsetWidth;
        img.style.animation = '';
        img.src = t.img;
        img.alt = `Tháng ${t.m} — ${t.nameVi}`;
        viewer.classList.toggle('crimson-mode', t.theme === 'crimson');
        num.textContent = `THÁNG ${t.m} / 12`;
        tone.textContent = t.theme === 'crimson' ? 'Crimson · #ED1651' : 'Cobalt · #034DA2';
        title.textContent = t.nameVi;
        sub.textContent = t.en;
        desc.innerHTML = currentLang === 'vi' ? t.descVi : t.descEn;
        pills.forEach((p, pi) => p.classList.toggle('active', pi === mIdx));
      };
      const resetAuto = () => {
        clearInterval(tetTimer);
        if (autoOn) tetTimer = setInterval(() => showMonth(mIdx + 1), 3800);
      };
      const openAllMonths = () => {
        const items = TET_MONTHS.map((t) => ({
          src: t.img,
          caption: `Bính Ngọ 2026 — Tháng ${t.m}: ${t.nameVi} (${t.en})`
        }));
        openLightbox(items, mIdx);
      };

      document.getElementById('tetPrev')?.addEventListener('click', () => { showMonth(mIdx - 1); resetAuto(); });
      document.getElementById('tetNext')?.addEventListener('click', () => { showMonth(mIdx + 1); resetAuto(); });
      document.getElementById('tetFrame')?.addEventListener('click', openAllMonths);
      document.getElementById('tetZoomBtn')?.addEventListener('click', openAllMonths);
      pills.forEach((p) => p.addEventListener('click', () => { showMonth(parseInt(p.dataset.m, 10)); resetAuto(); }));
      autoBtn?.addEventListener('click', () => {
        autoOn = !autoOn;
        autoBtn.textContent = autoOn ? '⏸ Auto' : '▶ Auto';
        autoBtn.classList.toggle('active', autoOn);
        resetAuto();
      });
      resetAuto();
    }
  }

  function openCaseStudy(id) {
    clearInterval(comicTimer);
    clearInterval(agarTimer);
    clearInterval(pawTimer);
    clearInterval(tetTimer);
    if (smokeRaf) cancelAnimationFrame(smokeRaf);
    if (agarRaf) cancelAnimationFrame(agarRaf);
    if (isoRaf) cancelAnimationFrame(isoRaf);
    if (pawRaf) cancelAnimationFrame(pawRaf);
    if (tetRaf) cancelAnimationFrame(tetRaf);
    modalContent.innerHTML = buildCaseHTML(id);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal-panel').scrollTop = 0;
    wireCaseStudyInteractions(id);
  }
  function closeCaseStudy() {
    clearInterval(comicTimer);
    clearInterval(agarTimer);
    clearInterval(pawTimer);
    clearInterval(tetTimer);
    if (smokeRaf) cancelAnimationFrame(smokeRaf);
    if (agarRaf) cancelAnimationFrame(agarRaf);
    if (isoRaf) cancelAnimationFrame(isoRaf);
    if (pawRaf) cancelAnimationFrame(pawRaf);
    if (tetRaf) cancelAnimationFrame(tetRaf);
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.open-case-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openCaseStudy(btn.dataset.project);
    });
  });
  projectCards.forEach((card) => {
    card.addEventListener('click', () => openCaseStudy(card.dataset.project));
  });
  modalClose.addEventListener('click', closeCaseStudy);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeCaseStudy(); });

  // ===== LIGHTBOX =====
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  let lbItems = [];
  let lbIdx = 0;

  function renderLightbox() {
    const item = lbItems[lbIdx];
    lbImg.style.animation = 'none';
    void lbImg.offsetWidth;
    lbImg.style.animation = '';
    lbImg.src = item.src;
    lbCaption.textContent = item.caption || '';
  }
  function openLightbox(items, startIdx = 0) {
    lbItems = items;
    lbIdx = startIdx;
    renderLightbox();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  const galleryTriggers = Array.from(document.querySelectorAll('.lightbox-trigger'));
  galleryTriggers.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      const unique = [];
      const seen = new Set();
      galleryTriggers.forEach((g) => {
        if (!seen.has(g.dataset.src)) {
          seen.add(g.dataset.src);
          unique.push({ src: g.dataset.src, caption: g.dataset.caption });
        }
      });
      const targetIdx = unique.findIndex((u) => u.src === btn.dataset.src);
      openLightbox(unique, Math.max(0, targetIdx));
    });
  });
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => {
    lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length;
    renderLightbox();
  });
  document.getElementById('lbNext').addEventListener('click', () => {
    lbIdx = (lbIdx + 1) % lbItems.length;
    renderLightbox();
  });
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  // Keyboard nav
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('open')) closeLightbox();
      else if (modal.classList.contains('open')) closeCaseStudy();
    } else if (lightbox.classList.contains('open')) {
      if (e.key === 'ArrowRight') { lbIdx = (lbIdx + 1) % lbItems.length; renderLightbox(); }
      if (e.key === 'ArrowLeft') { lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length; renderLightbox(); }
    }
  });
})();
