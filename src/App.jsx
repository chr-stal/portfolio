import { useState, useEffect, useRef } from 'react'

// ─── Data ────────────────────────────────────────────────────────────────────

const di = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`
const si = (slug) => `https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${slug}.svg`

const SKILLS = [
  { name: 'Python',         icon: di('python/python-original.svg') },
  { name: 'DynamoDB',       icon: si('amazondynamodb') },
  { name: 'Java',           icon: di('java/java-original.svg') },
  { name: 'Lambda',         icon: si('awslambda') },
  { name: 'Docker',         icon: di('docker/docker-original.svg') },
  { name: 'EC2',            icon: si('amazonec2') },
  { name: 'C++',            icon: di('cplusplus/cplusplus-original.svg') },
  { name: 'S3',             icon: si('amazons3') },
  { name: 'Kubernetes',     icon: di('kubernetes/kubernetes-plain.svg') },
  { name: 'SQS / SNS',      icon: si('amazonsqs') },
  { name: 'Linux',          icon: di('linux/linux-original.svg') },
  { name: 'CloudWatch',     icon: si('amazoncloudwatch') },
  { name: 'Git',            icon: di('git/git-original.svg') },
  { name: 'Anthropic API',  icon: si('anthropic') },
  { name: 'SQL',            icon: di('postgresql/postgresql-original.svg') },
  { name: 'macOS',          icon: si('apple') },
  { name: 'NoSQL',          icon: di('mongodb/mongodb-original.svg') },
  { name: 'Windows',        icon: si('windows') },
  { name: 'Bash',           icon: di('bash/bash-original.svg') },
  { name: 'GitHub',         icon: di('github/github-original.svg') },
  { name: 'VS Code',        icon: di('vscode/vscode-original.svg') },
]

const PROJECTS = [
  {
    name: 'Stealth',
    description: "Architecting and building full-stack systems for an early-stage consumer mobile app, owning both native iOS frontend and RESTful backend layers. Collaborating with a small, self-directed engineering team to ship MVP features, balancing speed with a schema-forward data model built for future scale",
    tech: ['IOS', 'Anthropic API', 'Prompt Engineering', 'React'],
    liveUrl: '#',
    codeUrl: 'https://github.com/chr-stal',
    color: '#e8eef5',
  },
  {
    name: 'Resume Tailor',
    description: 'LLM agent that customizes resumes to job descriptions via a four-stage, checkpointed pipeline (review → approve → apply → build) with human-in-the-loop approval gates. Structured-output prompt anchors all edits to verbatim source substrings, preventing hallucinated experience.',
    tech: ['Python', 'Anthropic API', 'Prompt Engineering', 'Agent Orchestration'],
    liveUrl: 'https://resume-tailor-demo.fly.dev/',
    codeUrl: 'https://github.com/chr-stal/resume-tailor',
    color: '#fde8f0',
  },
  // {
  //   name: 'Coming Soon ✦',
  //   description: "Something backend, something distributed, something that probably involves rate limiting. Stay tuned — this one's in the works",
  //   tech: ['Java', 'Cloud Infrastructure'],
  //   liveUrl: '#',
  //   codeUrl: 'https://github.com/chr-stal',
  //   color: '#eef5e8',
  // },
]

const EXPERIENCES = [
  {
    role: 'Software Development Engineer II',
    company: 'Amazon Web Services: DynamoDB · Seattle, WA',
    period: 'Sep 2020 – Nov 2024',
    description: "Building distributed database infrastructure at global scale. Some key projects include: \n \n redesigned rate limiting for multi-tenant traffic isolation, architected a rate-limited REST API projected to save $150M/year in migration costs, and diagnosed a thread pool contention bug that reduced contention by 97% with zero customer impact. Led cross-team architecture reviews, operational-level incident response, and mentored new interns and new hires.",
    anim: 'database',
  },
  {
    role: 'Software Engineer Intern: Mixed Reality',
    company: 'Applied Research Associates · Niceville, FL',
    period: 'Jun – Aug 2019',
    description: 'Developed interactive 3D simulations of vulnerability/lethality models on Microsoft HoloLens, enabling multi-device shared experiences via spatial mapping, networked messaging, and world anchors.',
    anim: 'hololens',
  },
  {
    role: 'Software Engineer Intern: Simulation & Visualization',
    company: 'Applied Research Associates · Niceville, FL',
    period: 'Jun – Aug 2018',
    description: "Built a GUI-based plugin for visualizing high-dimensional 3D simulation data (multi-material, large-deformation, strong shockwave physics) in a local testing framework; implemented post-processing and visualization pipelines.",
    anim: 'shockwave',
  },
]

// ─── Glitch Text Hook ────────────────────────────────────────────────────────

const GLITCH_CHARS = '!@#$%^&*{}[]<>?/\\|~`'
const TARGET_TEXT = 'backend engineer & distributed systems'

