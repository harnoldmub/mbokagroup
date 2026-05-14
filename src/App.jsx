import { motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  ChevronRight,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react'
import { useState } from 'react'
import clsx from 'clsx'
import {
  contact,
  heroKeywords,
  mainServices,
  navItems,
  partnerServices,
  projects,
  whyMboka,
} from './content/siteData'

const reveal = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
}

function Section({ id, eyebrow, title, children, className = '', tone = 'light' }) {
  return (
    <section id={id} className={clsx('section', tone === 'dark' && 'section-dark', className)}>
      <motion.div
        className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-90px' }}
        variants={stagger}
      >
        {(eyebrow || title) && (
          <motion.div className="section-heading" variants={reveal}>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && <h2>{title}</h2>}
          </motion.div>
        )}
        {children}
      </motion.div>
    </section>
  )
}

function Button({ href, children, variant = 'primary', icon: Icon = ArrowRight, className = '' }) {
  const classes = clsx('btn', `btn-${variant}`, className)

  return (
    <a href={href} className={classes}>
      <span>{children}</span>
      {Icon && <Icon size={18} aria-hidden="true" />}
    </a>
  )
}

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-[28px] border border-white/12 bg-black/78 px-4 py-3 shadow-[0_18px_60px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:px-5">
        <a href="#accueil" className="flex items-center gap-3" aria-label="Mboka Group accueil">
          <img
            src="/brand/logo-mboka-white-cropped.png"
            alt="Mboka Group"
            className="h-9 w-auto object-contain sm:h-10 lg:h-12"
          />
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button href="#devis" variant="ghost" icon={Send}>
            Demander un devis
          </Button>
          <Button href={contact.whatsappUrl} variant="yellow" icon={MessageCircle}>
            WhatsApp
          </Button>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {isOpen && (
        <motion.div
          className="mx-3 mt-3 rounded-[28px] border border-white/10 bg-black p-4 shadow-2xl lg:hidden"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="grid gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-white/82"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <Button href="#devis" variant="ghost" icon={Send}>
              Demander un devis
            </Button>
            <Button href={contact.whatsappUrl} variant="yellow" icon={MessageCircle}>
              WhatsApp
            </Button>
          </div>
        </motion.div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="accueil" className="hero-section">
      <div className="hero-grid" aria-hidden="true" />
      <div className="mx-auto grid min-h-[100svh] w-full max-w-7xl items-center gap-10 px-5 pb-16 pt-32 sm:px-6 lg:grid-cols-[1.04fr_0.96fr] lg:px-8 lg:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/7 px-4 py-2 text-sm font-semibold text-white/74 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-mboka-yellow shadow-[0_0_24px_rgba(255,218,0,0.9)]" />
            Kinshasa, RDC
          </div>
          <h1>
            <strong>L’image. L’influence. L’événement.</strong>
          </h1>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#services" variant="yellow">
              Découvrir nos services
            </Button>
            <Button href="#devis" variant="light" icon={Send}>
              Demander un devis
            </Button>
            <Button href={contact.whatsappUrl} variant="dark" icon={MessageCircle}>
              WhatsApp
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="relative z-10 min-h-[420px] sm:min-h-[540px]"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-logo-panel">
            <img src="/brand/logo-mboka-white.png" alt="" className="hero-logo" />
            <div className="visual-meter">
              <span>Image</span>
              <strong>98%</strong>
            </div>
          </div>
          {heroKeywords.map((keyword, index) => (
            <motion.div
              key={keyword}
              className={clsx('floating-chip', `chip-${index + 1}`)}
              animate={{ y: [0, index % 2 ? -14 : 14, 0] }}
              transition={{
                duration: 5 + index * 0.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {keyword}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function VisionMission() {
  return (
    <>
      <Section id="vision" eyebrow="Vision" title="Une agence pensée pour l’impact visuel">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div className="quote-block" variants={reveal}>
            <p>“On n’a jamais deux occasions de faire une première bonne impression.”</p>
          </motion.div>
          <motion.div className="text-panel" variants={reveal}>
            <p>
              Chez Mboka Group, nous croyons qu’une bonne image crée une première impression forte.
              Notre mission est d’aider les marques à renforcer leur lien avec leurs clients grâce à
              des stratégies visuelles, événementielles et communautaires à fort impact. L’image
              donne au message son immédiateté, puis la parole vient le renforcer.
            </p>
          </motion.div>
        </div>
      </Section>

      <Section id="mission" eyebrow="Mission" title="Notre mission" tone="dark">
        <motion.div className="mission-panel" variants={reveal}>
          <p>
            Nous concevons des solutions stratégiques de communication adaptées aux besoins de
            chaque client. De l’idée à la diffusion, Mboka Group pense la meilleure façon de
            transmettre votre message avec clarté, émotion et puissance visuelle.
          </p>
          <div className="mission-stats">
            <span>Stratégie</span>
            <span>Production</span>
            <span>Expérience terrain</span>
          </div>
        </motion.div>
      </Section>
    </>
  )
}

function ServiceCard({ service, index }) {
  const Icon = service.icon

  return (
    <motion.article className="service-card" variants={reveal} whileHover={{ y: -8 }}>
      <div className="flex items-start justify-between gap-5">
        <div>
          <p className="card-eyebrow">{service.eyebrow}</p>
          <h3>{service.title}</h3>
        </div>
        <span className="icon-badge">
          <Icon size={24} />
        </span>
      </div>
      <p className="mt-5 text-base leading-7 text-zinc-600">{service.summary}</p>
      <div className="mt-7 grid gap-3">
        {service.items.map((item) => (
          <div key={item} className="service-line">
            <Check size={16} />
            <span>{item}</span>
          </div>
        ))}
      </div>
      <span className="card-number">{String(index + 1).padStart(2, '0')}</span>
    </motion.article>
  )
}

function Services() {
  return (
    <Section id="services" eyebrow="Services principaux" title="Trois poles pour rendre votre marque visible">
      <div className="grid gap-5 lg:grid-cols-3">
        {mainServices.map((service, index) => (
          <ServiceCard key={service.title} service={service} index={index} />
        ))}
      </div>
    </Section>
  )
}

function PartnerServices() {
  return (
    <Section id="partenaires" eyebrow="Services partenaires" title="Un reseau opérationnel pour les moments sensibles" tone="dark">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {partnerServices.map((service) => {
          const Icon = service.icon
          return (
            <motion.article className="partner-card" key={service.title} variants={reveal}>
              <Icon size={24} className="text-mboka-yellow" />
              <h3>{service.title}</h3>
              <ul>
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.article>
          )
        })}
      </div>
    </Section>
  )
}

function Projects() {
  return (
    <Section
      id="realisations"
      eyebrow="Réalisations"
      title="Nos terrains d’expression"
      className="bg-stone-50"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const Icon = project.icon
          return (
            <motion.article className="project-card group" key={project.title} variants={reveal}>
              <div className="project-media">
                <img src={project.image} alt="" loading="lazy" />
                <span className="project-icon">
                  <Icon size={22} />
                </span>
              </div>
              <div className="p-5">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span>
                  Formats adaptables en campagne, film, événement ou activation terrain
                  <ChevronRight size={16} />
                </span>
              </div>
            </motion.article>
          )
        })}
      </div>

      <motion.div className="projects-cta" variants={reveal}>
        <p>
          Des dispositifs pensés pour porter l’image de marque, mobiliser les publics et produire
          des contenus exploitables après l’événement.
        </p>
        <Button href="#contact" variant="yellow" icon={ArrowRight}>
          Présenter un projet
        </Button>
      </motion.div>
    </Section>
  )
}

function WhyMboka() {
  return (
    <Section id="pourquoi" eyebrow="Pourquoi Mboka" title="Pourquoi travailler avec Mboka Group ?">
      <div className="why-grid">
        {whyMboka.map((item, index) => (
          <motion.div className="why-item" key={item} variants={reveal}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <p>{item}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Construisons votre prochaine impression forte."
      tone="dark"
      className="pb-10"
    >
      <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
        <motion.div className="contact-info" variants={reveal}>
          <div className="contact-hero-card">
            <span>Réponse rapide</span>
            <strong>WhatsApp ou email, on revient vers vous.</strong>
          </div>
          <div className="contact-line is-main">
            <Phone size={20} />
            <div>
              <span>Téléphone</span>
              <a href="tel:+243810149512">Déborah {contact.deborah}</a>
              <a href="tel:+243813034958">Nick {contact.nick}</a>
            </div>
          </div>
          <div className="contact-line is-main">
            <Mail size={20} />
            <div>
              <span>Email</span>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
          </div>
          <div className="contact-line is-muted">
            <MapPin size={20} />
            <div>
              <span>Kinshasa</span>
              <p>{contact.address}</p>
              <small>RCCM : {contact.rccm}</small>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Button href={contact.whatsappUrl} variant="yellow" icon={MessageCircle}>
              Écrire sur WhatsApp
            </Button>
            <Button href={`mailto:${contact.email}`} variant="light" icon={Mail}>
              Envoyer un email
            </Button>
          </div>
        </motion.div>

        <motion.form
          id="devis"
          className="contact-form"
          variants={reveal}
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              Nom
              <input name="name" type="text" placeholder="Votre nom" />
            </label>
            <label>
              Téléphone
              <input name="phone" type="tel" placeholder="+243 ..." />
            </label>
          </div>
          <label>
            Email
            <input name="email" type="email" placeholder="vous@entreprise.com" />
          </label>
          <label>
            Besoin
            <select name="service" defaultValue="">
              <option value="" disabled>
                Sélectionner un service
              </option>
              <option>Business Development</option>
              <option>Aménagement d’espaces</option>
              <option>Captation & Production</option>
              <option>Événementiel / protocole</option>
            </select>
          </label>
          <label>
            Message
            <textarea name="message" rows="5" placeholder="Parlez-nous du projet, du timing et du contexte." />
          </label>
          <button type="submit" className="btn btn-yellow w-full justify-center">
            <span>Demander un devis</span>
            <Send size={18} />
          </button>
        </motion.form>
      </div>
    </Section>
  )
}

function Footer() {
  return (
    <footer className="bg-black px-5 py-5 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <img
          src="/brand/logo-mboka-white-cropped.png"
          alt="Mboka Group"
          className="h-9 w-fit object-contain sm:h-10 lg:h-12"
        />
        <p className="max-w-xl text-sm leading-6 text-white/55">
          Mboka Group, agence de stratégie, relations publiques, événements et médias basée à
          Kinshasa.
        </p>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <VisionMission />
        <Services />
        <PartnerServices />
        <Projects />
        <WhyMboka />
        <Contact />
      </main>
      <Footer />
      <a href={contact.whatsappUrl} className="whatsapp-float" aria-label="Contacter Mboka Group sur WhatsApp">
        <MessageCircle size={24} />
      </a>
    </>
  )
}

export default App
