import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Stars, Sparkles } from '@react-three/drei'
import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { ArrowUpRight, Menu } from 'lucide-react'
import './App.css'

function Core() {
  const core = useRef()
  const outerRing = useRef()
  const innerRing = useRef()
  const crystal = useRef()

  useFrame((state, delta) => {
    const scroll = window.scrollY || 0
    const progress = Math.min(scroll / 700, 1)

    if (core.current) {
      core.current.rotation.y += delta * 0.18
      core.current.rotation.x += delta * 0.08
      core.current.position.y = -progress * 1.5
      core.current.scale.setScalar(1 - progress * 0.25)
    }

    if (outerRing.current) {
      outerRing.current.rotation.x += delta * 0.12
      outerRing.current.rotation.y += delta * 0.2
    }

    if (innerRing.current) {
      innerRing.current.rotation.x -= delta * 0.16
      innerRing.current.rotation.z += delta * 0.12
    }

    if (crystal.current) {
      crystal.current.rotation.y -= delta * 0.25
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.35}>
      <group ref={core}>
        <mesh ref={crystal}>
          <icosahedronGeometry args={[1.15, 2]} />
          <meshPhysicalMaterial
            color="#b8b8b8"
            metalness={0.95}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        <mesh ref={outerRing}>
          <torusGeometry args={[2, 0.025, 20, 180]} />
          <meshStandardMaterial
            color="#c5a46d"
            metalness={1}
            roughness={0.25}
          />
        </mesh>

        <mesh ref={innerRing} rotation={[1.1, 0.4, 0.7]}>
          <torusGeometry args={[1.65, 0.018, 16, 150]} />
          <meshStandardMaterial
            color="#a5a5a5"
            metalness={0.95}
            roughness={0.2}
          />
        </mesh>

        <mesh rotation={[0.8, 0.3, 0]}>
          <torusGeometry args={[2.35, 0.008, 8, 180]} />
          <meshStandardMaterial color="#777777" metalness={1} />
        </mesh>

        <Sparkles
          count={45}
          scale={5}
          size={2}
          speed={0.3}
          opacity={0.65}
          color="#c5a46d"
        />
      </group>
    </Float>
  )
}

function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 42 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.7} />

      <directionalLight position={[4, 5, 5]} intensity={3} />

      <pointLight
        position={[-4, -2, 3]}
        intensity={35}
        color="#c5a46d"
      />

      <pointLight
        position={[4, 2, -3]}
        intensity={20}
        color="#b5c0cc"
      />

      <Stars
        radius={70}
        depth={40}
        count={1200}
        factor={3}
        fade
        speed={0.4}
      />

      <Core />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.45}
      />
    </Canvas>
  )
}

const domains = [
  {
    number: '01',
    title: 'ARTIFICIAL INTELLIGENCE',
    description:
      'Explore the intelligence shaping tomorrow through machine learning and intelligent systems.',
    tag: 'INTELLIGENCE',
    symbol: 'AI',
  },
  {
    number: '02',
    title: 'ROBOTICS',
    description:
      'Discover the intersection of engineering, automation and human creativity.',
    tag: 'ENGINEERING',
    symbol: 'RX',
  },
  {
    number: '03',
    title: 'SPACE EXPLORATION',
    description:
      'Go beyond known boundaries and explore the possibilities of the universe.',
    tag: 'DISCOVERY',
    symbol: '∞',
  },
]