function useGlitchText(target) {
  const [text, setText] = useState('')
  const iterRef = useRef(0)
  const frameRef = useRef(null)

  useEffect(() => {
    let iteration = 0

    const animate = () => {
      setText(
        target
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' '
            if (idx < iteration) return target[idx]
            return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
          })
          .join('')
      )
      if (iteration < target.length) {
        iteration += 0.4
        frameRef.current = setTimeout(animate, 40)
      }
    }

    const delay = setTimeout(animate, 600)
    return () => {
      clearTimeout(delay)
      clearTimeout(frameRef.current)
    }
  }, [target])

  return text
}

// ─── 3-D Skill Sphere ────────────────────────────────────────────────────────

function SkillSphere({ skills }) {
  const containerRef = useRef(null)
  const animRef = useRef(null)
  const rotX = useRef(0.003)
  const rotY = useRef(0.006)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const items = Array.from(container.querySelectorAll('.skill-item'))
    const n = items.length
    const radius = 190

    // Fibonacci sphere placement
    const positions = items.map((_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      return {
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
      }
    })

    let angleX = 0
    let angleY = 0

    const render = () => {
      angleX += rotX.current
      angleY += rotY.current

      const cosX = Math.cos(angleX), sinX = Math.sin(angleX)
      const cosY = Math.cos(angleY), sinY = Math.sin(angleY)

      positions.forEach(({ x, y, z }, i) => {
        // Rotate around Y axis
        const rx1 = x * cosY - z * sinY
        const ry1 = y
        const rz1 = x * sinY + z * cosY
        // Rotate around X axis
        const rx2 = rx1
        const ry2 = ry1 * cosX - rz1 * sinX
        const rz2 = ry1 * sinX + rz1 * cosX

        const scale = (rz2 + radius * 1.5) / (radius * 2.5)
        items[i].style.transform = `translate3d(${rx2}px, ${ry2}px, 0) scale(${scale})`
        items[i].style.opacity = 0.4 + scale * 0.6
        items[i].style.zIndex = Math.round(scale * 100)
      })

      animRef.current = requestAnimationFrame(render)
    }

    render()

    // Pause on hover
    const pause = () => { rotX.current = 0; rotY.current = 0 }
    const resume = () => { rotX.current = 0.003; rotY.current = 0.006 }
    container.addEventListener('mouseenter', pause)
    container.addEventListener('mouseleave', resume)

    return () => {
      cancelAnimationFrame(animRef.current)
      container.removeEventListener('mouseenter', pause)
      container.removeEventListener('mouseleave', resume)
    }
  }, [])

  return (
    <div className="sphere-container" ref={containerRef}>
      {skills.map((skill) => (
        <div key={skill.name} className="skill-item">
          {skill.icon
            ? <img src={skill.icon} alt={skill.name} />
            : <span className="skill-badge" style={{'--badge-color': skill.color}}>{skill.badge}</span>
          }
          <span>{skill.name}</span>
        </div>
      ))}
    </div>
  )
}

// ─── Navbar ──────────────────────────────────────────────────────────────────

// ─── Experience Animations ───────────────────────────────────────────────────

