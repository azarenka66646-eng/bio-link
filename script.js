
const CONFIG = {
  name: "KAYS VN🇻🇳",
  bio: "Creator · Designer · Developer. Chào mừng đến với không gian của mình.",
  status: "Online",
  timezone: "Asia/Ho_Chi_Minh",          
  song: "Thương Nhau Đến Thế – GIA HUY",           // hiển thị trên trình phát (file: Assets/music.mp3)
  defaultVolume: 0.5,
  bg: { blur: 6, overlay: 0.45 },        
  particles: 70,                         
  defaultTheme: "auto",                  

  // Nút tròn dưới phần giới thiệu
  socials: [
    { icon: "facebook", label: "Facebook", url: "https://facebook.com/", color: "#1877f2" },
    { icon: "tiktok",   label: "TikTok",   url: "https://tiktok.com/@",   color: "#ff2d55" },
    { icon: "youtube",  label: "YouTube",  url: "https://youtube.com/@",  color: "#ff0033" },
    { icon: "discord",  label: "Discord",  url: "https://discord.gg/",    color: "#5865f2" },
    { icon: "zalo",     label: "Zalo",     url: "https://zalo.me/",       color: "#0068ff" }
  ],

  // Danh sách liên kết
  links: [
    { icon: "facebook", title: "Facebook",  desc: "Theo dõi trang cá nhân",  url: "https://facebook.com/", color: "#1877f2", fx: "shine" },
    { icon: "tiktok",   title: "TikTok",    desc: "Video ngắn mỗi ngày",     url: "https://tiktok.com/@",   color: "#ff2d55", fx: "pulse" },
    { icon: "youtube",  title: "YouTube",   desc: "Kênh video chính",        url: "https://youtube.com/@",  color: "#ff0033", fx: "float" },
    { icon: "discord",  title: "Discord",   desc: "Tham gia cộng đồng",      url: "https://discord.gg/",    color: "#5865f2", fx: "wave"  },
    { icon: "zalo",     title: "Zalo",      desc: "Nhắn tin trực tiếp",      url: "https://zalo.me/",       color: "#0068ff", fx: "pulse" },
    { icon: "web",      title: "Website cá nhân", desc: "Portfolio & dự án", url: "https://example.com/",   color: "#8b5cf6", fx: "shine" }
  ]
};

/* Icons (inline SVG, không cần tải thêm) */
const ICONS = {
  facebook: '<svg viewBox="0 0 24 24"><path d="M14 8V6.500c0-.800.300-1 1.100-1H17V2h-2.700C11.600 2 10.500 3.600 10.500 6V8H8v3.500h2.500V22H14V11.500h2.800L17.300 8z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24"><path d="M16.500 3c.3 2.300 1.700 3.800 4 4v3.300c-1.500 0-2.900-.5-4-1.300v6.500a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.400a2.700 2.700 0 1 0 1.800 2.500V3z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24"><path d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z"/></svg>',
  discord: '<svg viewBox="0 0 24 24"><path d="M19.500 5.500A16 16 0 0 0 15.500 4l-.5 1a15 15 0 0 0-6 0L8.500 4a16 16 0 0 0-4 1.500C2 9.300 1.300 13 1.600 16.600A16 16 0 0 0 6.500 19l1-1.600c-.6-.2-1.100-.5-1.600-.9l.4-.3a11.500 11.500 0 0 0 9.400 0l.4.300c-.5.400-1 .700-1.600.9l1 1.600a16 16 0 0 0 4.900-2.400c.4-4.200-.7-7.900-2.900-11.100zM9 14.500c-.9 0-1.600-.8-1.600-1.800S8.100 11 9 11s1.600.8 1.600 1.800-.7 1.700-1.600 1.700zm6 0c-.9 0-1.600-.8-1.600-1.800s.7-1.700 1.600-1.700 1.600.8 1.600 1.800-.7 1.700-1.600 1.700z"/></svg>',
  zalo: '<svg viewBox="0 0 24 24"><text x="12" y="16" text-anchor="middle" font-size="9.500" font-weight="800" font-family="Arial,sans-serif">Zalo</text></svg>',
  web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>'
};
const ARROW = '<svg class="go" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};
const iconHTML = i => (i && /[\/.]/.test(i)) ? `<img src="${i}" alt="" loading="lazy">` : (ICONS[i] || ICONS.web);

