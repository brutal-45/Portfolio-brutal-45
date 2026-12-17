'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { addCollection, Icon } from '@iconify/react'
import checkBold from '@iconify-icons/ph/check-bold'
import linkBold from '@iconify-icons/ph/link-bold'
import shareNetworkBold from '@iconify-icons/ph/share-network-bold'
import githubLogoBold from '@iconify-icons/ph/github-logo-bold'
import linkedinLogoBold from '@iconify-icons/ph/linkedin-logo-bold'
import coffeeFill from '@iconify-icons/ph/coffee-fill'
import rocketLaunchFill from '@iconify-icons/ph/rocket-launch-fill'
import codeBold from '@iconify-icons/ph/code-bold'
import arrowUpRightBold from '@iconify-icons/ph/arrow-up-right-bold'
import mapPinFill from '@iconify-icons/ph/map-pin-fill'
import envelopeSimpleFill from '@iconify-icons/ph/envelope-simple-fill'
import bracketsCurlyBold from '@iconify-icons/ph/brackets-curly-bold'
import windBold from '@iconify-icons/ph/wind-bold'
import sparkleFill from '@iconify-icons/ph/sparkle-fill'
import bookOpenBold from '@iconify-icons/ph/book-open-bold'
import musicNotesFill from '@iconify-icons/ph/music-notes-fill'
import databaseFill from '@iconify-icons/ph/database-fill'
import heartFill from '@iconify-icons/ph/heart-fill'
import arrowRightBold from '@iconify-icons/ph/arrow-right-bold'
import gitCommitBold from '@iconify-icons/ph/git-commit-bold'
import usersThreeBold from '@iconify-icons/ph/users-three-bold'
import smileyWinkFill from '@iconify-icons/ph/smiley-wink-fill'
import starFill from '@iconify-icons/ph/star-fill'
import userPlusBold from '@iconify-icons/ph/user-plus-bold'
import bugBeetleBold from '@iconify-icons/ph/bug-beetle-bold'
import articleBold from '@iconify-icons/ph/article-bold'
import hashBold from '@iconify-icons/ph/hash-bold'

addCollection({
  prefix: 'ph',
  icons: {
    'check-bold': checkBold,
    'link-bold': linkBold,
    'share-network-bold': shareNetworkBold,
    'github-logo-bold': githubLogoBold,
    'linkedin-logo-bold': linkedinLogoBold,
    'coffee-fill': coffeeFill,
    'rocket-launch-fill': rocketLaunchFill,
    'code-bold': codeBold,
    'arrow-up-right-bold': arrowUpRightBold,
    'map-pin-fill': mapPinFill,
    'envelope-simple-fill': envelopeSimpleFill,
    'brackets-curly-bold': bracketsCurlyBold,
    'wind-bold': windBold,
    'sparkle-fill': sparkleFill,
    'book-open-bold': bookOpenBold,
    'music-notes-fill': musicNotesFill,
    'database-fill': databaseFill,
    'heart-fill': heartFill,
    'arrow-right-bold': arrowRightBold,
    'git-commit-bold': gitCommitBold,
    'users-three-bold': usersThreeBold,
    'smiley-wink-fill': smileyWinkFill,
    'star-fill': starFill,
    'user-plus-bold': userPlusBold,
    'bug-beetle-bold': bugBeetleBold,
    'article-bold': articleBold,
    'hash-bold': hashBold,
  },
})