function DatabaseAnim() {
  return (
    <svg className="exp-anim" viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Cylinder body */}
      <rect x="12" y="24" width="56" height="47" fill="#fde8f0"/>
      {/* Grid lines */}
      <line x1="12" y1="36" x2="68" y2="36" stroke="#f4a7b9" strokeWidth="0.6" opacity="0.6"/>
      <line x1="12" y1="48" x2="68" y2="48" stroke="#f4a7b9" strokeWidth="0.6" opacity="0.6"/>
      <line x1="12" y1="60" x2="68" y2="60" stroke="#f4a7b9" strokeWidth="0.6" opacity="0.6"/>
      {/* Data rows — animated fill */}
      <rect x="18" y="28" rx="2" height="5" width="44" fill="#e8759a" className="db-row db-r1"/>
      <rect x="18" y="40" rx="2" height="5" width="44" fill="#e8759a" className="db-row db-r2"/>
      <rect x="18" y="52" rx="2" height="5" width="44" fill="#e8759a" className="db-row db-r3"/>
      <rect x="18" y="63" rx="2" height="5" width="44" fill="#e8759a" className="db-row db-r4"/>
      {/* Bottom ellipse */}
      <ellipse cx="40" cy="71" rx="28" ry="8" fill="#f7c5d0"/>
      {/* Top ellipse — drawn last so it sits on top */}
      <ellipse cx="40" cy="24" rx="28" ry="8" fill="#f4a7b9"/>
      {/* Data packets falling from above */}
      <circle cx="29" cy="7"  r="3.5" fill="#f4a7b9" className="db-p db-p1"/>
      <circle cx="51" cy="7"  r="3"   fill="#f7c5d0" className="db-p db-p2"/>
      <circle cx="40" cy="3"  r="2.5" fill="#f4a7b9" className="db-p db-p3"/>
    </svg>
  )
}

function HololensAnim() {
  return (
    <svg className="exp-anim" viewBox="0 0 100 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Outer visor arc — top */}
      <path d="M6 36 C6 16 94 16 94 36" stroke="#38bdf8" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      {/* Outer visor arc — bottom */}
      <path d="M6 36 C6 56 94 56 94 36" stroke="#38bdf8" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      {/* Left lens */}
      <ellipse cx="27" cy="36" rx="17" ry="13" stroke="#38bdf8" strokeWidth="1.8" fill="rgba(56,189,248,0.07)"/>
      {/* Right lens */}
      <ellipse cx="73" cy="36" rx="17" ry="13" stroke="#38bdf8" strokeWidth="1.8" fill="rgba(56,189,248,0.07)"/>
      {/* Bridge */}
      <line x1="44" y1="36" x2="56" y2="36" stroke="#38bdf8" strokeWidth="2"/>
      {/* Scan line sweeping across both lenses */}
      <line x1="12" y1="36" x2="88" y2="36" stroke="#7dd3fc" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" className="holo-scan"/>
      {/* Holographic cube in left lens */}
      <g className="holo-cube">
        <rect x="19" y="29" width="16" height="14" stroke="#38bdf8" strokeWidth="1.2" fill="rgba(56,189,248,0.1)"/>
        <line x1="19" y1="29" x2="23" y2="25" stroke="#38bdf8" strokeWidth="0.9" opacity="0.5"/>
        <line x1="35" y1="29" x2="39" y2="25" stroke="#38bdf8" strokeWidth="0.9" opacity="0.5"/>
        <line x1="35" y1="43" x2="39" y2="39" stroke="#38bdf8" strokeWidth="0.9" opacity="0.5"/>
        <line x1="19" y1="43" x2="23" y2="39" stroke="#38bdf8" strokeWidth="0.9" opacity="0.5"/>
        <rect x="23" y="25" width="16" height="14" stroke="#38bdf8" strokeWidth="0.8" fill="none" opacity="0.3"/>
      </g>
      {/* Rotating diamond in right lens */}
      <g className="holo-diamond" style={{transformOrigin: '73px 36px'}}>
        <polygon points="73,25 84,36 73,47 62,36" stroke="#7dd3fc" strokeWidth="1.4" fill="rgba(125,211,252,0.15)"/>
        <line x1="62" y1="36" x2="84" y2="36" stroke="#7dd3fc" strokeWidth="0.8" opacity="0.4"/>
        <line x1="73" y1="25" x2="73" y2="47" stroke="#7dd3fc" strokeWidth="0.8" opacity="0.4"/>
      </g>
      {/* Corner tick marks */}
      <line x1="12" y1="26" x2="12" y2="30" stroke="#38bdf8" strokeWidth="1" opacity="0.5"/>
      <line x1="88" y1="26" x2="88" y2="30" stroke="#38bdf8" strokeWidth="1" opacity="0.5"/>
      <line x1="12" y1="42" x2="12" y2="46" stroke="#38bdf8" strokeWidth="1" opacity="0.5"/>
      <line x1="88" y1="42" x2="88" y2="46" stroke="#38bdf8" strokeWidth="1" opacity="0.5"/>
    </svg>
  )
}