function render() {
  document.title = `${CONFIG.name} | KAYS VN🇻🇳`;
  $("#name").textContent = CONFIG.name;
  $("#bio").textContent = CONFIG.bio;
  $("#statusText").textContent = CONFIG.status;
  $("#song").textContent = CONFIG.song;
  const root = document.documentElement.style;
  root.setProperty("--blur", CONFIG.bg.blur + "px");
  root.setProperty("--ov", CONFIG.bg.overlay);

  $("#socials").innerHTML = CONFIG.socials.map(s =>
    `<a class="mag" href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}" style="--c:${s.color || "var(--accent)"}">${iconHTML(s.icon)}</a>`).join("");

  $("#links").innerHTML = CONFIG.links.map(l =>
    `<a class="link glass tilt reveal fx-${l.fx || "shine"}" href="${l.url}" target="_blank" rel="noopener noreferrer" style="--c:${l.color || "var(--accent)"}">
      <span class="ic">${iconHTML(l.icon)}</span>
      <span class="tx"><b></b><small></small></span>${ARROW}</a>`).join("");
  $$("#links .link").forEach((a, i) => {  
    $("b", a).textContent = CONFIG.links[i].title;
    $("small", a).textContent = CONFIG.links[i].desc || "";
  });
}

function theme() {
  const saved = store.get("plb-theme", null);
  const pref = CONFIG.defaultTheme === "auto" ? (matchMedia("(prefers-color-scheme:light)").matches ? "light" : "dark") : CONFIG.defaultTheme;
  const set = t => { document.documentElement.dataset.theme = t; store.set("plb-theme", t); };
  set(saved || pref);
  $("#themeBtn").onclick = () => set(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
}

function clock() {
  const tf = new Intl.DateTimeFormat("vi-VN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: CONFIG.timezone });
  const df = new Intl.DateTimeFormat("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric", timeZone: CONFIG.timezone });
  const tick = () => { const d = new Date(); $("#clock").textContent = tf.format(d); $("#date").textContent = df.format(d); };
  tick(); setInterval(tick, 1000);
}

function accent() {
  const img = new Image();
  img.onload = () => {
    try {
      const c = document.createElement("canvas"), x = c.getContext("2d", { willReadFrequently: true });
      c.width = c.height = 24; x.drawImage(img, 0, 0, 24, 24);
      const d = x.getImageData(0, 0, 24, 24).data;
      let r = 0, g = 0, b = 0, w = 0;
      for (let i = 0; i < d.length; i += 4) {
        const mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]);
        const wt = (mx - mn) / 255 + .05;
        r += d[i] * wt; g += d[i + 1] * wt; b += d[i + 2] * wt; w += wt;
      }
      r /= w; g /= w; b /= w;
      const m = Math.max(r, g, b) || 1, k = 215 / m;
      const col = `rgb(${Math.min(255, r * k) | 0},${Math.min(255, g * k) | 0},${Math.min(255, b * k) | 0})`;
      document.documentElement.style.setProperty("--accent", col);
    } catch { /* file:// bị chặn đọc pixel → dùng màu mặc định */ }
  };
  img.src = "Assets/background.gif";
}

/* ---------- Music ---------- */
function music() {
  const a = new Audio(); a.src = "Assets/music.mp3"; a.loop = true; a.preload = "none";
  const dock = $(".dock"), vol = $("#vol");
  const v0 = parseFloat(store.get("plb-vol", CONFIG.defaultVolume));
  const setVol = v => { a.volume = v; vol.value = v; vol.style.setProperty("--v", v * 100 + "%"); store.set("plb-vol", v); };
  setVol(isNaN(v0) ? CONFIG.defaultVolume : v0);
  vol.oninput = () => setVol(+vol.value);
  $("#play").onclick = () => a.paused ? a.play().catch(() => { $("#song").textContent = "Không phát được – kiểm tra Assets/music.mp3"; }) : a.pause();
  a.onplay = () => dock.classList.add("on");
  a.onpause = () => dock.classList.remove("on");
  a.onerror = () => { $("#song").textContent = "Chưa có file Assets/music.mp3"; dock.classList.remove("on"); };
}

