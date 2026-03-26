export interface Template {
  id: string;
  name: string;
  description: string;
  tags: string[];
  html: string;
  css: string;
  js: string;
  json?: string;
  jsx?: string;
  python?: string;
}

export const TEMPLATES: Template[] = [
  {
    id: "saas-landing",
    name: "SaaS Landing",
    description: "Dark hero with animated gradient orbs and metric counters",
    tags: ["dark", "animated", "landing"],
    html: `<nav class="nav">
  <div class="nav-logo">⬡ Nexus</div>
  <div class="nav-links">
    <a href="#">Product</a>
    <a href="#">Pricing</a>
    <a href="#">Docs</a>
  </div>
  <button class="btn-sm">Get started</button>
</nav>

<section class="hero">
  <div class="orb orb1"></div>
  <div class="orb orb2"></div>
  <div class="orb orb3"></div>
  <div class="badge"><span class="badge-dot"></span>Now in public beta</div>
  <h1 class="hero-title">Ship features<br><span class="grad-text">10× faster</span></h1>
  <p class="hero-sub">The AI-powered platform built for modern engineering teams. Automate deployments, eliminate toil, ship what matters.</p>
  <div class="cta-row">
    <button class="btn-primary">Start for free →</button>
    <button class="btn-ghost">View demo ↗</button>
  </div>
  <div class="metrics">
    <div class="metric"><div class="metric-val" data-count="12400">0</div><div class="metric-label">Teams</div></div>
    <div class="sep"></div>
    <div class="metric"><div class="metric-val">99.9%</div><div class="metric-label">Uptime SLA</div></div>
    <div class="sep"></div>
    <div class="metric"><div class="metric-val" data-count="2400">0</div><div class="metric-label">Deploys/day</div></div>
  </div>
</section>

<section class="features">
  <div class="feat-grid">
    <div class="feat-card">
      <div class="feat-icon">⚡</div>
      <h3>Instant deploys</h3>
      <p>Push to prod in under 30 seconds with zero-downtime rolling updates.</p>
    </div>
    <div class="feat-card">
      <div class="feat-icon">🔒</div>
      <h3>Enterprise security</h3>
      <p>SOC2 Type II, SSO, audit logs, and granular RBAC built-in.</p>
    </div>
    <div class="feat-card">
      <div class="feat-icon">📊</div>
      <h3>Real-time insights</h3>
      <p>Unified observability with traces, metrics, and AI-powered anomaly detection.</p>
    </div>
  </div>
</section>`,
    css: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Inter', sans-serif;
  background: #030303;
  color: #e8e8e8;
  min-height: 100vh;
  overflow-x: hidden;
}

/* Nav */
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 40px;
  background: rgba(3,3,3,.8);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255,255,255,.06);
}
.nav-logo { font-size: 18px; font-weight: 700; color: #fff; letter-spacing: -.5px; }
.nav-links { display: flex; gap: 32px; }
.nav-links a { color: #888; text-decoration: none; font-size: 14px; transition: color .2s; }
.nav-links a:hover { color: #fff; }
.btn-sm {
  padding: 8px 20px; border-radius: 8px; font-size: 13px; font-weight: 500;
  background: #fff; color: #000; border: none; cursor: pointer; transition: all .2s;
}
.btn-sm:hover { background: #e0e0e0; }

/* Hero */
.hero {
  min-height: 100vh; display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  padding: 120px 24px 80px; text-align: center; position: relative; overflow: hidden;
}

.orb {
  position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none;
  animation: orbFloat 8s ease-in-out infinite;
}
.orb1 { width: 500px; height: 500px; background: radial-gradient(circle, rgba(99,102,241,.25) 0%, transparent 70%); top: -100px; left: -100px; animation-delay: 0s; }
.orb2 { width: 400px; height: 400px; background: radial-gradient(circle, rgba(168,85,247,.2) 0%, transparent 70%); bottom: -50px; right: -50px; animation-delay: -3s; }
.orb3 { width: 300px; height: 300px; background: radial-gradient(circle, rgba(20,184,166,.15) 0%, transparent 70%); top: 40%; left: 60%; animation-delay: -5s; }

@keyframes orbFloat {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -20px) scale(1.05); }
  66% { transform: translate(-20px, 30px) scale(.95); }
}

.badge {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 6px 16px; border-radius: 100px;
  background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12);
  font-size: 12px; color: #aaa; margin-bottom: 32px;
  animation: fadeUp .8s ease both;
}
.badge-dot { width: 6px; height: 6px; border-radius: 50%; background: #4ade80; box-shadow: 0 0 6px #4ade80; animation: pulse 2s infinite; }
@keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: .4; } }

.hero-title {
  font-size: clamp(48px, 8vw, 96px); font-weight: 700; line-height: 1.05;
  letter-spacing: -3px; color: #fff; margin-bottom: 24px;
  animation: fadeUp .8s .1s ease both;
}
.grad-text {
  background: linear-gradient(135deg, #a78bfa, #38bdf8, #4ade80);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradShift 4s ease infinite;
  background-size: 300% 300%;
}
@keyframes gradShift { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

.hero-sub {
  max-width: 520px; font-size: 18px; line-height: 1.7; color: #666;
  margin-bottom: 40px; animation: fadeUp .8s .2s ease both;
}

.cta-row { display: flex; gap: 14px; margin-bottom: 60px; animation: fadeUp .8s .3s ease both; }
.btn-primary {
  padding: 14px 28px; border-radius: 10px; font-size: 15px; font-weight: 600;
  background: #fff; color: #000; border: none; cursor: pointer;
  transition: all .25s; box-shadow: 0 0 30px rgba(255,255,255,.15);
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 0 40px rgba(255,255,255,.25); }
.btn-ghost {
  padding: 14px 28px; border-radius: 10px; font-size: 15px; font-weight: 500;
  background: rgba(255,255,255,.06); color: #ccc;
  border: 1px solid rgba(255,255,255,.1); cursor: pointer; transition: all .25s;
}
.btn-ghost:hover { background: rgba(255,255,255,.1); color: #fff; }

.metrics {
  display: flex; align-items: center; gap: 40px;
  animation: fadeUp .8s .4s ease both;
}
.metric { text-align: center; }
.metric-val { font-size: 28px; font-weight: 700; color: #fff; }
.metric-label { font-size: 12px; color: #555; margin-top: 4px; text-transform: uppercase; letter-spacing: 1px; }
.sep { width: 1px; height: 36px; background: rgba(255,255,255,.08); }

/* Features */
.features { padding: 80px 40px 120px; max-width: 1100px; margin: 0 auto; }
.feat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.feat-card {
  padding: 32px; border-radius: 16px;
  background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.07);
  transition: all .3s; opacity: 0; transform: translateY(20px);
}
.feat-card.visible { opacity: 1; transform: none; }
.feat-card:hover { background: rgba(255,255,255,.06); border-color: rgba(255,255,255,.12); transform: translateY(-4px); }
.feat-icon { font-size: 28px; margin-bottom: 16px; }
.feat-card h3 { font-size: 17px; font-weight: 600; color: #e0e0e0; margin-bottom: 10px; }
.feat-card p { font-size: 14px; color: #555; line-height: 1.7; }

@keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }`,
    js: `// Animated counter
function animateCount(el) {
  const target = parseInt(el.dataset.count);
  const dur = 2000;
  const start = Date.now();
  const tick = () => {
    const p = Math.min((Date.now() - start) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(ease * target).toLocaleString() + (target > 1000 ? '+' : '');
    if (p < 1) requestAnimationFrame(tick);
  };
  tick();
}

// Intersection Observer for counters + feature cards
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll?.('[data-count]').forEach(animateCount);
    entry.target.classList?.add('visible');
    io.unobserve(entry.target);
  });
}, { threshold: 0.2 });

document.querySelectorAll('.metrics, .feat-card').forEach(el => io.observe(el));
// Start counter for hero metrics right away
setTimeout(() => document.querySelectorAll('[data-count]').forEach(animateCount), 400);`,
  },

  {
    id: "portfolio",
    name: "Portfolio",
    description: "Developer portfolio with 3D tilt cards and scroll reveals",
    tags: ["portfolio", "animated", "dark"],
    html: `<div class="cursor"></div>
<nav class="nav">
  <div class="logo">JD</div>
  <div class="nav-links">
    <a href="#">Work</a>
    <a href="#">About</a>
    <a href="#">Contact</a>
  </div>
</nav>

<section class="hero">
  <div class="hero-line">
    <span class="line-label">Available for freelance</span>
    <span class="line-dot"></span>
  </div>
  <h1><span class="reveal-text">Jordan</span><br><span class="reveal-text delay1">Dayne</span></h1>
  <p class="role">Full-Stack Engineer &amp; Creative Developer</p>
</section>

<section class="work">
  <div class="section-tag">Selected work</div>
  <div class="project-grid">
    <div class="project-card" data-tilt>
      <div class="card-top" style="background:linear-gradient(135deg,#1a1a2e,#16213e)">
        <div class="proj-mockup">
          <div class="pm-bar"></div><div class="pm-bar w60"></div><div class="pm-bar w80"></div>
        </div>
      </div>
      <div class="card-body">
        <div class="proj-tags"><span>React</span><span>Node</span><span>PostgreSQL</span></div>
        <h3>Velo — Dev Analytics Platform</h3>
        <p>Real-time code quality and productivity insights for engineering teams.</p>
        <a class="proj-link" href="#">View project →</a>
      </div>
    </div>
    <div class="project-card" data-tilt>
      <div class="card-top" style="background:linear-gradient(135deg,#0d1b2a,#1b4332)">
        <div class="proj-mockup">
          <div class="pm-bar"></div><div class="pm-bar w40"></div><div class="pm-bar w70"></div>
        </div>
      </div>
      <div class="card-body">
        <div class="proj-tags"><span>Next.js</span><span>Stripe</span><span>Prisma</span></div>
        <h3>Forma — Design System Builder</h3>
        <p>Collaborative design tokens and component library management at scale.</p>
        <a class="proj-link" href="#">View project →</a>
      </div>
    </div>
  </div>
</section>

<section class="skills-section">
  <div class="section-tag">Skills</div>
  <div class="skills-grid">
    <div class="skill-item" data-pct="95"><span>TypeScript</span><div class="skill-bar"><div class="skill-fill"></div></div></div>
    <div class="skill-item" data-pct="90"><span>React / Next.js</span><div class="skill-bar"><div class="skill-fill"></div></div></div>
    <div class="skill-item" data-pct="82"><span>Node / Express</span><div class="skill-bar"><div class="skill-fill"></div></div></div>
    <div class="skill-item" data-pct="75"><span>PostgreSQL</span><div class="skill-bar"><div class="skill-fill"></div></div></div>
  </div>
</section>`,
    css: `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Inter:wght@400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Inter', sans-serif;
  background: #080808;
  color: #d0d0d0;
  min-height: 100vh;
  cursor: none;
}

.cursor {
  width: 12px; height: 12px; border-radius: 50%;
  background: #fff; position: fixed; top: 0; left: 0;
  pointer-events: none; z-index: 9999;
  transition: transform .1s ease;
  mix-blend-mode: difference;
}

.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 22px 48px;
}
.logo {
  width: 40px; height: 40px; border-radius: 10px;
  background: #fff; color: #000; font-family: 'Syne', sans-serif;
  font-weight: 800; font-size: 14px; display: flex; align-items: center;
  justify-content: center; letter-spacing: -1px;
}
.nav-links { display: flex; gap: 36px; }
.nav-links a { color: #555; text-decoration: none; font-size: 14px; transition: color .2s; }
.nav-links a:hover { color: #fff; }

.hero {
  min-height: 100vh; display: flex; flex-direction: column;
  justify-content: flex-end; padding: 0 48px 80px;
}
.hero-line {
  display: flex; align-items: center; gap: 12px;
  font-size: 12px; color: #444; text-transform: uppercase; letter-spacing: 2px;
  margin-bottom: 24px;
}
.line-dot { width: 6px; height: 6px; border-radius: 50%; background: #4ade80; box-shadow: 0 0 8px #4ade80; animation: pulse 2s infinite; }
@keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: .3; } }

h1 {
  font-family: 'Syne', sans-serif; font-weight: 800;
  font-size: clamp(72px, 14vw, 180px); line-height: .9;
  letter-spacing: -4px; color: #fff;
}
.reveal-text { display: inline-block; animation: slideUp .9s ease both; }
.delay1 { animation-delay: .15s; }
@keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }

