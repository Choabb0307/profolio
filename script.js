// ===================================================
// YOU CHEN HUANG — PROFOLIO
// ===================================================

// ---------- 作品資料 ----------
const WORKS = [
  {
    tagline: "First-Person Shooter / Level Design",
    name: "Trash Shooter",
    trigger: "扣下扳機觸發",
    desc: "第一人稱垃圾射擊遊戲關卡。場景以泛黃的監視器濾鏡與故障般的色散效果包裹，玩家在狹窄的儲藏空間裡，朝著一個個垃圾桶開火。比起射擊的爽快，我更想試的是「壓迫感的空間節奏」——光源全部集中在天花板的單一裂縫，逼著玩家在昏暗中辨認目標。",
    specs: ["Unity", "Level Design", "Lighting"],
    images: ["assets/trash01.jpg", "assets/trash02.jpg", "assets/trash03.jpg"]
  },
  {
    tagline: "Sensor Installation / Sound Reaction",
    name: "動態感應鋁箔裝置",
    trigger: "偵測到移動",
    desc: "壓克力箱體裡懸著一片揉皺的鋁箔與塑膠膜，內建紅外線動態感測器。當有人靠近或經過，鋁箔會被機構收緊、發出乾燥而尖銳的摩擦聲響——像是一個會因為被注視而緊張起來的生物。我想測試的是「材質的聲音」能不能單獨成為一種情緒語言，不靠任何螢幕或燈光。",
    specs: ["Arduino", "PIR Sensor", "Servo Motor"],
    images: ["assets/foil01.jpg"]
  },
  {
    tagline: "Coin-Operated Companion",
    name: "幫你存錢",
    trigger: "投入硬幣",
    desc: "一台借用電子雞邏輯的投幣機。每投入一枚硬幣，2.4 吋螢幕裡的柴犬就會跳起來回應你；累積到一定金額，牠會戴上皇冠。但如果 15 秒內沒有再投幣，牠就會安靜趴下休息。我想觀察的是：當「存錢」這個理性行為，被包裝成「養一隻會等你回來的狗」，人會不會更願意投入？",
    specs: ["Arduino", "TFT LCD", "Coin Sensor", "Game Logic"],
    images: ["assets/shiba01.jpg", "assets/shiba02.jpg", "assets/shiba03.jpg", "assets/coin_sketch01.jpg", "assets/coin_sketch02.jpg"],
    sketchFrom: 3
  },
  {
    tagline: "Breath-Activated Mechanism",
    name: "吹氣膨脹系列",
    trigger: "朝裝置吹氣",
    desc: "一組以「呼吸」為輸入訊號的互動裝置系列。金屬箱體頂端開了一道窄縫，朝著縫隙吹氣，藏在裡頭的鋁箔氣囊會緩緩膨脹隆起，像一朵被喚醒的雲。沒有按鈕、沒有螢幕，唯一的介面是使用者自己的肺活量——這是整個系列裡我最喜歡的部分：互動的門檻被降到最原始的身體動作。",
    specs: ["氣動機構", "鋁箔複合材質", "PIR Sensor"],
    images: ["assets/blow01.jpg", "assets/blow02.jpg", "assets/showcase.jpg", "assets/blow_sketch01.jpg"],
    sketchFrom: 3
  },
  {
    tagline: "Water Pump Installation",
    name: "滴水裝置",
    trigger: "持續滴落",
    desc: "鋁擠型骨架撐起的水箱結構，讓水以固定節奏滴落，敲擊水面與底部的金屬網。這是一個關於「等待」的裝置——沒有使用者輸入，只有時間本身在推動水滴落下，形成規律但不完全可預期的聲響節奏。",
    specs: ["鋁擠型結構", "壓克力水箱", "Water Pump"],
    images: ["assets/drip01.jpg"]
  },
  {
    tagline: "Attention-Seeking Object",
    name: "求關注震動裝置",
    trigger: "有人靠近",
    desc: "外觀是一個沉默的白色方盒，但只要有人接近，內建的震動馬達就會啟動，讓整個盒子在桌面上微微顫抖——像是在說「看看我」。這件作品想討論的是「渴望被注意」這個情緒狀態，能不能被翻譯成一個沒有臉孔、沒有聲音、只靠物理震動表達的物件。",
    specs: ["Arduino", "Vibration Motor", "PIR Sensor"],
    images: ["assets/vibrate01.jpg"]
  },
  {
    tagline: "Water Pump Installation — V2",
    name: "水聲機構（進化版）",
    trigger: "抽水循環啟動",
    desc: "「滴水裝置」的迭代版本。這次不再依賴重力滴落，而是用抽水馬達把水反覆打到一片金屬片上，製造出更明確、更具節奏感的水聲敲擊。整個機構藏在透明水箱與感測模組之間，從滴落的偶然，進化成可控制、可重複的聲音設計。",
    specs: ["抽水馬達", "金屬擊發片", "壓克力水箱", "Arduino"],
    images: ["assets/drip02.jpg", "assets/water_sketch01.jpg"],
    sketchFrom: 1
  }
];