function EventCard({ number, title, category, description, symbol }) {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()

    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = ((y - centerY) / centerY) * -8
    const rotateY = ((x - centerX) / centerX) * 8

    cardRef.current.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-8px)
    `

    cardRef.current.style.setProperty(
      '--mouse-x',
      `${x}px`
    )

    cardRef.current.style.setProperty(
      '--mouse-y',
      `${y}px`
    )
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return

    cardRef.current.style.transform =
      'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)'
  }

  return (
    <motion.article
      ref={cardRef}
      className="event-3d-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="event-card-top">
        <span>{number} / 04</span>
        <span>{category}</span>
      </div>

      <div className="event-visual">
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />

        <div className="visual-core">
          {symbol}
        </div>
      </div>

      <div className="event-card-bottom">
        <h3>{title}</h3>
        <p>{description}</p>

        <span className="event-explore">
          DISCOVER MORE <ArrowUpRight size={16} />
        </span>
      </div>
    </motion.article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <main>
      <nav className="navbar">
       <a href="#why-techfest" onClick={() => setMenuOpen(false)}>
  Why Techfest
</a>
<a href="#showcase" onClick={() => setMenuOpen(false)}>
  Showcase
</a>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
  <a href="#experience" onClick={() => setMenuOpen(false)}>
    Experience
  </a>

  <a href="#about" onClick={() => setMenuOpen(false)}>
    About
  </a>

  <a href="#domains" onClick={() => setMenuOpen(false)}>
    Domains
  </a>
</div>

        <a href="#explore" className="nav-button">
          ENTER THE FUTURE <ArrowUpRight size={16} />
        </a>

        <button
  className="menu-button"
  aria-label="Toggle navigation"
  aria-expanded={menuOpen}
  onClick={() => setMenuOpen(!menuOpen)}
>
  {menuOpen ? '✕' : <Menu />}
</button>
      </nav>

      <section className="hero" id="experience">
        <div className="hero-content">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            IIT BOMBAY PRESENTS · THE FUTURE IS HERE
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            BEYOND
            <br />
            <span>DIMENSIONS.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            Step into a universe where imagination meets innovation.
            Explore the boundaries of technology and discover what lies beyond.
          </motion.p>

          <motion.a
            href="#domains"
            className="explore-button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            EXPLORE THE EXPERIENCE <ArrowUpRight size={18} />
          </motion.a>
        </div>

        <div className="scene-container">
          <Scene />
        </div>

        <div className="hero-bottom">
          <span>01 / 03 — THE NEW REALITY</span>
          <span>DRAG TO INTERACT ↗</span>
        </div>

        <div className="vertical-text">ENGINEER THE IMPOSSIBLE</div>
      </section>

      <motion.section
        className="intro-section"
        id="about"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <p className="eyebrow">A NEW ERA OF POSSIBILITIES</p>

        <h2>
          THE FUTURE
          <br />
          IS <span>NOT A DESTINATION.</span>
        </h2>

        <p>
          It is something we create. Discover a world driven by creativity,
          science, technology and limitless imagination.
        </p>
      </motion.section>

      <section className="domains-section" id="domains">
        <div className="domains-heading">
          <div>
            <p className="eyebrow">EXPLORE THE POSSIBILITIES</p>
            <h2>
              WORLDS
              <br />
              <span>BEYOND LIMITS.</span>
            </h2>
          </div>

          <p className="domains-intro">
            Three fields. Infinite possibilities.
            Discover the technologies transforming our world.
          </p>
        </div>

        <div className="domain-grid">
          {domains.map((domain, index) => (
            <motion.article
              className="domain-card"
              key={domain.number}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              whileHover={{ y: -12 }}
            >
              <div className="card-top">
                <span>{domain.number} / 03</span>
                <span>{domain.tag}</span>
              </div>

              <div className="card-symbol">
                <span>{domain.symbol}</span>
              </div>

              <div className="card-bottom">
                <h3>{domain.title}</h3>
                <p>{domain.description}</p>
                <span className="card-arrow">
                  EXPLORE <ArrowUpRight size={17} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
          {/* TECHFEST EXPERIENCE */}

<section className="experience-section" id="events">

  <div className="experience-heading">
    <div>
      <p className="eyebrow">MORE THAN AN EVENT</p>
      <h2>
        EXPERIENCE
        <br />
        <span>THE EXTRAORDINARY.</span>
      </h2>
    </div>

    <p>
      From groundbreaking innovations to exciting challenges,
      discover different ways to experience the world of technology.
    </p>
  </div>

  <div className="experience-list">

    <motion.div
      className="experience-item"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <span className="experience-number">01</span>

      <div className="experience-info">
        <span>CHALLENGE YOUR LIMITS</span>
        <h3>COMPETITIONS</h3>
        <p>
          Put your creativity, technical knowledge and problem-solving
          skills to the test through exciting challenges.
        </p>
      </div>

      <span className="experience-symbol">01 / C</span>
    </motion.div>

    <motion.div
      className="experience-item"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <span className="experience-number">02</span>

      <div className="experience-info">
        <span>SEE INNOVATION UP CLOSE</span>
        <h3>EXHIBITIONS</h3>
        <p>
          Explore futuristic ideas, engineering marvels and
          creative technological demonstrations.
        </p>
      </div>

      <span className="experience-symbol">02 / E</span>
    </motion.div>

    <motion.div
      className="experience-item"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <span className="experience-number">03</span>

      <div className="experience-info">
        <span>LEARN BY BUILDING</span>
        <h3>WORKSHOPS</h3>
        <p>
          Discover new technologies, develop practical skills
          and learn through hands-on experiences.
        </p>
      </div>

      <span className="experience-symbol">03 / W</span>
    </motion.div>

    <motion.div
      className="experience-item"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <span className="experience-number">04</span>

      <div className="experience-info">
        <span>IDEAS THAT INSPIRE</span>
        <h3>TECH TALKS</h3>
        <p>
          Explore emerging ideas and perspectives shaping
          the future of science and technology.
        </p>
      </div>

      <span className="experience-symbol">04 / T</span>
    </motion.div>

  </div>
</section>
{/* INTERACTIVE 3D SHOWCASE */}

<section className="showcase-section" id="showcase">

  <div className="showcase-heading">
    <p className="eyebrow">A CLOSER LOOK</p>

    <h2>
      ENTER THE
      <br />
      <span>EXPERIENCE.</span>
    </h2>

    <p>
      Discover the ideas, challenges and innovations
      that push the boundaries of possibility.
    </p>
  </div>

  <div className="showcase-grid">

    <EventCard
      number="01"
      category="AUTONOMOUS SYSTEMS"
      title="ROBOTICS ARENA"
      description="Explore intelligent machines, automation and the future of engineering."
      symbol="R"
    />

    <EventCard
      number="02"
      category="INTELLIGENT FUTURES"
      title="AI FRONTIER"
      description="Discover machine intelligence and the technologies transforming tomorrow."
      symbol="AI"
    />

    <EventCard
      number="03"
      category="BEYOND EARTH"
      title="COSMIC FRONTIER"
      description="Explore space, astronomy and the mysteries beyond our planet."
      symbol="∞"
    />

    <EventCard
      number="04"
      category="CREATIVE ENGINEERING"
      title="INNOVATION LAB"
      description="Experience experimental ideas and creative engineering concepts."
      symbol="✳"
    />

  </div>

</section>

      <section className="explore-section" id="explore">
        <p className="eyebrow">DISCOVER WHAT'S NEXT</p>
        <h2>THINK. CREATE. TRANSFORM.</h2>

        <a href="#experience" className="explore-button">
          BACK TO THE BEGINNING <ArrowUpRight size={18} />
        </a>
      </section>

      <footer>
        <span>TECHFEST · IIT BOMBAY</span>
        <span>ENGINEER THE IMPOSSIBLE © 2026</span>
      </footer>
    </main>
  )
}

export default App