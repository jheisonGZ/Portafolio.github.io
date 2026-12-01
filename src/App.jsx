import React, { lazy, Suspense, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Accessibility,
  Braces,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Code2,
  Download,
  FlaskConical,
  GraduationCap,
  GitBranch,
  Network,
  ShieldCheck,
  Send,
  Sparkles,
} from 'lucide-react';
import profilePhoto from '../img/foto de perfil/foto.jpg';
import cvFile from '../img/curriculum/cv.pdf';
import project1 from '../img/proyectos/proyecto1.jpg';
import project2 from '../img/proyectos/proyecto2.png';
import project3 from '../img/proyectos/proyecto3.jpg';
import project4 from '../img/proyectos/proyecto4.jpg';
import project5 from '../img/proyectos/proyecto5.jpg';
import project6 from '../img/proyectos/proyecto6.jpg';
import project7 from '../img/proyectos/proyecto7.jpg';
import project8 from '../img/proyectos/proyecto8.jpg';
import project9 from '../img/proyectos/proyecto9.jpg';

const HeroThreeScene = lazy(() => import('./HeroThreeScene.jsx'));

const navigation = [
  ['Inicio', '#inicio'],
  ['Perfil', '#perfil'],
  ['Servicios', '#servicios'],
  ['Habilidades', '#habilidades'],
  ['Proyectos', '#proyectos'],
];

const fullName = 'Jheison Estiben Gómez Muñoz.';

const nameCharacterVariants = {
  hidden: { opacity: 0, y: 9 },
  visible: { opacity: 1, y: 0 },
};

const professionalAreas = [
  {
    icon: Code2,
    number: '01',
    title: 'Ingeniería de software',
    description:
      'Analizar, diseñar, desarrollar y documentar soluciones de software basadas en TIC.',
    tags: ['Diseño', 'Desarrollo', 'Calidad'],
  },
  {
    icon: Accessibility,
    number: '02',
    title: 'Interacción humano-computador',
    description:
      'Crear interfaces accesibles y evaluar su usabilidad desde la experiencia de las personas.',
    tags: ['Interfaces', 'Accesibilidad', 'Usabilidad'],
  },
  {
    icon: ChartNoAxesCombined,
    number: '03',
    title: 'Análisis inteligente de datos',
    description:
      'Procesar, interpretar y visualizar datos; explorar soluciones con aprendizaje automático.',
    tags: ['Análisis', 'Visualización', 'Aprendizaje automático'],
  },
  {
    icon: FlaskConical,
    number: '04',
    title: 'Computación e investigación',
    description:
      'Aplicar fundamentos de computación y métodos de investigación para abordar problemas.',
    tags: ['Algoritmos', 'Investigación', 'Innovación'],
  },
  {
    icon: Network,
    number: '05',
    title: 'Infraestructura TIC',
    description:
      'Diseñar y desplegar redes y servicios tecnológicos según las necesidades de cada organización.',
    tags: ['Redes', 'Servicios TIC', 'Despliegue'],
  },
  {
    icon: ShieldCheck,
    number: '06',
    title: 'Calidad y seguridad informática',
    description:
      'Evaluar la calidad del software y contribuir a proteger redes, equipos y datos.',
    tags: ['Calidad', 'Seguridad', 'Gestión de riesgos'],
  },
];

const skillGroups = [
  {
    name: 'Desarrollo de software',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Angular', 'Java', 'Python'],
  },
  {
    name: 'Bases de datos',
    technologies: ['SQL', 'MySQL', 'Modelado relacional'],
  },
  {
    name: 'Control de versiones',
    technologies: ['Git', 'GitHub'],
  },
  {
    name: 'Infraestructura y redes',
    technologies: ['LAN', 'WLAN', 'WAN'],
  },
];

const projects = [
  {
    image: project1,
    title: 'Admin Parking',
    category: 'Aplicación de escritorio · Java',
    alt: 'Interfaz de acceso de la aplicación Admin Parking',
  },
  {
    image: project2,
    title: 'Aplicación Web Interactiva con Principios de Accesibilidad para apoyar el Bienestar Emocional de Estudiantes Universitarios',
    category: 'Tesis · Accesibilidad y bienestar emocional',
    alt: 'Aplicación web interactiva de la tesis sobre accesibilidad y bienestar emocional de estudiantes universitarios',
    href: 'https://accesibilidad-web-nine.vercel.app/',
  },
  ...[project3, project4, project5, project6, project7, project8, project9].map(
    (image, index) => ({
      image,
      title: `Proyecto web ${String(index + 3).padStart(2, '0')}`,
      category: 'Diseño y desarrollo web',
      alt: `Vista previa del proyecto web ${index + 3}`,
    }),
  ),
];

const revealVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const staggerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

