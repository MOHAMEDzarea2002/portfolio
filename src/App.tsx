import { useEffect } from 'react'

const EMAIL = 'mohamedzarea84@gmail.com'
const GITHUB = 'https://github.com/MOHAMEDzarea2002'

type Project = {
  index: string
  name: string
  kind: string
  summary: string
  stack: string[]
  live?: string
  code: string
}

const projects: Project[] = [
  {
    index: '01',
    name: 'Honey Store',
    kind: 'Full-stack e-commerce platform',
    summary:
      'A honey store with a customer storefront, an admin dashboard for products, categories and orders, and the REST API that serves both. Firebase authentication, dashboard statistics and a Telegram order service run behind it.',
    stack: ['React 19', 'Redux Toolkit', 'Node.js', 'Express 5', 'Firebase', 'Tailwind CSS'],
    live: 'https://honey-azure.vercel.app/',
    code: 'https://github.com/MOHAMEDzarea2002/honey-fullstack',
  },
  {
    index: '02',
    name: 'Zarea',
    kind: 'Fashion storefront',
    summary:
      'An online clothing store: product browsing, cart and checkout, cash on delivery and InstaPay payment, atomic stock reservation so two orders never take the same piece, and full right-to-left support.',
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS'],
    live: 'https://zarea-iota.vercel.app/',
    code: 'https://github.com/MOHAMEDzarea2002/Zarea',
  },
  {
    index: '03',
    name: 'NEXORA',
    kind: 'Agency landing page',
    summary:
      'A single-page site for a creative agency: responsive layout, light and dark themes, scroll motion, and a contact form with toast feedback.',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS 4', 'Motion', 'Vite'],
    live: 'https://nexora-lyart-phi.vercel.app/',
    code: 'https://github.com/MOHAMEDzarea2002/NEXORA',
  },
  {
    index: '04',
    name: 'Client CV website',
    kind: 'Freelance client work',
    summary:
      'A one-page CV website built for a client: a single scrolling page with a short introduction, experience, skills and contact details, made to be sent as a link instead of a PDF.',
    stack: ['React', 'TypeScript', 'Vite'],
    live: 'https://ibn-hamdy.vercel.app/',
    code: 'https://github.com/MOHAMEDzarea2002/MOHAMED-HASAN',
  },
]

const skills: { group: string; items: string[] }[] = [
  {
    group: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'Tailwind CSS', 'HTML & CSS'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express', 'REST APIs', 'Auth middleware', 'Firebase Admin'],
  },
  {
    group: 'Data',
    items: ['MongoDB', 'MongoDB Atlas', 'Firestore'],
  },
  {
    group: 'Tools',
    items: ['Git', 'GitHub', 'Postman', 'Vercel', 'Axios', 'Vite'],
  },
]