function ShockwaveAnim() {
  return (
    <svg className="exp-anim" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Expanding shockwave rings */}
      <circle cx="40" cy="40" r="6" stroke="#fb923c" strokeWidth="2.5"  className="sw-ring sw-r1"/>
      <circle cx="40" cy="40" r="6" stroke="#f97316" strokeWidth="2"    className="sw-ring sw-r2"/>
      <circle cx="40" cy="40" r="6" stroke="#fdba74" strokeWidth="1.5"  className="sw-ring sw-r3"/>
      {/* Ground shockwave ring (ellipse) */}
      <ellipse cx="40" cy="56" rx="6" ry="3" stroke="#f97316" strokeWidth="1.2" opacity="0.6" className="sw-ground"/>
      {/* Impact particles */}
      <circle cx="40" cy="40" r="2.5" fill="#fb923c" className="sw-pt pt-1"/>
      <circle cx="40" cy="40" r="2"   fill="#fdba74" className="sw-pt pt-2"/>
      <circle cx="40" cy="40" r="2"   fill="#fb923c" className="sw-pt pt-3"/>
      <circle cx="40" cy="40" r="1.5" fill="#fdba74" className="sw-pt pt-4"/>
      <circle cx="40" cy="40" r="2"   fill="#fb923c" className="sw-pt pt-5"/>
      <circle cx="40" cy="40" r="1.5" fill="#fcd34d" className="sw-pt pt-6"/>
      <circle cx="40" cy="40" r="2.5" fill="#fb923c" className="sw-pt pt-7"/>
      <circle cx="40" cy="40" r="2"   fill="#fdba74" className="sw-pt pt-8"/>
      {/* Core */}
      <circle cx="40" cy="40" r="5" fill="#fb923c" className="sw-core"/>
      <circle cx="40" cy="40" r="2.5" fill="#fff7ed"/>
    </svg>
  )
}

function ExpAnim({ type }) {
  if (type === 'database') return <DatabaseAnim />
  if (type === 'hololens') return <HololensAnim />
  if (type === 'shockwave') return <ShockwaveAnim />
  return null
}