function ScrollReveal({ children, className, delay = 0, ...props }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      {...props}
      className={className}
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView={shouldReduceMotion ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.16 }}
      variants={revealVariants}
      transition={{ duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ScrollStagger({ children, className }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView={shouldReduceMotion ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.12 }}
      variants={staggerVariants}
    >
      {children}
    </motion.div>
  );
}

function ParallaxSection({ children, ...props }) {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const shift = useTransform(scrollYProgress, [0, 1], ['52px', '-52px']);
  const reverseShift = useTransform(scrollYProgress, [0, 1], ['-52px', '52px']);

  return (
    <motion.section
      ref={sectionRef}
      {...props}
      style={{
        '--parallax-shift': shouldReduceMotion ? '0px' : shift,
        '--parallax-reverse': shouldReduceMotion ? '0px' : reverseShift,
      }}
    >
      {children}
    </motion.section>
  );
}

function PortraitCard() {
  const shouldReduceMotion = useReducedMotion();
  const pointerRotateX = useMotionValue(0);
  const pointerRotateY = useMotionValue(0);
  const rotateX = useSpring(pointerRotateX, { stiffness: 170, damping: 22 });
  const rotateY = useSpring(pointerRotateY, { stiffness: 170, damping: 22 });

  function handlePointerMove(event) {
    if (shouldReduceMotion || event.pointerType === 'touch') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    pointerRotateX.set((0.5 - y) * 14);
    pointerRotateY.set((x - 0.5) * 14);
  }

  function resetTilt() {
    pointerRotateX.set(0);
    pointerRotateY.set(0);
  }

  return (
    <motion.div
      className="portrait-card"
      style={shouldReduceMotion ? undefined : {
        rotateX,
        rotateY,
        transformPerspective: 700,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <img src={profilePhoto} alt="Retrato de Jheison Estiben Gómez Muñoz" />
    </motion.div>
  );
}

function SectionHeading({ id, number, eyebrow, title, highlight }) {
  return (
    <ScrollReveal className="section-heading">
      <p className="section-heading__eyebrow">
        <span>{number}</span>
        {eyebrow}
      </p>
      <h2 id={id}>
        {title} {highlight && <span>{highlight}</span>}
      </h2>
    </ScrollReveal>
  );
}

function SocialLink({ href, label, icon: Icon }) {
  return (
    <a
      className="social-link"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      <Icon aria-hidden="true" size={17} strokeWidth={2} />
      <span>{label}</span>
      <ArrowUpRight className="social-link__arrow" aria-hidden="true" size={17} />
    </a>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <header className="site-header">
        <div className="site-header__inner">
          <a className="brand" href="#inicio" onClick={closeMenu} aria-label="JG, inicio">
            JG<span>.</span>
          </a>
          <button
            className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
            type="button"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <nav
            className={`site-nav${menuOpen ? ' is-open' : ''}`}
            id="site-navigation"
            aria-label="Navegación principal"
          >
            {navigation.map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu}>{label}</a>
            ))}
            <a className="site-nav__contact" href="#contacto" onClick={closeMenu}>
              Hablemos <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </nav>
        </div>
      </header>

      <main id="contenido">
        <ParallaxSection className="hero" id="inicio" data-parallax aria-labelledby="hero-title">
          <div className="hero__inner">
            <motion.div
              className="hero__copy"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="eyebrow"><span className="eyebrow__dot" />Portafolio personal · Software</p>
              <h1 id="hero-title" aria-label={`Hola, soy ${fullName}`}>
                Hola, soy
                <motion.span
                  className="hero__name"
                  aria-hidden="true"
                  initial={shouldReduceMotion ? false : 'hidden'}
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        delayChildren: shouldReduceMotion ? 0 : 0.38,
                        staggerChildren: shouldReduceMotion ? 0 : 0.5,
                      },
                    },
                  }}
                >
                  {['Jheison Estiben', 'Gómez Muñoz.'].map((line) => (
                    <motion.span
                      className="hero__name-line"
                      key={line}
                      variants={{
                        hidden: {},
                        visible: {
                          transition: { staggerChildren: shouldReduceMotion ? 0 : 0.035 },
                        },
                      }}
                    >
                      {Array.from(line).map((character, index) => (
                        character === ' '
                          ? <span className="hero__name-space" key={`space-${index}`}> </span>
                          : (
                            <motion.span
                              className="hero__name-character"
                              key={`${character}-${index}`}
                              variants={nameCharacterVariants}
                              transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: 'easeOut' }}
                            >
                              {character}
                            </motion.span>
                          )
                      ))}
                    </motion.span>
                  ))}
                </motion.span>
              </h1>
              <p className="hero__role">Tecnólogo en Sistemas de Información</p>
              <p className="hero__description">
                Estudiante de últimos semestres de Ingeniería de Sistemas en la
                Universidad del Valle. Diseño y construyo soluciones digitales
                útiles, combinando desarrollo y una mirada centrada en las personas.
              </p>
              <div className="hero__actions">
                <a className="button button--accent" href="#proyectos">
                  Explorar proyectos <ArrowDownRight aria-hidden="true" size={17} />
                </a>
                <a className="button button--outline" href={cvFile} download="Hoja-de-vida-Jheison-Gomez.pdf">
                  Descargar CV <Download aria-hidden="true" size={16} />
                </a>
              </div>
              <p className="hero__note">JavaScript · Java · SQL · Redes</p>
            </motion.div>

            <motion.div
              className="hero__visual"
              role="group"
              aria-label="Perfil profesional de Jheison"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.18, ease: 'easeOut' }}
            >
              <Suspense
                fallback={(
                  <div className="hero__three" aria-hidden="true">
                    <span className="hero__three-fallback" />
                  </div>
                )}
              >
                <HeroThreeScene />
              </Suspense>
              <PortraitCard />
              <div className="hero-profile">
                <p className="hero-profile__eyebrow">
                  <Sparkles aria-hidden="true" size={14} />
                  Perfil académico
                </p>
                <h2>Ingeniería<br />de Sistemas</h2>
                <p>Últimos semestres · Universidad del Valle.</p>
                <p className="hero-profile__credential">
                  <GraduationCap aria-hidden="true" size={16} />
                  <span>Tecnólogo en Sistemas de Información</span>
                </p>
              </div>
              <span className="hero__orbit" aria-hidden="true" />
            </motion.div>
          </div>
          <motion.a
            className="hero__scroll"
            href="#perfil"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.55 }}
          >
            <span>Desliza para conocerme</span>
            <ArrowDown aria-hidden="true" size={17} />
          </motion.a>
        </ParallaxSection>

        <ParallaxSection className="about section-wrap" id="perfil" data-parallax aria-labelledby="about-title">
          <ScrollReveal className="about__index">
            <span>01</span>
            <span className="about__line" />
            <span>Perfil</span>
          </ScrollReveal>
          <div className="about__content">
            <SectionHeading
              id="about-title"
              number="01"
              eyebrow="Sobre mí"
              title="Tecnología con"
              highlight="propósito."
            />
            <ScrollReveal className="about__body" delay={0.08}>
              <p className="about__lead">
                Graduado como Tecnólogo en Sistemas de Información y estudiante
                de últimos semestres de Ingeniería de Sistemas en la Universidad
                del Valle.
              </p>
              <div className="about__details">
                <p>
                  Me interesa convertir problemas reales en soluciones de
                  software bien pensadas. Mi formación integra programación,
                  datos, interacción humano-computador e infraestructura TIC,
                  cuidando la calidad, la usabilidad y el contexto.
                </p>
                <p>
                  En mis proyectos he trabajado con JavaScript, React, Angular,
                  Java, Python, MySQL, Git y GitHub, además de modelado de datos
                  y fundamentos de redes.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal className="tech-list" delay={0.14} aria-label="Tecnologías">
              {['JavaScript', 'React', 'Angular', 'Java', 'Python', 'MySQL', 'Git', 'GitHub'].map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </ScrollReveal>
          </div>
        </ParallaxSection>

        <ParallaxSection className="services" id="servicios" data-parallax aria-labelledby="services-title">
          <div className="services__inner section-wrap">
            <SectionHeading
              id="services-title"
              number="02"
              eyebrow="Perfil de egreso · Univalle"
              title="Conocimientos para"
              highlight="construir."
            />
            <ScrollReveal className="services__intro" delay={0.06}>
              Ámbitos de formación que orientan el perfil de Ingeniería de Sistemas:
              desde construir software hasta gestionar infraestructura de TIC.
            </ScrollReveal>
            <ScrollStagger className="services__grid">
              {professionalAreas.map((service) => {
                const Icon = service.icon;
                return (
                  <motion.article className="service-card" key={service.number} variants={revealVariants}>
                    <div className="service-card__top">
                      <span className="service-card__mark" aria-hidden="true">
                        <Icon size={22} strokeWidth={1.7} />
                      </span>
                      <span className="service-card__number">{service.number}</span>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul className="tag-list">
                      {service.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                  </motion.article>
                );
              })}
            </ScrollStagger>
          </div>
        </ParallaxSection>

        <ParallaxSection className="skills" id="habilidades" data-parallax aria-labelledby="skills-title">
          <div className="skills__inner section-wrap">
            <ScrollReveal className="skills__intro">
              <SectionHeading
                id="skills-title"
                number="03"
                eyebrow="Ingeniería de Sistemas · Univalle"
                title="Formación con"
                highlight="visión integral."
              />
              <p>
                  Mi formación conecta desarrollo de software, interacción humano-computador,
                  análisis de datos e infraestructura de TIC. Busco aplicar esa base
                  atendiendo a la calidad y la experiencia de las personas.
              </p>
                <p className="skills__signature"><Braces aria-hidden="true" size={19} /> Calidad · usabilidad · contexto</p>
            </ScrollReveal>
              <ScrollReveal className="skills__list" delay={0.12} aria-label="Áreas técnicas y tecnologías">
                {skillGroups.map((group, index) => (
                  <div className="skill-group" key={group.name}>
                    <p className="skill-group__title">
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {group.name}
                    </p>
                    <div className="skill-group__technologies">
                      {group.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                  </div>
                </div>
              ))}
            </ScrollReveal>
          </div>
        </ParallaxSection>

        <ParallaxSection className="projects" id="proyectos" data-parallax aria-labelledby="projects-title">
          <div className="projects__inner section-wrap">
            <div className="projects__heading">
              <SectionHeading
                id="projects-title"
                number="04"
                eyebrow="Selección de trabajos"
                title="Proyectos"
                highlight="destacados."
              />
              <p>Una muestra de interfaces y soluciones que he desarrollado o explorado.</p>
            </div>
            <ScrollStagger className="projects__grid">
              {projects.map((project, index) => (
                <motion.article className="project-card" key={project.title} variants={revealVariants}>
                  <div className="project-card__image">
                    <img src={project.image} alt={project.alt} loading="lazy" />
                    <span className="project-card__number">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="project-card__caption">
                    <div>
                      <h3>{project.title}</h3>
                      <p>{project.category}</p>
                    </div>
                    {project.href ? (
                      <a
                        className="project-card__arrow"
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Abrir el despliegue de la tesis en una pestaña nueva"
                      >
                        <ArrowUpRight aria-hidden="true" size={17} />
                      </a>
                    ) : (
                      <span className="project-card__arrow" aria-hidden="true">
                        <ArrowUpRight size={17} />
                      </span>
                    )}
                  </div>
                </motion.article>
              ))}
            </ScrollStagger>
          </div>
        </ParallaxSection>

        <ParallaxSection className="contact section-wrap" id="contacto" data-parallax aria-labelledby="contact-title">
          <ScrollReveal className="contact-card">
            <div className="contact-card__copy">
              <p className="eyebrow"><span className="eyebrow__dot" />Hablemos</p>
              <h2 id="contact-title">¿Tienes una idea<br />o una <span>sugerencia?</span></h2>
              <p>
                Cuéntame qué tienes en mente. También puedes conocer más de mi
                trabajo en mis perfiles profesionales.
              </p>
              <div className="contact-card__links">
                <SocialLink
                  href="https://www.linkedin.com/in/jheison-estiben-gomez-mu%C3%B1oz-861876226/"
                  label="LinkedIn"
                  icon={BriefcaseBusiness}
                />
                <SocialLink
                  href="https://github.com/jheisonGZ"
                  label="GitHub"
                  icon={GitBranch}
                />
                <a className="button button--outline" href={cvFile} download="Hoja-de-vida-Jheison-Gomez.pdf">
                  Descargar mi CV <Download aria-hidden="true" size={16} />
                </a>
              </div>
            </div>
            <form
              className="contact-form"
              action="https://formsubmit.co/jheison.gomez@correounivalle.edu.co"
              method="POST"
            >
              <div className="contact-form__fields">
                <label className="contact-form__field">
                  <span>Tu nombre</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="¿Cómo te llamas?"
                    autoComplete="name"
                    required
                  />
                </label>
                <label className="contact-form__field">
                  <span>Tu correo electrónico</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="nombre@correo.com"
                    autoComplete="email"
                    required
                  />
                </label>
                <label className="contact-form__field contact-form__field--message">
                  <span>Tu mensaje o sugerencia</span>
                  <textarea
                    name="message"
                    placeholder="Escribe aquí tu comentario o sugerencia..."
                    rows="5"
                    required
                  />
                </label>
              </div>
              <input type="hidden" name="_subject" value="Nuevo comentario desde la web" />
              <button className="button button--accent contact-form__submit" type="submit">
                Enviar mensaje <Send aria-hidden="true" size={16} />
              </button>
              <p className="contact-form__note">Usaré tu correo únicamente para responderte.</p>
            </form>
            <span className="contact-card__decoration" aria-hidden="true">JG</span>
          </ScrollReveal>
        </ParallaxSection>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#inicio">JG<span>.</span></a>
        <p>Diseñado y construido con intención.</p>
        <span>© {new Date().getFullYear()} Jheison Gómez</span>
      </footer>
    </>
  );
}

export default App;