function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3 w-3 fill-none stroke-current stroke-[1.6]">
      <path d="M3.5 12.5 12.5 3.5M6 3.5h6.5V10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function App() {
  useReveal()

  return (
    <div className="grain relative min-h-screen overflow-x-hidden">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to work
      </a>

      <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/85 backdrop-blur-md">
        <div className="wrap flex items-center justify-between py-4">
          <a href="#top" className="group flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-ink/20 font-serif text-[15px] leading-none transition-colors duration-300 group-hover:border-bronze group-hover:text-bronze">
              MZ
            </span>
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.22em] text-ink sm:block">
              Mohamed Zarea
            </span>
          </a>
          <nav aria-label="Sections" className="flex items-center gap-6 text-[13px] font-medium text-ink-soft sm:gap-8">
            <a href="#work" className="link-quiet after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-bronze after:transition-all after:duration-300 hover:after:w-full">
              Work
            </a>
            <a href="#about" className="link-quiet after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-bronze after:transition-all after:duration-300 hover:after:w-full">
              About
            </a>
            <a href="#contact" className="link-quiet after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-bronze after:transition-all after:duration-300 hover:after:w-full">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
          <div className="wrap relative pb-16 pt-16 sm:pt-24 lg:pb-24 lg:pt-32">
            <p className="eyebrow reveal">
              <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
              Full-Stack Developer · Egypt
            </p>
            <h1 className="reveal mt-7 font-serif text-[17vw] leading-[0.88] tracking-tight sm:text-[9rem] lg:text-[10.5rem]">
              Mohamed
              <span className="block sm:ml-24">Zarea</span>
            </h1>
            <div className="reveal mt-10 grid gap-10 border-t border-line pt-8 sm:grid-cols-[1.15fr_0.85fr] sm:gap-14">
              <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
                I build web applications end to end: React interfaces, Node and Express APIs, and the data layer
                behind them. Storefronts, dashboards, and the services that keep them running.
              </p>
              <div className="flex flex-wrap items-start gap-3 sm:justify-end">
                <a href="#work" className="btn-primary">
                  View my work
                </a>
                <a href={GITHUB} target="_blank" rel="noreferrer" className="btn-ghost">
                  GitHub <Arrow />
                </a>
              </div>
            </div>

            <dl className="reveal mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
              {[
                ['Projects built', '04'],
                ['Live sites', '04'],
                ['Graduated', '2024'],
                ['Availability', 'Open to work'],
              ].map(([label, value]) => (
                <div key={label} className="bg-paper px-5 py-5">
                  <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted">{label}</dt>
                  <dd className="mt-2 text-lg font-medium tracking-tight text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="scroll-mt-24 border-t border-line bg-paper">
          <div className="wrap py-16 lg:py-24">
            <div className="reveal flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">
                  <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
                  Selected work
                </p>
                <h2 className="section-title mt-4">Things I have built</h2>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-muted">
                Four projects, from a full e-commerce platform to a client site. All four are live, and the code
                for each one is on GitHub.
              </p>
            </div>

            <ul className="mt-12 border-t border-line">
              {projects.map((project) => (
                <li key={project.name} className="reveal group border-b border-line">
                  <article className="grid gap-6 py-8 sm:grid-cols-[auto_1fr] sm:gap-10 lg:grid-cols-[auto_1fr_auto] lg:py-10">
                    <span className="font-serif text-lg text-bronze/80">{project.index}</span>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <h3 className="font-serif text-3xl leading-none tracking-tight text-ink sm:text-4xl">
                          {project.name}
                        </h3>
                        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                          {project.kind}
                        </span>
                      </div>
                      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{project.summary}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <li key={tech} className="chip">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex items-center gap-5 sm:col-span-2 lg:col-span-1 lg:flex-col lg:items-end lg:justify-center lg:gap-3">
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noreferrer" className="link-quiet">
                          Live site <Arrow />
                        </a>
                      )}
                      <a href={project.code} target="_blank" rel="noreferrer" className="link-quiet">
                        Code <Arrow />
                      </a>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 border-t border-line bg-paper-deep/60">
          <div className="wrap grid gap-14 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-24">
            <div className="reveal lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
                About
              </p>
              <h2 className="section-title mt-4">
                Full-stack, <span className="italic text-bronze">hands on</span>
              </h2>
              <div className="mt-8 flex items-center gap-4">
                <div className="grid h-24 w-24 place-items-center rounded-2xl border border-line bg-paper font-serif text-2xl tracking-wide text-ink/80">
                  MZ
                </div>
                <div className="text-sm leading-relaxed text-muted">
                  <p className="font-medium text-ink">Mohamed Zarea</p>
                  <p>Alexandria, Egypt</p>
                  <p>Open to work</p>
                </div>
              </div>
            </div>

            <div className="reveal space-y-6 text-[16px] leading-relaxed text-ink-soft">
              <p>
                I am a full-stack developer based in Egypt. I work mostly in JavaScript and TypeScript: React on the
                front end, Node.js and Express on the back end, with MongoDB and Firebase for data. I like building the
                whole thing: the interface, the API, and the data model behind it.
              </p>
              <p>
                Most of what I know I learned by building. Honey Store is a full e-commerce platform with a storefront,
                an admin dashboard and its own API. Zarea is a storefront with checkout, stock handling and right-to-left
                support. NEXORA is an agency landing page. Alongside those I take on freelance work; the CV website
                below was built for a client.
              </p>
              <p>
                I studied Management Information Systems at the Higher Institute of Computer, King Marriott, and
                graduated in 2024. I learn quickly, I care about clean data models and simple code, and I am available
                to start immediately.
              </p>

              <div className="!mt-10 grid gap-x-10 gap-y-8 border-t border-line pt-8 sm:grid-cols-2">
                {skills.map((group) => (
                  <div key={group.group}>
                    <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">{group.group}</h3>
                    <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[15px] text-ink">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 border-t border-line bg-paper">
          <div className="wrap py-20 lg:py-28">
            <div className="reveal mx-auto max-w-3xl text-center">
              <p className="eyebrow justify-center">
                <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
                Available for work
              </p>
              <h2 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
                Let&rsquo;s build
                <span className="block italic text-bronze">something.</span>
              </h2>
              <p className="mx-auto mt-7 max-w-xl text-[16px] leading-relaxed text-ink-soft">
                I am open to junior full-stack and front-end roles, and to freelance projects. The fastest way to reach
                me is email.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <a href={`mailto:${EMAIL}`} className="btn-primary">
                  {EMAIL}
                </a>
                <a href={GITHUB} target="_blank" rel="noreferrer" className="btn-ghost">
                  GitHub <Arrow />
                </a>
              </div>
              <p className="mt-8 text-sm text-muted">Alexandria, Egypt · Usually replies within a day</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-line bg-paper-deep/70">
        <div className="wrap flex flex-col items-start justify-between gap-4 py-8 text-[13px] text-muted sm:flex-row sm:items-center">
          <p>© 2026 Mohamed Zarea</p>
          <p>Built with React, TypeScript and Tailwind CSS</p>
        </div>
      </footer>
    </div>
  )
}