.role {
  margin-top: 28px; font-size: 16px; color: #555; letter-spacing: .5px;
  animation: slideUp .9s .3s ease both;
}

.work, .skills-section { padding: 80px 48px; }
.section-tag {
  font-size: 11px; text-transform: uppercase; letter-spacing: 3px; color: #444;
  border-left: 2px solid #333; padding-left: 12px; margin-bottom: 40px;
}

.project-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
.project-card {
  border-radius: 20px; overflow: hidden; background: #111;
  border: 1px solid #1e1e1e; transition: all .4s;
  opacity: 0; transform: translateY(24px);
}
.project-card.visible { opacity: 1; transform: none; }
.project-card:hover { border-color: #2e2e2e; }

.card-top { height: 200px; display: flex; align-items: center; justify-content: center; position: relative; }
.proj-mockup { width: 70%; display: flex; flex-direction: column; gap: 10px; }
.pm-bar { height: 8px; border-radius: 4px; background: rgba(255,255,255,.1); width: 100%; }
.pm-bar.w40 { width: 40%; }
.pm-bar.w60 { width: 60%; }
.pm-bar.w70 { width: 70%; }
.pm-bar.w80 { width: 80%; }

.card-body { padding: 24px; }
.proj-tags { display: flex; gap: 8px; margin-bottom: 14px; }
.proj-tags span { font-size: 10px; padding: 3px 10px; border-radius: 100px; background: rgba(255,255,255,.05); color: #555; border: 1px solid #1e1e1e; }
.card-body h3 { font-family: 'Syne', sans-serif; font-size: 18px; color: #e0e0e0; margin-bottom: 8px; }
.card-body p { font-size: 14px; color: #555; line-height: 1.7; margin-bottom: 18px; }
.proj-link { font-size: 13px; color: #888; text-decoration: none; transition: color .2s; }
.proj-link:hover { color: #fff; }

.skills-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px; }
.skill-item span { font-size: 14px; color: #888; display: block; margin-bottom: 8px; }
.skill-bar { height: 3px; background: #1e1e1e; border-radius: 2px; }
.skill-fill { height: 100%; border-radius: 2px; background: #fff; width: 0; transition: width 1.2s cubic-bezier(.4,0,.2,1); }`,
    js: `// Custom cursor
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX - 6 + 'px';
  cursor.style.top = e.clientY - 6 + 'px';
});

// 3D tilt effect
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = \`perspective(600px) rotateY(\${x * 12}deg) rotateX(\${-y * 12}deg) scale(1.02)\`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

// Intersection observer for reveals
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    const fill = e.target.querySelector('.skill-fill');
    if (fill) fill.style.width = e.target.dataset.pct + '%';
    io.unobserve(e.target);
  });
}, { threshold: 0.2 });

document.querySelectorAll('.project-card, .skill-item').forEach(el => io.observe(el));`,
  },

  {
    id: "dashboard",
    name: "Analytics Dashboard",
    description: "Glassmorphism dashboard with animated charts and stats",
    tags: ["dashboard", "glassmorphism", "dark"],
    html: `<div class="shell">
  <aside class="sidebar">
    <div class="sb-logo">⬡ Analytics</div>
    <nav class="sb-nav">
      <a class="sb-link active" href="#"><span>◼</span>Overview</a>
      <a class="sb-link" href="#"><span>◈</span>Reports</a>
      <a class="sb-link" href="#"><span>◉</span>Segments</a>
      <a class="sb-link" href="#"><span>◎</span>Settings</a>
    </nav>
    <div class="sb-user">
      <div class="av">JD</div>
      <div><div class="uname">Jordan D.</div><div class="urole">Admin</div></div>
    </div>
  </aside>

  <main class="main">
    <div class="topbar">
      <h1>Overview</h1>
      <div class="date-badge">Mar 2026 · Live</div>
    </div>

    <div class="stat-grid">
      <div class="stat-card"><div class="stat-label">Total Revenue</div><div class="stat-val" data-count="824610">$0</div><div class="stat-delta up">+18.2%</div></div>
      <div class="stat-card"><div class="stat-label">Active Users</div><div class="stat-val" data-count="41250">0</div><div class="stat-delta up">+9.4%</div></div>
      <div class="stat-card"><div class="stat-label">Churn Rate</div><div class="stat-val">2.1%</div><div class="stat-delta dn">−0.4%</div></div>
      <div class="stat-card"><div class="stat-label">Avg Session</div><div class="stat-val">8m 32s</div><div class="stat-delta up">+1m 10s</div></div>
    </div>

    <div class="panel-grid">
      <div class="panel">
        <div class="panel-head">Weekly Revenue</div>
        <div class="chart">
          <div class="bars" id="bars"></div>
          <div class="chart-labels" id="clabels"></div>
        </div>
      </div>
      <div class="panel side-panel">
        <div class="panel-head">Top Channels</div>
        <div class="channels" id="channels"></div>
      </div>
    </div>
  </main>
</div>`,
    css: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body { font-family: 'Inter', sans-serif; background: #06070a; color: #d0d0d0; min-height: 100vh; }

.shell { display: flex; height: 100vh; }

/* Sidebar */
.sidebar {
  width: 220px; display: flex; flex-direction: column; padding: 24px 16px;
  background: rgba(255,255,255,.02); border-right: 1px solid rgba(255,255,255,.05);
  flex-shrink: 0;
}
.sb-logo { font-size: 16px; font-weight: 700; color: #fff; padding: 8px 12px; margin-bottom: 24px; }
.sb-nav { display: flex; flex-direction: column; gap: 4px; flex: 1; }
.sb-link {
  display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 8px;
  color: #555; text-decoration: none; font-size: 13px; transition: all .2s;
}
.sb-link span { font-size: 10px; }
.sb-link:hover { background: rgba(255,255,255,.04); color: #aaa; }
.sb-link.active { background: rgba(255,255,255,.07); color: #fff; }
.sb-user {
  display: flex; align-items: center; gap: 12px; padding: 12px;
  border-top: 1px solid rgba(255,255,255,.05); margin-top: 16px;
}
.av { width: 32px; height: 32px; border-radius: 8px; background: #1e1e1e; color: #888; font-size: 11px; font-weight: 600; display: flex; align-items: center; justify-content: center; }
.uname { font-size: 13px; color: #d0d0d0; }
.urole { font-size: 11px; color: #444; }

/* Main */
.main { flex: 1; overflow-y: auto; padding: 28px 32px; }
.topbar { display: flex; align-items: center; justify-content: space-between; margin-bottom: 28px; }
.topbar h1 { font-size: 22px; font-weight: 600; color: #fff; }
.date-badge { font-size: 12px; padding: 6px 14px; border-radius: 100px; background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.07); color: #555; }

/* Stats */
.stat-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; margin-bottom: 20px; }
.stat-card {
  padding: 20px; border-radius: 14px;
  background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.06);
  transition: border-color .2s;
}
.stat-card:hover { border-color: rgba(255,255,255,.12); }
.stat-label { font-size: 11px; color: #444; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; }
.stat-val { font-size: 26px; font-weight: 700; color: #fff; margin-bottom: 8px; }
.stat-delta { font-size: 12px; }
.stat-delta.up { color: #4ade80; }
.stat-delta.dn { color: #f87171; }

/* Chart panels */
.panel-grid { display: grid; grid-template-columns: 1fr 280px; gap: 16px; }
.panel { padding: 24px; border-radius: 14px; background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.06); }
.panel-head { font-size: 13px; font-weight: 600; color: #888; margin-bottom: 24px; text-transform: uppercase; letter-spacing: 1px; }

/* Bar chart */
.chart { height: 200px; display: flex; flex-direction: column; gap: 12px; }
.bars { flex: 1; display: flex; align-items: flex-end; gap: 8px; }
.bar-wrap { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; }
.bar { width: 100%; border-radius: 6px 6px 0 0; background: linear-gradient(to top, rgba(99,102,241,.6), rgba(168,85,247,.6)); min-height: 4px; transition: height 1s cubic-bezier(.4,0,.2,1); position: relative; }
.bar::before { content: attr(data-val); position: absolute; top: -20px; left: 50%; transform: translateX(-50%); font-size: 10px; color: #555; white-space: nowrap; }
.chart-labels { display: flex; gap: 8px; }
.clabel { flex: 1; text-align: center; font-size: 10px; color: #333; }

/* Channels */
.channel-item { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; }
.ch-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.ch-info { flex: 1; }
.ch-name { font-size: 13px; color: #888; margin-bottom: 6px; }
.ch-bar { height: 3px; background: #1a1a1a; border-radius: 2px; }
.ch-fill { height: 100%; border-radius: 2px; transition: width 1.2s cubic-bezier(.4,0,.2,1); }
.ch-pct { font-size: 12px; color: #555; }`,
    js: `const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const vals = [42, 68, 55, 90, 76, 88, 64];
const bars = document.getElementById('bars');
const clabels = document.getElementById('clabel');

// Build bar chart
days.forEach((d, i) => {
  const wrap = document.createElement('div');
  wrap.className = 'bar-wrap';
  const bar = document.createElement('div');
  bar.className = 'bar';
  bar.dataset.val = '$' + vals[i] + 'k';
  bar.style.height = '4px';
  wrap.appendChild(bar);
  bars.appendChild(wrap);
});

const lblDiv = document.getElementById('clabels') || document.querySelector('.chart-labels');
if (lblDiv) days.forEach(d => { const s = document.createElement('div'); s.className = 'clabel'; s.textContent = d; lblDiv.appendChild(s); });

// Animate bars
setTimeout(() => {
  document.querySelectorAll('.bar').forEach((bar, i) => {
    bar.style.height = (vals[i] / 100 * 160) + 'px';
  });
}, 200);

// Channels
const channels = [
  { name: 'Organic Search', pct: 42, color: '#818cf8' },
  { name: 'Direct', pct: 28, color: '#a78bfa' },
  { name: 'Social Media', pct: 18, color: '#38bdf8' },
  { name: 'Referral', pct: 12, color: '#4ade80' },
];
const ch = document.getElementById('channels');
channels.forEach(c => {
  ch.innerHTML += \`<div class="channel-item">
    <div class="ch-dot" style="background:\${c.color}"></div>
    <div class="ch-info">
      <div style="display:flex;justify-content:space-between"><span class="ch-name">\${c.name}</span><span class="ch-pct">\${c.pct}%</span></div>
      <div class="ch-bar"><div class="ch-fill" style="width:0;background:\${c.color}" data-w="\${c.pct}%"></div></div>
    </div>
  </div>\`;
});

setTimeout(() => {
  document.querySelectorAll('.ch-fill').forEach(f => f.style.width = f.dataset.w);
}, 300);

// Counter animation
function counter(el) {
  const raw = el.dataset.count;
  const target = parseInt(raw);
  const prefix = el.textContent.startsWith('$') ? '$' : '';
  const dur = 1800;
  const s = Date.now();
  const tick = () => {
    const p = Math.min((Date.now() - s) / dur, 1);
    const e = 1 - Math.pow(1 - p, 3);
    const v = Math.round(e * target);
    el.textContent = prefix + v.toLocaleString();
    if (p < 1) requestAnimationFrame(tick);
  };
  tick();
}
document.querySelectorAll('[data-count]').forEach(counter);`,
  },

  {
    id: "login",
    name: "Login Screen",
    description: "Premium dark auth screen with glow effects",
    tags: ["auth", "form", "dark"],
    html: `<div class="bg-grid"></div>
<div class="glow g1"></div>
<div class="glow g2"></div>

<div class="card">
  <div class="card-badge">⬡ Nexus Cloud</div>
  <h1>Welcome back</h1>
  <p class="sub">Sign in to your workspace</p>

  <div class="social-row">
    <button class="social-btn"><span>🔵</span>Google</button>
    <button class="social-btn"><span>⚫</span>GitHub</button>
  </div>

  <div class="divider"><span>or continue with email</span></div>

  <div class="form-group">
    <label>Email address</label>
    <input class="input" type="email" placeholder="you@company.com" />
  </div>

  <div class="form-group">
    <div style="display:flex;justify-content:space-between"><label>Password</label><a class="flink" href="#">Forgot?</a></div>
    <div class="input-wrap">
      <input class="input" type="password" id="pw" placeholder="••••••••" />
      <button class="eye" id="eye-btn">👁</button>
    </div>
  </div>

  <button class="submit-btn" id="submit">Sign in</button>

  <p class="footer-text">Don't have an account? <a class="flink" href="#">Create one</a></p>
</div>`,
    css: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Inter', sans-serif;
  background: #040507;
  color: #d0d0d0;
  min-height: 100vh;
  display: flex; align-items: center; justify-content: center;
  overflow: hidden;
}

.bg-grid {
  position: fixed; inset: 0; pointer-events: none;
  background-image: linear-gradient(rgba(255,255,255,.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.02) 1px, transparent 1px);
  background-size: 60px 60px;
}

.glow {
  position: fixed; border-radius: 50%; filter: blur(100px); pointer-events: none;
  animation: orbFloat 8s ease-in-out infinite;
}
.g1 { width: 500px; height: 500px; background: rgba(99,102,241,.12); top: -150px; left: -100px; }
.g2 { width: 400px; height: 400px; background: rgba(168,85,247,.1); bottom: -100px; right: -100px; animation-delay: -4s; }

@keyframes orbFloat { 0%,100%{transform:translate(0,0)} 50%{transform:translate(20px,-20px)} }

.card {
  width: 100%; max-width: 400px; padding: 44px;
  background: rgba(255,255,255,.03);
  border: 1px solid rgba(255,255,255,.08);
  border-radius: 20px;
  backdrop-filter: blur(20px);
  position: relative; z-index: 10;
  animation: fadeUp .7s ease both;
  box-shadow: 0 0 60px rgba(99,102,241,.08);
}
@keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:none; } }

.card-badge {
  display: inline-block; font-size: 13px; font-weight: 600; color: #fff;
  margin-bottom: 28px;
}

h1 { font-size: 26px; font-weight: 700; color: #fff; margin-bottom: 6px; }
.sub { font-size: 14px; color: #555; margin-bottom: 28px; }

.social-row { display: flex; gap: 10px; margin-bottom: 20px; }
.social-btn {
  flex: 1; padding: 10px; border-radius: 10px;
  background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.08);
  color: #888; font-size: 13px; font-family: inherit;
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  gap: 8px; transition: all .2s;
}
.social-btn:hover { background: rgba(255,255,255,.08); color: #ccc; }

.divider {
  display: flex; align-items: center; gap: 14px; margin-bottom: 22px;
}
.divider::before, .divider::after {
  content: ''; flex: 1; height: 1px; background: rgba(255,255,255,.06);
}
.divider span { font-size: 11px; color: #333; white-space: nowrap; }

.form-group { margin-bottom: 18px; }
label { display: block; font-size: 12px; color: #555; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 1px; }
.flink { font-size: 12px; color: #6366f1; text-decoration: none; }
.flink:hover { color: #818cf8; }

.input-wrap { position: relative; }
.input {
  width: 100%; padding: 12px 14px; border-radius: 10px;
  background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.08);
  color: #e0e0e0; font-size: 14px; font-family: inherit;
  outline: none; transition: all .2s;
}
.input:focus { border-color: rgba(99,102,241,.5); box-shadow: 0 0 0 3px rgba(99,102,241,.12); }
.eye {
  position: absolute; right: 12px; top: 50%; transform: translateY(-50%);
  background: none; border: none; cursor: pointer; font-size: 14px; opacity: .5;
  transition: opacity .2s;
}
.eye:hover { opacity: 1; }

.submit-btn {
  width: 100%; padding: 13px; border-radius: 10px; border: none;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #fff; font-size: 15px; font-weight: 600; font-family: inherit;
  cursor: pointer; margin-top: 8px; margin-bottom: 20px;
  transition: all .25s; position: relative; overflow: hidden;
}
.submit-btn::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,.15), transparent);
  opacity: 0; transition: opacity .25s;
}
.submit-btn:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(99,102,241,.35); }
.submit-btn:hover::after { opacity: 1; }
.submit-btn:active { transform: translateY(0); }

.footer-text { text-align: center; font-size: 13px; color: #444; }`,
    js: `// Toggle password visibility
const pw = document.getElementById('pw');
const eye = document.getElementById('eye-btn');
eye.addEventListener('click', () => {
  pw.type = pw.type === 'password' ? 'text' : 'password';
});

// Submit loading state
const btn = document.getElementById('submit');
btn.addEventListener('click', () => {
  btn.textContent = 'Signing in...';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = '✓ Signed in';
    btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
  }, 1600);
});

// Input glow on focus
document.querySelectorAll('.input').forEach(inp => {
  inp.addEventListener('focus', () => inp.parentElement.classList.add('focused'));
  inp.addEventListener('blur', () => inp.parentElement.classList.remove('focused'));
});`,
  },

  {
    id: "product-launch",
    name: "Product Launch",
    description: "Animated product hero with particle background",
    tags: ["product", "particles", "landing"],
    html: `<canvas id="canvas"></canvas>
<nav class="nav">
  <div class="nav-logo">△ Prism</div>
  <div class="nav-cta">
    <span class="nav-tag">Launching March 2026</span>
    <button class="btn-nav">Join waitlist</button>
  </div>
</nav>

<section class="hero">
  <div class="eyebrow">The future of design tooling</div>
  <h1>Design at the<br><span class="underline-anim">speed of thought</span></h1>
  <p>Prism is the AI-native design tool that turns your ideas into polished products in seconds. No templates. No friction.</p>
  <div class="cta-group">
    <input class="email-input" type="email" placeholder="your@email.com" />
    <button class="btn-join" id="join-btn">Get early access →</button>
  </div>
  <div class="social-proof">
    <div class="avatars">
      <div class="av" style="background:#6366f1">AB</div>
      <div class="av" style="background:#8b5cf6">CD</div>
      <div class="av" style="background:#06b6d4">EF</div>
      <div class="av" style="background:#4ade80">GH</div>
    </div>
    <span>Join <strong>2,400+</strong> designers on the waitlist</span>
  </div>
</section>

<section class="preview-section">
  <div class="preview-frame">
    <div class="pf-bar"><div class="pf-dot"></div><div class="pf-dot"></div><div class="pf-dot"></div></div>
    <div class="pf-content">
      <div class="pf-sidebar">
        <div class="pf-item active"></div>
        <div class="pf-item"></div>
        <div class="pf-item"></div>
      </div>
      <div class="pf-main">
        <div class="pf-block big pulse-block"></div>
        <div class="pf-row">
          <div class="pf-block"></div>
          <div class="pf-block"></div>
        </div>
      </div>
    </div>
  </div>
</section>`,
    css: `@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Outfit', sans-serif;
  background: #020202;
  color: #d0d0d0;
  min-height: 100vh;
  overflow-x: hidden;
}

canvas { position: fixed; inset: 0; pointer-events: none; z-index: 0; }

.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 48px;
  backdrop-filter: blur(20px);
}
.nav-logo { font-size: 18px; font-weight: 700; color: #fff; }
.nav-cta { display: flex; align-items: center; gap: 16px; }
.nav-tag { font-size: 12px; color: #555; border: 1px solid #1e1e1e; padding: 5px 12px; border-radius: 100px; }
.btn-nav {
  padding: 9px 20px; border-radius: 8px; font-size: 13px; font-weight: 600;
  background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.12);
  color: #fff; cursor: pointer; font-family: inherit; transition: all .2s;
}
.btn-nav:hover { background: rgba(255,255,255,.14); }

.hero {
  min-height: 100vh; display: flex; flex-direction: column;
  align-items: center; justify-content: center; text-align: center;
  padding: 100px 24px 60px; position: relative; z-index: 1;
}

.eyebrow {
  font-size: 13px; text-transform: uppercase; letter-spacing: 3px; color: #555;
  margin-bottom: 28px; animation: fadeUp .8s ease both;
}

h1 {
  font-size: clamp(52px, 10vw, 120px); font-weight: 800; line-height: 1;
  letter-spacing: -3px; color: #fff; margin-bottom: 28px;
  animation: fadeUp .8s .1s ease both;
}

.underline-anim {
  position: relative; display: inline-block;
}
.underline-anim::after {
  content: ''; position: absolute; bottom: -4px; left: 0; right: 0;
  height: 4px; background: linear-gradient(90deg, #6366f1, #a78bfa, #38bdf8);
  border-radius: 2px; animation: underlineGrow 1s .8s ease both;
  transform-origin: left;
}
@keyframes underlineGrow { from { transform: scaleX(0); } to { transform: scaleX(1); } }

p {
  max-width: 480px; font-size: 18px; line-height: 1.7; color: #555;
  margin-bottom: 40px; animation: fadeUp .8s .2s ease both;
}

.cta-group {
  display: flex; gap: 10px; margin-bottom: 32px;
  animation: fadeUp .8s .3s ease both;
}
.email-input {
  padding: 14px 20px; border-radius: 10px; width: 280px;
  background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.1);
  color: #e0e0e0; font-size: 15px; font-family: inherit; outline: none;
  transition: all .2s;
}
.email-input:focus { border-color: rgba(99,102,241,.5); }
.btn-join {
  padding: 14px 24px; border-radius: 10px; font-size: 15px; font-weight: 600;
  background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff;
  border: none; cursor: pointer; font-family: inherit; white-space: nowrap;
  transition: all .25s;
  box-shadow: 0 0 30px rgba(99,102,241,.3);
}
.btn-join:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(99,102,241,.5); }

.social-proof {
  display: flex; align-items: center; gap: 14px;
  font-size: 14px; color: #555; animation: fadeUp .8s .4s ease both;
}
.avatars { display: flex; }
.av {
  width: 30px; height: 30px; border-radius: 50%; border: 2px solid #020202;
  display: flex; align-items: center; justify-content: center;
  font-size: 9px; font-weight: 700; color: #fff; margin-left: -8px;
}
.av:first-child { margin-left: 0; }
.social-proof strong { color: #e0e0e0; }

.preview-section {
  display: flex; justify-content: center; padding: 0 24px 80px;
  position: relative; z-index: 1;
}
.preview-frame {
  width: 100%; max-width: 700px; border-radius: 16px;
  background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.08);
  overflow: hidden; box-shadow: 0 40px 80px rgba(0,0,0,.6);
  animation: fadeUp 1s .5s ease both;
}
.pf-bar { display: flex; gap: 6px; padding: 12px 16px; border-bottom: 1px solid rgba(255,255,255,.05); }
.pf-dot { width: 10px; height: 10px; border-radius: 50%; background: rgba(255,255,255,.08); }
.pf-content { display: flex; height: 280px; }
.pf-sidebar { width: 60px; border-right: 1px solid rgba(255,255,255,.05); padding: 16px 12px; display: flex; flex-direction: column; gap: 10px; }
.pf-item { height: 8px; border-radius: 4px; background: rgba(255,255,255,.05); }
.pf-item.active { background: rgba(99,102,241,.4); }
.pf-main { flex: 1; padding: 20px; display: flex; flex-direction: column; gap: 16px; }
.pf-block { border-radius: 8px; background: rgba(255,255,255,.04); height: 80px; }
.pf-block.big { height: 120px; }
.pf-row { display: flex; gap: 12px; }
.pf-row .pf-block { flex: 1; }

.pulse-block { animation: pulseBlock 2.5s ease-in-out infinite; }
@keyframes pulseBlock { 0%,100% { opacity: .4; } 50% { opacity: .8; background: rgba(99,102,241,.15); } }

@keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }`,
    js: `// Particle canvas background
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let W = canvas.width = window.innerWidth;
let H = canvas.height = window.innerHeight;
window.addEventListener('resize', () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; });

const particles = Array.from({ length: 60 }, () => ({
  x: Math.random() * W, y: Math.random() * H,
  r: Math.random() * 1.5 + .5,
  vx: (Math.random() - .5) * .3,
  vy: (Math.random() - .5) * .3,
  a: Math.random(),
}));

function drawParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
    if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
    p.a += .005;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = \`rgba(130,110,255,\${.2 + .1 * Math.sin(p.a)})\`;
    ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();

// Join button
document.getElementById('join-btn').addEventListener('click', function() {
  this.textContent = '✓ You\'re on the list!';
  this.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
  this.style.boxShadow = '0 8px 30px rgba(34,197,94,.4)';
  this.disabled = true;
});`,
  },
  {
    id: "agency-studio",
    name: "Agency Studio",
    description: "Premium multi-page agency site with Python backend, React & JSON config",
    tags: ["multi-page", "python", "react", "json", "premium"],
    html: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Luminary Studio</title>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
</head>
<body>
<nav class="nav">
  <div class="nav-logo">◈ Luminary</div>
  <div class="nav-links">
    <a href="#home" class="nav-link active">Home</a>
    <a href="#work" class="nav-link">Work</a>
    <a href="#about" class="nav-link">About</a>
    <a href="#contact" class="nav-link">Contact</a>
  </div>
  <button class="nav-cta">Start a project</button>
  <button class="hamburger" id="hamburger">☰</button>
</nav>

<div class="mobile-menu" id="mobileMenu">
  <a href="#home" class="nav-link">Home</a>
  <a href="#work" class="nav-link">Work</a>
  <a href="#about" class="nav-link">About</a>
  <a href="#contact" class="nav-link">Contact</a>
</div>

<!-- HOME PAGE -->
<div class="page" id="page-home">
  <section class="hero">
    <div class="orb orb1"></div><div class="orb orb2"></div>
    <div class="hero-tag">✦ Award-Winning Digital Studio</div>
    <h1 class="hero-title">We craft <span class="grad-text">digital</span><br>experiences</h1>
    <p class="hero-sub">Luminary builds premium websites, brand identities, and digital products for forward-thinking companies worldwide.</p>
    <div class="cta-row">
      <a href="#work" class="btn-primary" onclick="navigate('work')">View our work ↗</a>
      <a href="#contact" class="btn-outline" onclick="navigate('contact')">Start a project →</a>
    </div>
    <div class="stats-row reveal">
      <div class="stat"><div class="stat-num" data-count="140">0</div><div class="stat-label">Projects delivered</div></div>
      <div class="stat-div"></div>
      <div class="stat"><div class="stat-num" data-count="98">0</div><div class="stat-label">Client satisfaction %</div></div>
      <div class="stat-div"></div>
      <div class="stat"><div class="stat-num" data-count="12">0</div><div class="stat-label">Years of craft</div></div>
    </div>
  </section>
  <section class="section services-preview">
    <div class="container">
      <div class="section-label">What we do</div>
      <h2 class="section-title">Our expertise</h2>
      <div class="services-grid">
        <div class="svc-card reveal"><div class="svc-num">01</div><h3>Web Design</h3><p>Pixel-perfect interfaces that convert and delight. We blend aesthetics with performance.</p></div>
        <div class="svc-card reveal"><div class="svc-num">02</div><h3>Brand Identity</h3><p>Strategic branding that tells your story and sets you apart in competitive markets.</p></div>
        <div class="svc-card reveal"><div class="svc-num">03</div><h3>Development</h3><p>Full-stack engineering: React frontends, Python/FastAPI backends, and cloud infrastructure.</p></div>
      </div>
    </div>
  </section>
</div>

<!-- WORK PAGE -->
<div class="page" id="page-work">
  <section class="section">
    <div class="container">
      <div class="section-label">Portfolio</div>
      <h2 class="section-title">Selected work</h2>
      <div class="work-grid">
        <div class="work-card reveal"><div class="work-img" style="background:linear-gradient(135deg,#6366f1,#8b5cf6)"><span>Velox Finance</span></div><div class="work-info"><h3>Velox Finance</h3><p>Fintech dashboard · React + Python</p><div class="work-tags"><span>Branding</span><span>Web App</span><span>API</span></div></div></div>
        <div class="work-card reveal"><div class="work-img" style="background:linear-gradient(135deg,#0f766e,#0d9488)"><span>GreenHouse AI</span></div><div class="work-info"><h3>GreenHouse AI</h3><p>Climate-tech platform · Full-stack</p><div class="work-tags"><span>Design</span><span>Dev</span><span>Motion</span></div></div></div>
        <div class="work-card reveal"><div class="work-img" style="background:linear-gradient(135deg,#c2410c,#ea580c)"><span>Orion Apparel</span></div><div class="work-info"><h3>Orion Apparel</h3><p>E-commerce redesign · Shopify</p><div class="work-tags"><span>E-commerce</span><span>UX</span></div></div></div>
        <div class="work-card reveal"><div class="work-img" style="background:linear-gradient(135deg,#1e40af,#3b82f6)"><span>Axiom Health</span></div><div class="work-info"><h3>Axiom Health</h3><p>Patient portal · HIPAA compliant</p><div class="work-tags"><span>Healthcare</span><span>SaaS</span></div></div></div>
      </div>
    </div>
  </section>
</div>

<!-- ABOUT PAGE -->
<div class="page" id="page-about">
  <section class="section">
    <div class="container">
      <div class="section-label">Our story</div>
      <h2 class="section-title">Built by designers<br>who code</h2>
      <p class="about-lead">Founded in 2012, Luminary started as a two-person design shop in Berlin. Today we are a 24-person studio serving clients across Europe, North America, and Asia.</p>
      <div class="values-grid">
        <div class="value-card reveal"><div class="val-icon">⚡</div><h3>Speed</h3><p>We move fast without cutting corners. Our process is battle-tested to deliver in weeks, not months.</p></div>
        <div class="value-card reveal"><div class="val-icon">🎯</div><h3>Precision</h3><p>Every pixel, every line of code, every word — chosen with intent and refined until perfect.</p></div>
        <div class="value-card reveal"><div class="val-icon">🌱</div><h3>Growth</h3><p>We measure success by our clients' success. We build long-term partnerships, not one-off projects.</p></div>
        <div class="value-card reveal"><div class="val-icon">🔮</div><h3>Innovation</h3><p>We embrace new technologies — AI, Web3, spatial computing — and put them to work for real problems.</p></div>
      </div>
      <div class="team-grid">
        <div class="team-card reveal"><div class="avatar" style="background:linear-gradient(135deg,#6366f1,#a78bfa)">SR</div><h4>Sofia Reyes</h4><p>Co-founder & Creative Director</p></div>
        <div class="team-card reveal"><div class="avatar" style="background:linear-gradient(135deg,#0d9488,#34d399)">MK</div><h4>Marcus Klein</h4><p>Co-founder & CTO</p></div>
        <div class="team-card reveal"><div class="avatar" style="background:linear-gradient(135deg,#f59e0b,#fcd34d)">AI</div><h4>Aisha Ibrahim</h4><p>Head of Product Design</p></div>
        <div class="team-card reveal"><div class="avatar" style="background:linear-gradient(135deg,#ec4899,#f9a8d4)">JP</div><h4>Jake Park</h4><p>Lead Engineer</p></div>
      </div>
    </div>
  </section>
</div>

<!-- CONTACT PAGE -->
<div class="page" id="page-contact">
  <section class="section">
    <div class="container contact-layout">
      <div class="contact-left">
        <div class="section-label">Get in touch</div>
        <h2 class="section-title">Let's build<br>something great</h2>
        <p>Ready to elevate your digital presence? We typically respond within 24 hours.</p>
        <div class="contact-details">
          <div class="contact-item">📍 Berlin, Germany · Remote-first</div>
          <div class="contact-item">✉️ hello@luminarystudio.com</div>
          <div class="contact-item">📞 +49 30 1234 5678</div>
        </div>
      </div>
      <form class="contact-form" id="contactForm">
        <div class="form-row">
          <div class="form-group"><label>Name</label><input type="text" id="fname" placeholder="Your name" required><span class="err" id="nameErr"></span></div>
          <div class="form-group"><label>Email</label><input type="email" id="femail" placeholder="you@company.com" required><span class="err" id="emailErr"></span></div>
        </div>
        <div class="form-group"><label>Budget</label><select id="fbudget"><option value="">Select budget range</option><option>$5k – $15k</option><option>$15k – $50k</option><option>$50k – $150k</option><option>$150k+</option></select></div>
        <div class="form-group"><label>Tell us about your project</label><textarea id="fmsg" rows="4" placeholder="What are you building? What problem does it solve?" required></textarea><span class="err" id="msgErr"></span></div>
        <button type="submit" class="btn-submit ripple-container" id="submitBtn">Send message →</button>
        <div class="form-success" id="formSuccess">✓ Message sent! We'll be in touch within 24 hours.</div>
      </form>
    </div>
  </section>
</div>

<footer class="footer">
  <div class="container footer-inner">
    <div class="footer-logo">◈ Luminary Studio</div>
    <div class="footer-links">
      <a href="#home" onclick="navigate('home')">Home</a>
      <a href="#work" onclick="navigate('work')">Work</a>
      <a href="#about" onclick="navigate('about')">About</a>
      <a href="#contact" onclick="navigate('contact')">Contact</a>
    </div>
    <div class="footer-copy">© 2024 Luminary Studio. All rights reserved.</div>
  </div>
</footer>
</body>
</html>`,
    css: `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Inter:wght@300;400;500;600&display=swap');
:root {
  --bg: #040404;
  --bg2: #0a0a0a;
  --border: rgba(255,255,255,.07);
  --text: #e8e8e8;
  --muted: #666;
  --accent: #6366f1;
  --accent2: #a78bfa;
  --font-head: 'Syne', sans-serif;
  --font-body: 'Inter', sans-serif;
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { background: var(--bg); color: var(--text); font-family: var(--font-body); overflow-x: hidden; }

/* NAV */
.nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; display: flex; align-items: center; padding: 0 40px; height: 64px; background: rgba(4,4,4,.85); backdrop-filter: blur(20px); border-bottom: 1px solid var(--border); }
.nav-logo { font-family: var(--font-head); font-weight: 800; font-size: 20px; color: #fff; flex-shrink: 0; }
.nav-links { display: flex; gap: 32px; margin: 0 auto; }
.nav-link { color: var(--muted); text-decoration: none; font-size: 14px; font-weight: 500; transition: color .2s; position: relative; }
.nav-link::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 1px; background: #fff; transition: width .3s; }
.nav-link:hover, .nav-link.active { color: #fff; }
.nav-link.active::after, .nav-link:hover::after { width: 100%; }
.nav-cta { padding: 8px 20px; border-radius: 8px; font-size: 13px; font-weight: 600; background: #fff; color: #000; border: none; cursor: pointer; transition: all .2s; flex-shrink: 0; }
.nav-cta:hover { background: var(--accent2); color: #fff; transform: translateY(-1px); }
.hamburger { display: none; background: none; border: none; color: #fff; font-size: 20px; cursor: pointer; }
.mobile-menu { display: none; position: fixed; top: 64px; left: 0; right: 0; background: var(--bg2); border-bottom: 1px solid var(--border); padding: 20px 40px; flex-direction: column; gap: 16px; z-index: 99; }
.mobile-menu.open { display: flex; }

/* PAGES */
.page { display: none; }
.page.active { display: block; animation: pageEnter .5s cubic-bezier(.2,0,.1,1) both; }
@keyframes pageEnter { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }

/* HERO */
.hero { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 120px 24px 80px; text-align: center; position: relative; overflow: hidden; }
.orb { position: absolute; border-radius: 50%; filter: blur(100px); pointer-events: none; }
.orb1 { width: 600px; height: 600px; background: radial-gradient(circle, rgba(99,102,241,.18) 0%, transparent 70%); top: -150px; left: -100px; animation: orbFloat 10s ease-in-out infinite; }
.orb2 { width: 400px; height: 400px; background: radial-gradient(circle, rgba(167,139,250,.12) 0%, transparent 70%); bottom: -80px; right: -80px; animation: orbFloat 12s ease-in-out infinite reverse; }
@keyframes orbFloat { 0%,100% { transform: translate(0,0); } 50% { transform: translate(40px,-30px); } }
.hero-tag { display: inline-flex; align-items: center; gap: 8px; padding: 6px 16px; border-radius: 100px; background: rgba(255,255,255,.05); border: 1px solid var(--border); font-size: 12px; color: #aaa; margin-bottom: 32px; animation: fadeUp .8s ease both; }
.hero-title { font-family: var(--font-head); font-size: clamp(52px,9vw,110px); font-weight: 800; line-height: 1; letter-spacing: -3px; color: #fff; margin-bottom: 24px; animation: fadeUp .8s .1s ease both; }
.grad-text { background: linear-gradient(135deg,var(--accent),var(--accent2),#38bdf8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.hero-sub { max-width: 500px; font-size: 18px; line-height: 1.7; color: var(--muted); margin-bottom: 40px; animation: fadeUp .8s .2s ease both; }
.cta-row { display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; margin-bottom: 64px; animation: fadeUp .8s .3s ease both; }
.btn-primary { padding: 14px 28px; border-radius: 10px; font-size: 15px; font-weight: 600; background: #fff; color: #000; border: none; cursor: pointer; transition: all .25s; text-decoration: none; display: inline-block; }
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 16px 40px rgba(255,255,255,.15); }
.btn-outline { padding: 14px 28px; border-radius: 10px; font-size: 15px; font-weight: 500; background: transparent; color: #ccc; border: 1px solid rgba(255,255,255,.15); cursor: pointer; transition: all .25s; text-decoration: none; display: inline-block; }
.btn-outline:hover { border-color: rgba(255,255,255,.4); color: #fff; }
.stats-row { display: flex; align-items: center; gap: 48px; flex-wrap: wrap; justify-content: center; }
.stat-num { font-family: var(--font-head); font-size: 44px; font-weight: 800; color: #fff; line-height: 1; }
.stat-label { font-size: 12px; color: var(--muted); margin-top: 6px; text-transform: uppercase; letter-spacing: 1.5px; }
.stat-div { width: 1px; height: 48px; background: var(--border); }

/* SECTIONS */
.section { padding: 120px 0; }
.container { max-width: 1200px; margin: 0 auto; padding: 0 40px; }
.section-label { font-size: 11px; text-transform: uppercase; letter-spacing: 3px; color: var(--accent2); margin-bottom: 16px; }
.section-title { font-family: var(--font-head); font-size: clamp(32px,5vw,60px); font-weight: 800; line-height: 1.05; letter-spacing: -1.5px; color: #fff; margin-bottom: 48px; }

/* SERVICES */
.services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.svc-card { padding: 36px 32px; border-radius: 16px; background: var(--bg2); border: 1px solid var(--border); transition: all .3s; }
.svc-card:hover { border-color: rgba(99,102,241,.4); transform: translateY(-4px); box-shadow: 0 20px 60px rgba(99,102,241,.1); }
.svc-num { font-family: var(--font-head); font-size: 48px; font-weight: 800; color: rgba(255,255,255,.06); margin-bottom: 16px; }
.svc-card h3 { font-family: var(--font-head); font-size: 20px; font-weight: 700; color: #fff; margin-bottom: 12px; }
.svc-card p { font-size: 14px; line-height: 1.7; color: var(--muted); }

/* WORK */
.work-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
.work-card { border-radius: 16px; overflow: hidden; background: var(--bg2); border: 1px solid var(--border); transition: all .3s; }
.work-card:hover { transform: translateY(-6px); box-shadow: 0 24px 60px rgba(0,0,0,.4); border-color: rgba(255,255,255,.12); }
.work-img { height: 200px; display: flex; align-items: center; justify-content: center; font-family: var(--font-head); font-size: 22px; font-weight: 800; color: rgba(255,255,255,.7); }
.work-info { padding: 24px; }
.work-info h3 { font-family: var(--font-head); font-size: 18px; font-weight: 700; color: #fff; margin-bottom: 6px; }
.work-info p { font-size: 13px; color: var(--muted); margin-bottom: 16px; }
.work-tags { display: flex; gap: 8px; flex-wrap: wrap; }
.work-tags span { font-size: 11px; padding: 4px 10px; border-radius: 6px; background: rgba(255,255,255,.05); border: 1px solid var(--border); color: #888; }

/* ABOUT */
.about-lead { font-size: 18px; line-height: 1.8; color: #aaa; max-width: 640px; margin-bottom: 60px; }
.values-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 64px; }
.value-card { padding: 28px 24px; border-radius: 14px; background: var(--bg2); border: 1px solid var(--border); transition: all .3s; }
.value-card:hover { border-color: rgba(99,102,241,.35); transform: translateY(-4px); }
.val-icon { font-size: 28px; margin-bottom: 14px; }
.value-card h3 { font-family: var(--font-head); font-size: 17px; font-weight: 700; color: #fff; margin-bottom: 10px; }
.value-card p { font-size: 13px; line-height: 1.6; color: var(--muted); }
.team-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.team-card { text-align: center; padding: 28px 16px; border-radius: 14px; background: var(--bg2); border: 1px solid var(--border); transition: all .3s; }
.team-card:hover { border-color: rgba(99,102,241,.3); transform: translateY(-4px); }
.avatar { width: 72px; height: 72px; border-radius: 50%; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; font-family: var(--font-head); font-size: 20px; font-weight: 800; color: #fff; }
.team-card h4 { font-family: var(--font-head); font-size: 16px; font-weight: 700; color: #fff; margin-bottom: 6px; }
.team-card p { font-size: 12px; color: var(--muted); }

/* CONTACT */
.contact-layout { display: grid; grid-template-columns: 1fr 1.5fr; gap: 80px; align-items: start; }
.contact-left p { font-size: 16px; line-height: 1.7; color: var(--muted); margin-bottom: 32px; }
.contact-details { display: flex; flex-direction: column; gap: 12px; }
.contact-item { font-size: 14px; color: #888; }
.contact-form { display: flex; flex-direction: column; gap: 20px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.form-group { display: flex; flex-direction: column; gap: 8px; }
.form-group label { font-size: 12px; color: #666; text-transform: uppercase; letter-spacing: 1px; }
.form-group input, .form-group select, .form-group textarea { background: var(--bg2); border: 1px solid var(--border); border-radius: 10px; padding: 12px 16px; color: #fff; font-family: var(--font-body); font-size: 14px; outline: none; transition: border .2s; }
.form-group input:focus, .form-group select, .form-group textarea:focus { border-color: var(--accent); }
.form-group select option { background: #111; }
.form-group textarea { resize: vertical; }
.err { font-size: 11px; color: #f87171; }
.btn-submit { padding: 16px; border-radius: 10px; font-size: 15px; font-weight: 600; background: var(--accent); color: #fff; border: none; cursor: pointer; transition: all .25s; position: relative; overflow: hidden; }
.btn-submit:hover { background: var(--accent2); transform: translateY(-2px); box-shadow: 0 12px 30px rgba(99,102,241,.35); }
.form-success { display: none; padding: 16px; border-radius: 10px; background: rgba(34,197,94,.1); border: 1px solid rgba(34,197,94,.2); color: #4ade80; font-size: 14px; text-align: center; }

/* FOOTER */
.footer { padding: 40px 0; border-top: 1px solid var(--border); }
.footer-inner { display: flex; align-items: center; gap: 32px; flex-wrap: wrap; }
.footer-logo { font-family: var(--font-head); font-weight: 800; font-size: 16px; color: #fff; }
.footer-links { display: flex; gap: 24px; margin: 0 auto; }
.footer-links a { font-size: 13px; color: var(--muted); text-decoration: none; transition: color .2s; }
.footer-links a:hover { color: #fff; }
.footer-copy { font-size: 12px; color: #333; }

/* REVEAL */
.reveal { opacity: 0; transform: translateY(30px); transition: opacity .7s ease, transform .7s ease; }
.reveal.visible { opacity: 1; transform: none; }

/* RIPPLE */
.ripple-container { position: relative; overflow: hidden; }
.ripple { position: absolute; border-radius: 50%; background: rgba(255,255,255,.25); transform: scale(0); animation: rippleAnim .5s linear; pointer-events: none; }
@keyframes rippleAnim { to { transform: scale(4); opacity: 0; } }

@keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }

/* RESPONSIVE */
@media (max-width: 768px) {
  .nav-links, .nav-cta { display: none; }
  .hamburger { display: block; margin-left: auto; }
  .services-grid, .values-grid, .team-grid { grid-template-columns: 1fr; }
  .work-grid { grid-template-columns: 1fr; }
  .contact-layout { grid-template-columns: 1fr; gap: 40px; }
  .form-row { grid-template-columns: 1fr; }
  .stats-row { gap: 24px; }
  .stat-div { display: none; }
}`,
    js: `// ─── Router ───────────────────────────────────────────────────────────────────
function navigate(hash) { location.hash = hash; }

function router() {
  const hash = location.hash.slice(1) || 'home';
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + hash);
  if (target) { target.classList.add('active'); setupReveal(); }
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + hash);
  });
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', router);
window.addEventListener('load', router);

// ─── Scroll Reveal ────────────────────────────────────────────────────────────
function setupReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => { el.classList.remove('visible'); obs.observe(el); });
}

// ─── Counter Animation ────────────────────────────────────────────────────────
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = +el.dataset.count;
    let start = 0; const dur = 1800;
    const step = ts => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.floor(p * target);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  });
}
const statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounters(); statsObs.disconnect(); } });
}, { threshold: 0.5 });
document.querySelectorAll('.stats-row').forEach(el => statsObs.observe(el));

// ─── Contact Form ─────────────────────────────────────────────────────────────
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  let valid = true;
  const name = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const msg = document.getElementById('fmsg').value.trim();
  document.getElementById('nameErr').textContent = '';
  document.getElementById('emailErr').textContent = '';
  document.getElementById('msgErr').textContent = '';
  if (!name) { document.getElementById('nameErr').textContent = 'Name is required'; valid = false; }
  if (!email || !email.includes('@')) { document.getElementById('emailErr').textContent = 'Valid email required'; valid = false; }
  if (!msg || msg.length < 20) { document.getElementById('msgErr').textContent = 'Tell us a bit more (20+ chars)'; valid = false; }
  if (!valid) return;
  const btn = document.getElementById('submitBtn');
  btn.textContent = 'Sending…'; btn.disabled = true;
  setTimeout(() => {
    document.getElementById('formSuccess').style.display = 'block';
    btn.style.display = 'none';
    this.reset();
  }, 1200);
});

// ─── Mobile Menu ─────────────────────────────────────────────────────────────
document.getElementById('hamburger')?.addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});
document.querySelectorAll('.mobile-menu .nav-link').forEach(l => {
  l.addEventListener('click', () => document.getElementById('mobileMenu').classList.remove('open'));
});

// ─── 3D Card Tilt ─────────────────────────────────────────────────────────────
document.querySelectorAll('.svc-card, .work-card, .value-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = \`translateY(-4px) perspective(600px) rotateX(\${-y * 8}deg) rotateY(\${x * 8}deg)\`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

// ─── Ripple ───────────────────────────────────────────────────────────────────
document.querySelectorAll('.ripple-container').forEach(btn => {
  btn.addEventListener('click', e => {
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 2;
    const el = document.createElement('div');
    el.className = 'ripple';
    el.style.cssText = \`width:\${size}px;height:\${size}px;left:\${e.clientX-r.left-size/2}px;top:\${e.clientY-r.top-size/2}px\`;
    btn.appendChild(el);
    setTimeout(() => el.remove(), 550);
  });
});`,
    json: `{
  "name": "luminary-studio",
  "version": "1.0.0",
  "description": "Premium agency website — multi-page with Python backend",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "backend": "uvicorn main:app --reload --port 8000"
  },
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "react-router-dom": "^6.28.0",
    "framer-motion": "^11.0.0",
    "@tanstack/react-query": "^5.0.0"
  },
  "devDependencies": {
    "vite": "^5.4.0",
    "@vitejs/plugin-react": "^4.3.0",
    "tailwindcss": "^3.4.0"
  },
  "siteData": {
    "company": {
      "name": "Luminary Studio",
      "tagline": "We craft digital experiences",
      "founded": 2012,
      "location": "Berlin, Germany",
      "email": "hello@luminarystudio.com",
      "phone": "+49 30 1234 5678"
    },
    "stats": [
      { "label": "Projects delivered", "value": 140 },
      { "label": "Client satisfaction", "value": 98, "suffix": "%" },
      { "label": "Years of craft", "value": 12 }
    ],
    "team": [
      { "name": "Sofia Reyes", "role": "Co-founder & Creative Director", "initials": "SR" },
      { "name": "Marcus Klein", "role": "Co-founder & CTO", "initials": "MK" },
      { "name": "Aisha Ibrahim", "role": "Head of Product Design", "initials": "AI" },
      { "name": "Jake Park", "role": "Lead Engineer", "initials": "JP" }
    ],
    "services": [
      { "num": "01", "title": "Web Design", "desc": "Pixel-perfect interfaces that convert and delight." },
      { "num": "02", "title": "Brand Identity", "desc": "Strategic branding that tells your story." },
      { "num": "03", "title": "Development", "desc": "Full-stack React + Python/FastAPI engineering." }
    ],
    "work": [
      { "title": "Velox Finance", "type": "Fintech dashboard", "tags": ["Branding", "Web App", "API"] },
      { "title": "GreenHouse AI", "type": "Climate-tech platform", "tags": ["Design", "Dev", "Motion"] },
      { "title": "Orion Apparel", "type": "E-commerce redesign", "tags": ["E-commerce", "UX"] },
      { "title": "Axiom Health", "type": "Patient portal", "tags": ["Healthcare", "SaaS"] }
    ],
    "theme": {
      "primary": "#6366f1",
      "secondary": "#a78bfa",
      "background": "#040404",
      "surface": "#0a0a0a"
    }
  }
}`,
    jsx: `import { useState, useEffect, useCallback } from 'react';

const PAGES = ['home', 'work', 'about', 'contact'];

const siteData = {
  company: { name: 'Luminary Studio', tagline: 'We craft digital experiences' },
  stats: [
    { label: 'Projects delivered', value: 140 },
    { label: 'Client satisfaction', value: 98, suffix: '%' },
    { label: 'Years of craft', value: 12 },
  ],
  services: [
    { num: '01', title: 'Web Design', desc: 'Pixel-perfect interfaces that convert and delight.' },
    { num: '02', title: 'Brand Identity', desc: 'Strategic branding that tells your story.' },
    { num: '03', title: 'Development', desc: 'Full-stack React + Python/FastAPI engineering.' },
  ],
};

function NavLink({ label, page, active, onClick }) {
  return (
    <a
      href={'#' + page}
      onClick={() => onClick(page)}
      style={{ color: active ? '#fff' : '#666', textDecoration: 'none', fontSize: 14, fontWeight: 500, transition: 'color .2s' }}
    >
      {label}
    </a>
  );
}

function HomePage({ onNavigate }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '120px 24px 80px' }}>
      <div style={{ fontSize: 12, color: '#aaa', marginBottom: 24, padding: '6px 16px', border: '1px solid rgba(255,255,255,.1)', borderRadius: 100 }}>
        ✦ Award-Winning Digital Studio
      </div>
      <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(52px,9vw,110px)', fontWeight: 800, lineHeight: 1, letterSpacing: -3, color: '#fff', marginBottom: 24 }}>
        We craft <span style={{ background: 'linear-gradient(135deg,#6366f1,#a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>digital</span><br />experiences
      </h1>
      <p style={{ maxWidth: 500, fontSize: 18, lineHeight: 1.7, color: '#666', marginBottom: 40 }}>
        {siteData.company.tagline}. Building for forward-thinking companies worldwide.
      </p>
      <div style={{ display: 'flex', gap: 14, marginBottom: 64, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button onClick={() => onNavigate('work')} style={{ padding: '14px 28px', borderRadius: 10, fontSize: 15, fontWeight: 600, background: '#fff', color: '#000', border: 'none', cursor: 'pointer' }}>
          View our work ↗
        </button>
        <button onClick={() => onNavigate('contact')} style={{ padding: '14px 28px', borderRadius: 10, fontSize: 15, background: 'transparent', color: '#ccc', border: '1px solid rgba(255,255,255,.15)', cursor: 'pointer' }}>
          Start a project →
        </button>
      </div>
      <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap', justifyContent: 'center' }}>
        {siteData.stats.map((s, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 44, fontWeight: 800, color: '#fff' }}>{s.value}{s.suffix || ''}</div>
            <div style={{ fontSize: 12, color: '#666', marginTop: 6, textTransform: 'uppercase', letterSpacing: 1.5 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState('home');

  const navigate = useCallback((p) => {
    setPage(p);
    window.history.pushState(null, '', '#' + p);
  }, []);

  useEffect(() => {
    const onHashChange = () => setPage(location.hash.slice(1) || 'home');
    window.addEventListener('hashchange', onHashChange);
    onHashChange();
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div style={{ background: '#040404', color: '#e8e8e8', minHeight: '100vh' }}>
      {/* Nav */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, display: 'flex', alignItems: 'center', padding: '0 40px', height: 64, background: 'rgba(4,4,4,.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,.07)' }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 20, color: '#fff', marginRight: 40 }}>◈ Luminary</div>
        <div style={{ display: 'flex', gap: 32, flex: 1, justifyContent: 'center' }}>
          {PAGES.map(p => <NavLink key={p} label={p.charAt(0).toUpperCase() + p.slice(1)} page={p} active={page === p} onClick={navigate} />)}
        </div>
        <button onClick={() => navigate('contact')} style={{ padding: '8px 20px', borderRadius: 8, fontSize: 13, fontWeight: 600, background: '#fff', color: '#000', border: 'none', cursor: 'pointer' }}>
          Start a project
        </button>
      </nav>

      {/* Pages */}
      {page === 'home' && <HomePage onNavigate={navigate} />}
      {page === 'work' && (
        <div style={{ padding: '120px 40px 80px', maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 3, color: '#a78bfa', marginBottom: 16 }}>Portfolio</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 52, fontWeight: 800, color: '#fff', marginBottom: 48 }}>Selected work</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 24 }}>
            {['Velox Finance', 'GreenHouse AI', 'Orion Apparel', 'Axiom Health'].map((name, i) => (
              <div key={i} style={{ borderRadius: 16, overflow: 'hidden', background: '#0a0a0a', border: '1px solid rgba(255,255,255,.07)' }}>
                <div style={{ height: 180, background: \`hsl(\${i * 80 + 220},70%,30%)\`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne,sans-serif', fontWeight: 800, fontSize: 20, color: 'rgba(255,255,255,.7)' }}>{name}</div>
                <div style={{ padding: 24 }}><h3 style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, color: '#fff', marginBottom: 8 }}>{name}</h3></div>
              </div>
            ))}
          </div>
        </div>
      )}
      {page === 'about' && (
        <div style={{ padding: '120px 40px 80px', maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 3, color: '#a78bfa', marginBottom: 16 }}>Our story</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 52, fontWeight: 800, color: '#fff', marginBottom: 32 }}>Built by designers who code</h2>
          <p style={{ fontSize: 18, lineHeight: 1.8, color: '#aaa', maxWidth: 640 }}>Founded in 2012, Luminary started as a two-person design shop in Berlin. Today we are a 24-person studio serving clients globally.</p>
        </div>
      )}
      {page === 'contact' && (
        <div style={{ padding: '120px 40px 80px', maxWidth: 800, margin: '0 auto' }}>
          <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 3, color: '#a78bfa', marginBottom: 16 }}>Get in touch</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 52, fontWeight: 800, color: '#fff', marginBottom: 48 }}>{"Let's build something great"}</h2>
          <form style={{ display: 'flex', flexDirection: 'column', gap: 20 }} onSubmit={e => e.preventDefault()}>
            <input placeholder="Your name" style={{ padding: 14, borderRadius: 10, background: '#0a0a0a', border: '1px solid rgba(255,255,255,.07)', color: '#fff', fontSize: 14 }} />
            <input placeholder="your@email.com" type="email" style={{ padding: 14, borderRadius: 10, background: '#0a0a0a', border: '1px solid rgba(255,255,255,.07)', color: '#fff', fontSize: 14 }} />
            <textarea rows={4} placeholder="Tell us about your project..." style={{ padding: 14, borderRadius: 10, background: '#0a0a0a', border: '1px solid rgba(255,255,255,.07)', color: '#fff', fontSize: 14, resize: 'vertical' }} />
            <button type="submit" style={{ padding: 16, borderRadius: 10, fontSize: 15, fontWeight: 600, background: '#6366f1', color: '#fff', border: 'none', cursor: 'pointer' }}>Send message →</button>
          </form>
        </div>
      )}
    </div>
  );
}`,
    python: `#!/usr/bin/env python3
"""
Luminary Studio — FastAPI Backend
Run: uvicorn main:app --reload --port 8000
"""
from __future__ import annotations
import os
from datetime import datetime
from typing import Optional
from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr

app = FastAPI(title="Luminary Studio API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("ALLOWED_ORIGINS", "*").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Pydantic Models ──────────────────────────────────────────────────────────
class ContactForm(BaseModel):
    name: str
    email: str
    budget: Optional[str] = None
    message: str

class TeamMember(BaseModel):
    name: str
    role: str
    initials: str

class Project(BaseModel):
    title: str
    type: str
    tags: list[str]

class SiteStats(BaseModel):
    projects: int
    satisfaction: int
    years: int

# ─── In-Memory Data ──────────────────────────────────────────────────────────
TEAM: list[TeamMember] = [
    TeamMember(name="Sofia Reyes", role="Co-founder & Creative Director", initials="SR"),
    TeamMember(name="Marcus Klein", role="Co-founder & CTO", initials="MK"),
    TeamMember(name="Aisha Ibrahim", role="Head of Product Design", initials="AI"),
    TeamMember(name="Jake Park", role="Lead Engineer", initials="JP"),
]

PROJECTS: list[Project] = [
    Project(title="Velox Finance", type="Fintech dashboard", tags=["Branding", "Web App", "API"]),
    Project(title="GreenHouse AI", type="Climate-tech platform", tags=["Design", "Dev", "Motion"]),
    Project(title="Orion Apparel", type="E-commerce redesign", tags=["E-commerce", "UX"]),
    Project(title="Axiom Health", type="Patient portal", tags=["Healthcare", "SaaS"]),
]

contact_submissions: list[dict] = []

# ─── Routes ──────────────────────────────────────────────────────────────────
@app.get("/api/health")
def health_check():
    return {"status": "ok", "timestamp": datetime.utcnow().isoformat(), "service": "luminary-api"}

@app.get("/api/stats", response_model=SiteStats)
def get_stats():
    return SiteStats(projects=140, satisfaction=98, years=12)

@app.get("/api/team", response_model=list[TeamMember])
def get_team():
    return TEAM

@app.get("/api/work", response_model=list[Project])
def get_work(limit: int = 10):
    return PROJECTS[:limit]

@app.post("/api/contact", status_code=201)
def submit_contact(form: ContactForm, background_tasks: BackgroundTasks):
    if len(form.message) < 20:
        raise HTTPException(status_code=422, detail="Message must be at least 20 characters")
    submission = {
        "id": len(contact_submissions) + 1,
        "name": form.name,
        "email": form.email,
        "budget": form.budget,
        "message": form.message,
        "submitted_at": datetime.utcnow().isoformat(),
    }
    contact_submissions.append(submission)
    background_tasks.add_task(send_notification_email, form)
    return {"success": True, "message": "Thank you! We'll be in touch within 24 hours.", "id": submission["id"]}

@app.get("/api/contact/submissions")
def list_submissions(api_key: str = ""):
    if api_key != os.getenv("ADMIN_API_KEY", "dev-key"):
        raise HTTPException(status_code=403, detail="Forbidden")
    return contact_submissions

# ─── Background Tasks ─────────────────────────────────────────────────────────
def send_notification_email(form: ContactForm):
    """Send notification email — integrate with SendGrid/Resend in production."""
    print(f"[email] New contact from {form.name} <{form.email}>: {form.message[:60]}...")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=int(os.getenv("PORT", 8000)), reload=True)`,
  },
];