// ---------- 渲染作品列表 ----------
const worksList = document.getElementById('worksList');

const DARK_WORKS = [0]; // index of works whose photos are visually under-lit

WORKS.forEach((work, idx) => {
  const item = document.createElement('article');
  item.className = 'work-item' + (idx % 2 === 1 ? ' reverse' : '');
  if (DARK_WORKS.includes(idx)) item.dataset.dark = "true";

  const slidesHTML = work.images.map((src, i) => {
    const isSketch = work.sketchFrom !== undefined && i >= work.sketchFrom;
    return `<div class="work-slide${isSketch ? ' is-sketch' : ''}">
      <img src="${src}" alt="${work.name} ${isSketch ? '過程草圖' : '作品照片'}" loading="lazy">
      ${isSketch ? '<span class="slide-tag">PROCESS</span>' : ''}
    </div>`;
  }).join('');

  const dotsHTML = work.images.length > 1
    ? `<div class="work-media-dots">${work.images.map((_, i) =>
        `<button class="work-dot${i === 0 ? ' active' : ''}" data-slide="${i}" aria-label="第 ${i+1} 張圖"></button>`
      ).join('')}</div>`
    : '';

  item.innerHTML = `
    <div class="work-media" data-work="${idx}">
      <span class="work-index">0${idx + 1} / 07</span>
      <span class="work-trigger">${work.trigger}</span>
      <div class="work-media-track">${slidesHTML}</div>
      ${dotsHTML}
    </div>
    <div class="work-body">
      <p class="work-tagline">${work.tagline}</p>
      <h3 class="work-name">${work.name}</h3>
      <p class="work-desc">${work.desc}</p>
      <div class="work-specs">${work.specs.map(s => `<span class="work-spec">${s}</span>`).join('')}</div>
    </div>
  `;
  worksList.appendChild(item);
});

// ---------- 作品圖片輪播 ----------
document.querySelectorAll('.work-media').forEach(media => {
  const track = media.querySelector('.work-media-track');
  const slides = media.querySelectorAll('.work-media-track img');
  const dots = media.querySelectorAll('.work-dot');
  let current = 0;

  function goTo(i){
    current = i;
    track.style.transform = `translateX(-${i * 100}%)`;
    dots.forEach((d, di) => d.classList.toggle('active', di === i));
  }

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      goTo(parseInt(dot.dataset.slide));
    });
  });

  // auto-advance on hover (gentle, optional)
  let autoTimer = null;
  if (slides.length > 1) {
    media.addEventListener('mouseenter', () => {
      autoTimer = setInterval(() => {
        goTo((current + 1) % slides.length);
      }, 1800);
    });
    media.addEventListener('mouseleave', () => {
      clearInterval(autoTimer);
    });
  }

  // click to open lightbox
  media.addEventListener('click', () => {
    openLightbox(slides[current].src, slides[current].alt);
  });
});

// ---------- Lightbox ----------
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, alt){
  lightboxImg.src = src;
  lightboxImg.alt = alt || '';
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox(){
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// ---------- Navbar: hide on scroll down, show on scroll up ----------
const navbar = document.getElementById('navbar');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const cur = window.scrollY;
  if (cur > lastScroll && cur > 140) {
    navbar.classList.add('hide');
  } else {
    navbar.classList.remove('hide');
  }
  lastScroll = cur;
}, { passive: true });

// ---------- Mobile nav toggle ----------
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.classList.toggle('active');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
  });
});

// ---------- Footer year ----------
document.getElementById('footerYear').textContent = `© ${new Date().getFullYear()}`;

// ---------- Scroll reveal ----------
const revealTargets = document.querySelectorAll('.work-item, .about-grid, .inspo-grid');
revealTargets.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach(el => observer.observe(el));