function particles() {
  const cv = $("#fx"), ctx = cv.getContext("2d"); let W, H, P = [], dpr = 1, run = true;
  const mouse = { x: .5, y: .5 };
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(CONFIG.particles, Math.round(W / (W < 700 ? 14 : 20)));
    P = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, z: Math.random() * .9 + .1, s: Math.random() * 1.8 + .6, p: Math.random() * 6.28 }));
  };
  addEventListener("pointermove", e => { mouse.x = e.clientX / innerWidth; mouse.y = e.clientY / innerHeight; }, { passive: true });
  addEventListener("resize", size);
  document.addEventListener("visibilitychange", () => { run = !document.hidden; if (run) loop(); });
  const loop = () => {
    if (!run) return;
    ctx.clearRect(0, 0, W, H);
    const col = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#7aa2ff";
    for (const p of P) {
      p.p += .01; p.y -= .18 * p.z + .05; p.x += Math.sin(p.p) * .25 * p.z + (mouse.x - .5) * .3 * p.z;
      if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
      if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
      const r = p.s * (.6 + p.z);
      ctx.globalAlpha = .25 + .55 * p.z;
      ctx.shadowColor = col; ctx.shadowBlur = 10 * p.z; ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill();
    }
    requestAnimationFrame(loop);
  };
  size(); if (!reduce) loop();
}

function interactions() {
  const lightEl = $("#light"), bg = $("#bg");
  let sy = 0, ox = 0, oy = 0;
  const parallax = () => { bg.style.transform = `translate3d(${ox}px,${oy - sy * .04}px,0) scale(1.02)`; };

  addEventListener("pointermove", e => {
    lightEl.style.setProperty("--lx", e.clientX + "px"); lightEl.style.setProperty("--ly", e.clientY + "px");
    ox = (.5 - e.clientX / innerWidth) * 24; oy = (.5 - e.clientY / innerHeight) * 24; parallax();
  }, { passive: true });
  addEventListener("scroll", () => { sy = scrollY; parallax(); }, { passive: true });
  addEventListener("deviceorientation", e => {   // nghiêng điện thoại (Android)
    if (e.gamma == null) return; ox = Math.max(-1, Math.min(1, e.gamma / 30)) * -18; oy = Math.max(-1, Math.min(1, (e.beta - 45) / 30)) * -18; parallax();
  }, { passive: true });

  $$(".tilt").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--px", x * 100 + "%"); el.style.setProperty("--py", y * 100 + "%");
      if (e.pointerType === "mouse") {
        const k = el.classList.contains("card") ? 5 : 7;
        el.style.setProperty("--rx", (.5 - y) * k + "deg"); el.style.setProperty("--ry", (x - .5) * k * 1.4 + "deg");
      }
    });
    el.addEventListener("pointerleave", () => { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); });
  });

  if (fine) $$(".mag").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .35}px,${(e.clientY - r.top - r.height / 2) * .35}px) scale(1.08)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });

  if (fine) {
    const c = $("#cur"), d = $("#curDot"); let x = 0, y = 0, tx = 0, ty = 0;
    addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; d.style.transform = `translate(${tx}px,${ty}px)`; }, { passive: true });
    (function f() { x += (tx - x) * .18; y += (ty - y) * .18; c.style.transform = `translate(${x}px,${y}px)`; requestAnimationFrame(f); })();
    document.addEventListener("pointerover", e => c.classList.toggle("hv", !!e.target.closest("a,button,input")));
  }

  addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse") return;
    const r = document.createElement("span"); r.className = "rip"; r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px";
    document.body.appendChild(r); setTimeout(() => r.remove(), 700);
    if (navigator.vibrate && e.target.closest("a,button")) navigator.vibrate(8);
  }, { passive: true });

  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) {
      const t = en.target; t.classList.add("in"); io.unobserve(t);
      setTimeout(() => { t.style.transitionDelay = ""; }, 1400);
    }
  }), { threshold: .12 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = Math.min(i, 8) * 90 + "ms"; io.observe(el); });
}

render(); theme(); clock(); accent(); music(); particles(); interactions();
const hide = () => setTimeout(() => $("#loader").classList.add("off"), 700);
const bgi = $("#bgImg");
(bgi.complete ? hide : () => { bgi.onload = bgi.onerror = hide; setTimeout(hide, 4000); })();