function Tile({ className = '', children, delay = 0 }: { className?: string; children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      className={`tile ${className}`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.56, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SocialButton({ icon, label, href = '#' }: { icon: string; label: string; href?: string }) {
  return (
    <a href={href} aria-label={label} className="social-button">
      <Icon icon={icon} width="20" height="20" />
    </a>
  )
}

function Chip({ children, icon, className = '' }: { children: React.ReactNode; icon?: string; className?: string }) {
  return (
    <span className={`chip ${className}`}>
      {icon && <Icon icon={icon} width="15" height="15" />}
      {children}
    </span>
  )
}

export default function Home() {
  const [copied, setCopied] = useState(false)

  async function copyLink() {
    const url = window.location.href
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  async function sharePage() {
    if (navigator.share) {
      await navigator.share({ title: 'Viraj Jadhav', text: 'Viraj Jadhav · Developer, creator, and open-source contributor', url: window.location.href })
    } else {
      await copyLink()
    }
  }

  return (
    <main className="min-h-screen">
      <div className="container-shell">
        <header className="topbar">
          <a href="#top" className="brand-lockup" aria-label="Viraj Jadhav home">
            <span className="brand-mark">VJ</span>
            <span className="brand-name">viraj.jadhav</span>
          </a>
          <nav className="desktop-nav" aria-label="Portfolio navigation">
            <a href="#about">about</a>
            <a href="#stack">stack</a>
            <a href="#work">work</a>
            <a href="#workflow">workflow</a>
            <a href="#connect">connect</a>
          </nav>
          <div className="top-actions">
            <button onClick={copyLink} className="pill-button" aria-live="polite">
              <Icon icon={copied ? 'ph:check-bold' : 'ph:link-bold'} width="17" height="17" />
              {copied ? 'Copied' : 'Copy link'}
            </button>
            <button onClick={sharePage} className="icon-button" aria-label="Share this profile">
              <Icon icon="ph:share-network-bold" width="18" height="18" />
            </button>
          </div>
        </header>

        <section id="top" className="bento-grid" aria-label="Profile links and highlights">
          <Tile delay={0.04} className="profile-tile md:col-span-2 md:row-span-2">
            <div className="profile-top">
              <div className="avatar"><img src="/avatar-crop.jpeg" alt="Viraj Jadhav" /></div>
              <div className="availability"><span className="status-dot" /> Open to collaboration</div>
            </div>
            <div className="profile-copy">
              <h1>Viraj Jadhav</h1>
              <p className="role-line">Developer · Creator · Open-source contributor</p>
              <p className="bio">I build practical web products and AI tools—from student resources to an offline voice assistant. Currently building with BrutalTools and Nexus-LLM; open to learning, collaboration, and useful ideas.</p>
            </div>
            <div className="social-row">
              <SocialButton icon="ph:github-logo-bold" label="GitHub" href="https://github.com/brutal-45" />
              <SocialButton icon="ph:linkedin-logo-bold" label="LinkedIn" href="https://linkedin.com/in/brutal-45" />
              <SocialButton icon="ph:envelope-simple-fill" label="Email" href="mailto:creatorsports81@gmail.com" />
            </div>
          </Tile>

          <Tile delay={0.10} className="photo-tile md:col-span-2">
            <div className="photo-image" aria-hidden="true" />
            <div className="photo-gradient" aria-hidden="true" />
            <div className="photo-caption"><Icon icon="ph:code-bold" width="16" height="16" /> Ideas into software</div>
          </Tile>

          <Tile delay={0.16} className="now-playing-tile bg-ink text-white">
            <div className="tile-topline teal-line"><Icon icon="ph:code-bold" width="16" height="16" /><span>Building now</span></div>
            <div className="track-row">
              <div className="album-art"><Icon icon="ph:sparkle-fill" width="28" height="28" /></div>
              <div className="track-copy"><strong>Nexus Assistant</strong><span>Offline voice AI · Python</span></div>
            </div>
            <div className="player-bottom"><span className="timestamp">Local-first AI</span><span className="timestamp">Open source</span></div>
          </Tile>

          <Tile delay={0.22} className="stat-tile bg-teal text-white">
            <div className="stat-top"><Icon icon="ph:github-logo-bold" width="20" height="20" /><span className="trend-chip">GitHub</span></div>
            <div><div className="stat-number">30</div><div className="stat-caption">public repositories</div></div>
          </Tile>

          <Tile delay={0.28} className="project-tile md:col-span-2">
            <div className="project-icon"><Icon icon="ph:rocket-launch-fill" width="36" height="36" /></div>
            <div className="project-copy"><div className="eyebrow">Featured project</div><h2>Nexus Assistant</h2><div className="tag-row"><Chip icon="ph:code-bold">Python</Chip><Chip icon="ph:sparkle-fill">Offline AI</Chip><span className="live-tag"><span /> Live</span></div></div>
            <a className="round-arrow" href="https://github.com/brutal-45/Nexus-assistant" target="_blank" rel="noreferrer" aria-label="Open Nexus Assistant on GitHub"><Icon icon="ph:arrow-up-right-bold" width="19" height="19" /></a>
          </Tile>

          <Tile delay={0.34} className="map-tile">
            <svg className="street-map" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <path d="M-25 145 L42 98 L218 34" /><path d="M-10 32 L66 87 L215 174" /><path d="M50 -15 L92 73 L118 216" /><path d="M154 -10 L138 77 L167 215" /><path className="thin" d="M-10 181 L84 127 L224 119" /><path className="thin" d="M24 -8 L101 34 L224 63" />
            </svg>
            <div className="map-pin"><span><Icon icon="ph:map-pin-fill" width="20" height="20" /></span></div>
            <div className="map-bottom"><span className="map-chip"><Icon icon="ph:map-pin-fill" width="14" height="14" /> Online · worldwide</span><span className="local-time">Open source</span></div>
          </Tile>

          <Tile delay={0.40} className="newsletter-tile bg-apricot text-ink">
            <div className="newsletter-top"><span className="eyebrow ink-eyebrow">Open source</span><Icon icon="ph:github-logo-bold" width="21" height="21" /></div>
            <div><h2>Build in<br />the open</h2><p>Explore projects on GitHub</p></div>
          </Tile>

          <Tile delay={0.46} className="toolbox-tile md:col-span-2">
            <div className="eyebrow">Skills in my GitHub</div>
            <div className="toolbox-chips">
              <Chip icon="ph:brackets-curly-bold" className="purple-icon">TypeScript</Chip>
              <Chip icon="ph:code-bold" className="teal-icon">Python</Chip>
              <Chip icon="ph:code-bold" className="teal-icon">JavaScript</Chip>
              <Chip icon="ph:wind-bold" className="teal-icon">React / Next.js</Chip>
              <Chip icon="ph:wind-bold" className="teal-icon">Tailwind CSS</Chip>
              <Chip icon="ph:code-bold" className="apricot-icon">C · Shell</Chip>
              <Chip icon="ph:database-fill" className="teal-icon">Local AI · LLMs</Chip>
              <Chip icon="ph:git-commit-bold" className="apricot-icon">GitHub Actions</Chip>
            </div>
          </Tile>

          <Tile delay={0.52} className="email-tile md:col-span-2 bg-ink text-white">
            <div className="email-glow" aria-hidden="true" />
            <div className="email-copy"><h2>Let&apos;s make something</h2><p>Open to collaboration, open-source work, and interesting problems.</p></div>
            <a href="mailto:creatorsports81@gmail.com" className="say-hello">Say hello <Icon icon="ph:arrow-right-bold" width="17" height="17" /></a>
          </Tile>
        </section>

        <div className="readme-sections">
          <AboutReadme />
          <ArsenalReadme />
          <ProjectsReadme />
          <WorkflowReadme />
          <PhilosophyReadme />
          <FunReadme />
          <ConnectReadme />
        </div>

        <footer className="footer"><span>© {new Date().getFullYear()} Viraj Jadhav · @brutal-45</span><span>Made with <Icon icon="ph:heart-fill" width="13" height="13" /> and a bento grid</span></footer>
      </div>
    </main>
  )
}

function ReadmeSection({ id, number, label, title, copy, children }: { id: string; number: string; label: string; title: string; copy: string; children: React.ReactNode }) {
  return (
    <section id={id} className="readme-section">
      <div className="readme-heading">
        <div><div className="eyebrow">{number} / {label}</div><h2>{title}</h2></div>
        <p>{copy}</p>
      </div>
      {children}
    </section>
  )
}

function AboutReadme() {
  return (
    <ReadmeSection id="about" number="01" label="about me" title="A developer profile, without the corporate fog." copy="A quick introduction to the person behind @brutal-45: a developer and creator building useful tools and learning in public.">
      <div className="about-readme-grid">
        <div className="readme-card terminal-readme">
          <div className="terminal-bar"><span className="terminal-lights"><i /><i /><i /></span><span>brutal-45@github: ~</span><Icon icon="ph:code-bold" width="16" height="16" /></div>
          <div className="terminal-body">
            <div><span className="prompt">brutal-45@github</span><span className="path">:~$</span> <span>whoami</span></div>
            <div className="terminal-output"><span>USER</span><b>brutal-45</b><span>ROLE</span><b>Developer · Creator · Contributor</b><span>COMPANY</span><b>BrutalTools &amp; Nexus-LLM</b><span>STATUS</span><b className="green-text">● Open to collaboration</b><span>FOCUS</span><b>AI tools &amp; useful web apps</b><span>LEARNING</span><b>Always</b></div>
            <div><span className="prompt">brutal-45@github</span><span className="path">:~$</span> <span>echo $NEXT_MOVE</span></div>
            <div className="terminal-success">building useful things <span className="terminal-cursor" /></div>
          </div>
        </div>
        <div className="readme-card facts-card">
          <div className="facts-head"><span className="readme-card-label">current focus</span><Icon icon="ph:sparkle-fill" width="19" height="19" /></div>
          <ul className="facts-list"><li><span>01</span> Offline voice assistant and local LLMs</li><li><span>02</span> Practical AI and developer tools</li><li><span>03</span> Student-focused web products</li><li><span>04</span> Open-source projects and learning resources</li></ul>
        </div>
      </div>
    </ReadmeSection>
  )
}

const stackGroups = [
  { label: 'Languages in my repos', tone: 'violet', items: ['TypeScript', 'Python', 'JavaScript', 'HTML', 'CSS', 'C', 'Shell'] },
  { label: 'Web', tone: 'cyan', items: ['React', 'Next.js', 'Tailwind CSS', 'Vercel', 'GitHub Pages'] },
  { label: 'Current interests', tone: 'green', items: ['Local AI', 'Voice interfaces', 'LLM integrations', 'Education tools', 'Open source'] },
]

function ArsenalReadme() {
  return (
    <ReadmeSection id="stack" number="02" label="tech arsenal" title="Tools reflected in the work." copy="A focused snapshot based on public projects and profile details—not a list of every framework I have ever tried.">
      <div className="arsenal-layout">
        <div className="readme-card arsenal-card">{stackGroups.map((group) => <div className="stack-group" key={group.label}><div className={`stack-group-title ${group.tone}`}><span className="stack-dot" />{group.label}<span className="stack-count">{String(group.items.length).padStart(2, '0')}</span></div><div className="stack-pills">{group.items.map((item) => <span key={item} className="stack-pill">{item}</span>)}</div></div>)}</div>
        <div className="readme-card proficiency-card"><div className="facts-head"><span className="readme-card-label">what I like building</span><span className="mini-badge">learning by shipping</span></div><div className="focus-list"><div><b>01</b><span><strong>Useful AI</strong><small>Offline-first assistants and approachable LLM tools</small></span></div><div><b>02</b><span><strong>Helpful web apps</strong><small>Small, focused products for real everyday needs</small></span></div><div><b>03</b><span><strong>Open source</strong><small>Projects, guides, and resources others can build on</small></span></div></div></div>
      </div>
    </ReadmeSection>
  )
}

const featuredProjects = [
  { name: 'Nexus Assistant', category: 'AI · Python', description: 'An offline, voice-activated assistant combining task automation with local language models.', repo: 'Nexus-assistant', href: 'https://github.com/brutal-45/Nexus-assistant', live: 'https://brutal-45.github.io/Nexus-assistant/', icon: 'ph:sparkle-fill', tone: 'violet' },
  { name: 'MHT-CET College Finder', category: 'Education · TypeScript', description: 'A student-focused app for finding information about Maharashtra colleges and the MHT-CET exam.', repo: 'mht-cet-app', href: 'https://github.com/brutal-45/mht-cet-app', live: 'https://maharastra-colleges-list.vercel.app', icon: 'ph:users-three-bold', tone: 'cyan' },
  { name: 'Campus-Cred', category: 'Education · Web app', description: 'A free internship platform built to help college students discover opportunities.', repo: 'Campus-Cred', href: 'https://github.com/brutal-45/Campus-Cred', live: 'https://campus-cred-theta.vercel.app/', icon: 'ph:rocket-launch-fill', tone: 'green' },
  { name: 'Green-AI', category: 'AI · Sustainability', description: 'An AI-powered waste-to-energy concept with monitoring, analytics, and community features.', repo: 'Green-AI', href: 'https://github.com/brutal-45/Green-AI', live: 'https://wasteai-nexus.vercel.app/', icon: 'ph:code-bold', tone: 'orange' },
  { name: 'Brutal Image', category: 'Creative tools · TypeScript', description: 'A free, browser-based image editor project with a live web app.', repo: 'brutal-image', href: 'https://github.com/brutal-45/brutal-image', live: 'https://brutal-image.vercel.app', icon: 'ph:sparkle-fill', tone: 'violet' },
  { name: 'Marathi Learn', category: 'Learning · Python', description: 'A small learning resource for people exploring the Marathi language.', repo: 'Marathi-Learn', href: 'https://github.com/brutal-45/Marathi-Learn', live: 'https://brutal-45.github.io/Marathi-Learn/', icon: 'ph:book-open-bold', tone: 'cyan' },
  { name: 'Brutal-mod', category: 'Audio · TypeScript', description: 'A soundboard project for playing digital audio effects, open to community contributions.', repo: 'Brutal-mod', href: 'https://github.com/brutal-45/Brutal-mod', icon: 'ph:music-notes-fill', tone: 'green' },
  { name: 'Nativelet', category: 'React Native · Animations', description: 'An ongoing collection of mobile animation patterns using Motion, Reanimated, Gesture Handler, and Skia.', repo: 'Nativelet', href: 'https://github.com/brutal-45/Nativelet', icon: 'ph:rocket-launch-fill', tone: 'orange' },
]

function ProjectsReadme() {
  return (
    <ReadmeSection id="work" number="03" label="selected work" title="A few things I have been building." copy="A selection from my public GitHub projects: AI experiments, student tools, and practical web products. Follow the repository links for the source and latest details.">
      <div className="featured-projects">{featuredProjects.map((project) => <article className="readme-card featured-project" key={project.repo}><div className={`featured-icon ${project.tone}`}><Icon icon={project.icon} width="22" height="22" /></div><div className="featured-project-copy"><div className="featured-category">{project.category}</div><h3>{project.name}</h3><p>{project.description}</p><div className="featured-links"><a href={project.href} target="_blank" rel="noreferrer">GitHub repository <Icon icon="ph:arrow-up-right-bold" width="14" height="14" /></a>{project.live && <a href={project.live} target="_blank" rel="noreferrer">Live project <Icon icon="ph:arrow-up-right-bold" width="14" height="14" /></a>}</div></div></article>)}</div>
      <div className="github-profile-strip"><div><span className="readme-card-label">github profile</span><p>Public code, experiments, and projects—straight from the source.</p></div><GitHubStats /><a className="github-profile-link" href="https://github.com/brutal-45" target="_blank" rel="noreferrer">View profile <Icon icon="ph:arrow-up-right-bold" width="15" height="15" /></a></div>
    </ReadmeSection>
  )
}

function GitHubStats() {
  const [stats, setStats] = useState({ repos: 30, followers: 333 })

  useEffect(() => {
    const controller = new AbortController()
    fetch('https://api.github.com/users/brutal-45', { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((profile) => {
        if (profile) setStats({ repos: profile.public_repos, followers: profile.followers })
      })
      .catch(() => undefined)
    return () => controller.abort()
  }, [])

  return <div className="github-live-stats" aria-label="GitHub public profile statistics"><div><strong>{stats.repos}</strong><span>public repos</span></div><div><strong>{stats.followers}</strong><span>followers</span></div></div>
}

const workflowSteps = [
  ['01', 'Idea', 'Find the sharp problem hiding inside the loud brief.'],
  ['02', 'Research & Plan', 'Make the unknowns visible before the first line.'],
  ['03', 'Design', 'Make the path obvious before writing the interface.'],
  ['04', 'Develop', 'Compose small, testable pieces that can move quickly.'],
  ['05', 'Test', 'Break the happy path and listen to what fails.'],
  ['06', 'Deploy & Monitor', 'Ship it, watch it, then make it better.'],
]

function WorkflowReadme() {
  return (
    <ReadmeSection id="workflow" number="04" label="development lifecycle" title="From rough signal to reliable software." copy="A six-part loop for turning a question into a product. The goal is not perfection on day one. It is a better next iteration.">
      <div className="workflow-grid">{workflowSteps.map(([number, title, copy], index) => <div className="workflow-step" key={number}><div className={`workflow-number ${index === 5 ? 'last' : ''}`}>{number}</div>{index < workflowSteps.length - 1 && <span className="workflow-connector" />}<h3>{title}</h3><p>{copy}</p></div>)}</div>
    </ReadmeSection>
  )
}

const philosophy = [
  ['Clean code', 'Code should read like a thoughtful note to the person who comes after you.', 'ph:code-bold', 'violet'],
  ['Keep learning', 'Stay curious long enough for the next useful idea to find you.', 'ph:sparkle-fill', 'cyan'],
  ['Open source', 'Share the work, document the sharp edges, make the room bigger.', 'ph:users-three-bold', 'green'],
  ['Ship fast', 'Make the smallest useful version, then let reality teach you.', 'ph:rocket-launch-fill', 'orange'],
]

function PhilosophyReadme() {
  return (
    <ReadmeSection id="philosophy" number="05" label="coding philosophy" title="Principles I try to keep in the room." copy="The README quotes were a good start. These are the working beliefs underneath them, translated into my own words.">
      <div className="philosophy-grid">{philosophy.map(([title, copy, icon, tone]) => <div className="readme-card philosophy-card" key={title}><div className={`philosophy-icon ${tone}`}><Icon icon={icon} width="20" height="20" /></div><h3>{title}</h3><p>{copy}</p><span className="philosophy-mark">0{philosophy.findIndex((item) => item[0] === title) + 1}</span></div>)}</div>
    </ReadmeSection>
  )
}

function FunReadme() {
  return (
    <ReadmeSection id="fun" number="06" label="dev fun zone" title="Because every serious build needs a little chaos." copy="A small terminal window for the bugs, the brave deploys, and the commits that definitely fixed it this time.">
      <div className="fun-grid"><div className="readme-card fun-terminal"><div className="terminal-bar"><span className="terminal-lights"><i /><i /><i /></span><span>late-night-deploy.log</span><Icon icon="ph:coffee-fill" width="16" height="16" /></div><pre>{`$ git push --force
> 😱 Wait... did I just...?
> 💀 RIP production server
> 🏃 deletes LinkedIn, updates resume

$ git log --oneline
> fix bug
> fix bug again
> fix bug for real this time
> please just work
> actually fixed it (maybe)`}</pre></div><div className="fun-side"><div className="quote-card"><span className="quote-mark">“</span><p>Any fool can write code that a computer can understand. Good programmers write code that humans can understand.</p><span className="quote-author">Martin Fowler</span></div><div className="joke-card"><div className="joke-top"><Icon icon="ph:smiley-wink-fill" width="20" height="20" /><span>daily status</span></div><strong>Powered by coffee<br />and suspicious optimism.</strong><span className="joke-line" /></div></div></div>
    </ReadmeSection>
  )
}

function ConnectReadme() {
  return (
    <ReadmeSection id="connect" number="07" label="support & connect" title="The best projects start with a hello." copy="Interested in an open-source project, have a useful idea, or want to collaborate? Email is the best place to start.">
      <div className="connect-grid"><div className="connect-card connect-primary"><div><div className="eyebrow light-eyebrow">open channel</div><h3>Let&apos;s build something worth shipping.</h3><p>Available for collaboration, open-source experiments, and a few focused product builds.</p></div><a href="mailto:creatorsports81@gmail.com" className="connect-button">Email me <Icon icon="ph:arrow-up-right-bold" width="17" height="17" /></a></div><div className="connect-card support-card"><div className="readme-card-label">how to support the work</div><div className="support-links"><a href="https://github.com/brutal-45?tab=repositories" target="_blank" rel="noreferrer"><Icon icon="ph:star-fill" width="16" height="16" /> Star my repos <Icon icon="ph:arrow-up-right-bold" width="14" height="14" /></a><a href="https://github.com/brutal-45" target="_blank" rel="noreferrer"><Icon icon="ph:user-plus-bold" width="16" height="16" /> Follow me <Icon icon="ph:arrow-up-right-bold" width="14" height="14" /></a><a href="https://github.com/brutal-45/issues" target="_blank" rel="noreferrer"><Icon icon="ph:bug-beetle-bold" width="16" height="16" /> Report an issue <Icon icon="ph:arrow-up-right-bold" width="14" height="14" /></a></div></div></div><div className="connect-links"><a href="mailto:creatorsports81@gmail.com"><Icon icon="ph:envelope-simple-fill" width="17" height="17" /> creatorsports81@gmail.com</a><a href="https://github.com/brutal-45" target="_blank" rel="noreferrer"><Icon icon="ph:github-logo-bold" width="17" height="17" /> github.com/brutal-45</a><a href="https://linkedin.com/in/brutal-45" target="_blank" rel="noreferrer"><Icon icon="ph:linkedin-logo-bold" width="17" height="17" /> LinkedIn</a><a href="https://x.com/brutal-45" target="_blank" rel="noreferrer"><Icon icon="ph:share-network-bold" width="17" height="17" /> X</a><a href="https://dev.to/brutal-45" target="_blank" rel="noreferrer"><Icon icon="ph:article-bold" width="17" height="17" /> Dev.to</a><a href="https://hashnode.com/@brutal-45" target="_blank" rel="noreferrer"><Icon icon="ph:hash-bold" width="17" height="17" /> Hashnode</a></div>
    </ReadmeSection>
  )
}