// ─── Navbar ──────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['About', 'Projects', 'Experience', 'Skills']

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-logo" onClick={() => scrollTo('about')}>CW ✦</div>
      <button className="nav-burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="menu">
        <span /><span /><span />
      </button>
      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {links.map((l) => (
          <li key={l}>
            <button onClick={() => scrollTo(l)}>{l}</button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function Hero() {
  const glitch = useGlitchText(TARGET_TEXT)

  return (
    <section id="about" className="hero">
      <div className="hero-content">
        <p className="hero-greeting">welcome! ✦✦✦✦✦✦✦✦✦✦✦✦✦✦✦✦✦</p>
        <h1 className="hero-name">Christal Whitt</h1>
        <p className="hero-tagline" aria-label={TARGET_TEXT}>{glitch || ' '}</p>
        <p className="hero-bio">
          i'm a backend engineer with expertise in building large-scale distributed systems and database
          infrastructure at AWS: rate limiting, multi-tenant isolation, and service reliability
          at millions of requests per second. <br/> <br/>
          currently creating some cool projects! stay tuned for more!✦
        </p>
        <div className="hero-buttons">
          <a href="https://drive.google.com/file/d/1rD3_-7cVDeyW3pgNLnJSXBo2xAGLsyV2/view?usp=sharing" className="btn btn-primary">Resume ↗</a>
          <a href="mailto:christalnwhitt@gmail.com" className="btn btn-secondary">Say hi! ✉</a>
        </div>
      </div>

      {/* Scrapbook panel */}
      <div className="scrapbook-panel">
        <div className="notebook">
          <div className="notebook-spiral">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="spiral-ring" />
            ))}
          </div>
          <div className="notebook-content">
            <div className="polaroid">
              <div className="polaroid-photo">
                <img src="/Christal.png" alt="Christal" style={{ width: '250%', height: '250%', objectFit: 'cover' }} />
              </div>
              <p className="polaroid-caption">BECKLER PEAK, SEATTLE ♡</p>
            </div>
            <p className="notebook-note">
              "There are 2 hard problems in computer science: cache invalidation, naming things, and off-by-1 errors." ✦
            </p>
          </div>
        </div>

        {/* Stickers */}
        {/* <div className="sticker sticker-1">⭐</div>
        <div className="sticker sticker-2">🍓</div>
        <div className="sticker sticker-3">🥝</div>
        <div className="sticker sticker-4">🌸</div>
        <div className="sticker sticker-5">✦</div>
        <div className="sticker sticker-6">🎀</div> */}
        <div className="sticker sticker-1">✦</div>
        <div className="sticker sticker-2">✦</div>
        <div className="sticker sticker-3">✦</div>
        <div className="sticker sticker-4">✦</div>
        <div className="sticker sticker-5">✦</div>
        <div className="sticker sticker-6">✦</div>
      </div>
    </section>
  )
}

// ─── Projects ────────────────────────────────────────────────────────────────

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <h2 className="section-title">Projects <span className="title-deco">✦</span></h2>
      {/* <p className="section-sub">things I've built (or am building)</p> */}
      <div className="projects-grid">
        {PROJECTS.map((p) => (
          <div key={p.name} className="project-card" style={{ '--card-bg': p.color }}>
            <div className="project-card-inner">
              <div className="project-tape" />
              <h3 className="project-name">{p.name}</h3>
              <p className="project-desc">{p.description}</p>
              <div className="project-tags">
                {p.tech.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              <div className="project-actions">
                <a href={p.liveUrl} className="btn btn-small btn-primary">Demo ↗</a>
                <a href={p.codeUrl} className="btn btn-small btn-outline">Code &lt;/&gt;</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Experience ───────────────────────────────────────────────────────────────

function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <h2 className="section-title">Experience <span className="title-deco">✦</span></h2>
      {/* <p className="section-sub">where I've been</p> */}
      <div className="timeline">
        {EXPERIENCES.map((e, i) => (
          <div key={i} className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-card">
              <div className="tape tape-small" />
              <div className="timeline-header">
                <h3>{e.role}</h3>
                <span className="company-badge">{e.company}</span>
              </div>
              <p className="timeline-period">{e.period}</p>
              <p className="timeline-desc">{e.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Skills ──────────────────────────────────────────────────────────────────

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <h2 className="section-title">Skills <span className="title-deco">✦</span></h2>
      {/* <p className="section-sub">hover to pause the universe</p> */}
      <SkillSphere skills={SKILLS} />
    </section>
  )
}

// ─── Footer ──────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-name">Christal Whitt</p>
      <div className="footer-links">
        <a href="https://github.com/chr-stal" target="_blank" rel="noreferrer">GitHub</a>
        <span>·</span>
        <a href="https://linkedin.com/in/christal-whitt" target="_blank" rel="noreferrer">LinkedIn</a>
        <span>·</span>
        <a href="mailto:christalnwhitt@gmail.com">Email</a>
      </div>
      <p className="footer-note">made with ♡ & too much coffee · {new Date().getFullYear()}</p>
    </footer>
  )
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
      </main>
      <Footer />
    </>
  )
}
