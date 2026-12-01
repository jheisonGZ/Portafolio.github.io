import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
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
  ChevronRight,
  Code2,
  Download,
  FlaskConical,
  GitBranch,
  GraduationCap,
  Languages,
  MessageCircle,
  Network,
  Moon,
  ShieldCheck,
  Send,
  Sun,
} from 'lucide-react';
import ChatbotWidget from './ChatbotWidget.jsx';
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
const SectionThreeScene = lazy(() => import('./SectionThreeScene.jsx'));

const fullName = 'Jheison Estiben Gómez Muñoz.';

const translations = {
  es: {
    pageTitle: 'Jheison Gómez | Ingeniería de Sistemas',
    pageDescription:
      'Portafolio de Jheison Estiben Gómez Muñoz, Tecnólogo en Sistemas de Información y estudiante de últimos semestres de Ingeniería de Sistemas en la Universidad del Valle.',
    skipLink: 'Saltar al contenido',
    brandLabel: 'Jheison Gómez, inicio',
    navigationLabel: 'Navegación principal',
    navigation: [
      ['Inicio', '#inicio'],
      ['Perfil', '#perfil'],
      ['Servicios', '#servicios'],
      ['Habilidades', '#habilidades'],
      ['Proyectos', '#proyectos'],
    ],
    contactNav: 'Hablemos',
    switchToEnglish: 'Cambiar idioma a inglés',
    switchToSpanish: 'Cambiar idioma a español',
    themeLight: 'Cambiar a tema claro',
    themeDark: 'Cambiar a tema oscuro',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    hero: {
      eyebrow: ['Portafolio personal', 'Software'],
      greeting: 'Hola, soy',
      role: 'Tecnólogo en Sistemas de Información',
      description:
        'Estudiante de últimos semestres de Ingeniería de Sistemas en la Universidad del Valle. Diseño y construyo soluciones digitales útiles, combinando desarrollo y una mirada centrada en las personas.',
      projectsButton: 'Explorar proyectos',
      cvButton: 'Descargar CV',
      profileAria: 'Perfil profesional de Jheison',
      academic: 'Perfil académico',
      degree: ['Últimos semestres', 'Universidad del Valle'],
      credential: 'Tecnólogo en Sistemas de Información',
      scroll: 'Desliza para conocerme',
    },
    about: {
      rail: 'Perfil',
      eyebrow: ['Sobre mí'],
      title: 'Tecnología con',
      highlight: 'propósito.',
      lead:
        'Graduado como Tecnólogo en Sistemas de Información y estudiante de últimos semestres de Ingeniería de Sistemas en la Universidad del Valle.',
      details: [
        'Me interesa convertir problemas reales en soluciones de software bien pensadas. Mi formación integra programación, datos, interacción humano-computador e infraestructura TIC, cuidando la calidad, la usabilidad y el contexto.',
        'En mis proyectos he trabajado con JavaScript, React, Angular, Java, Python, MySQL, Git y GitHub, además de modelado de datos y fundamentos de redes.',
      ],
      technologiesLabel: 'Tecnologías',
    },
    services: {
      eyebrow: ['Perfil de egreso', 'Univalle'],
      title: 'Conocimientos para',
      highlight: 'construir.',
      intro:
        'Ámbitos de formación que orientan el perfil de Ingeniería de Sistemas: desde construir software hasta gestionar infraestructura de TIC.',
    },
    skills: {
      eyebrow: ['Ingeniería de Sistemas', 'Univalle'],
      title: 'Formación con',
      highlight: 'visión integral.',
      description:
        'Mi formación conecta desarrollo de software, interacción humano-computador, análisis de datos e infraestructura de TIC. Busco aplicar esa base atendiendo a la calidad y la experiencia de las personas.',
      signature: ['Calidad', 'usabilidad', 'contexto'],
      areasLabel: 'Áreas técnicas y tecnologías',
    },
    projects: {
      eyebrow: ['Selección de trabajos'],
      title: 'Proyectos',
      highlight: 'destacados.',
      intro: 'Una muestra de interfaces y soluciones que he desarrollado o explorado.',
      openThesis: 'Abrir el despliegue de la tesis en una pestaña nueva',
    },
    contact: {
      eyebrow: ['Hablemos'],
      titleStart: '¿Tienes una idea',
      titleMiddle: 'o una ',
      titleHighlight: 'sugerencia?',
      description:
        'Cuéntame qué tienes en mente. También puedes conocer más de mi trabajo en mis perfiles profesionales.',
      cvButton: 'Descargar mi CV',
      nameLabel: 'Tu nombre',
      namePlaceholder: '¿Cómo te llamas?',
      emailLabel: 'Tu correo electrónico',
      emailPlaceholder: 'nombre@correo.com',
      messageLabel: 'Tu mensaje o sugerencia',
      messagePlaceholder: 'Escribe aquí tu comentario o sugerencia...',
      subject: 'Nuevo comentario desde la web',
      submit: 'Enviar mensaje',
      note: 'Usaré tu correo únicamente para responderte.',
    },
    footer: 'Diseñado y construido con intención.',
  },
  en: {
    pageTitle: 'Jheison Gómez | Systems Engineering',
    pageDescription:
      'Portfolio of Jheison Estiben Gómez Muñoz, an Information Systems Technologist and final-semester Systems Engineering student at Universidad del Valle.',
    skipLink: 'Skip to content',
    brandLabel: 'Jheison Gómez, home',
    navigationLabel: 'Main navigation',
    navigation: [
      ['Home', '#inicio'],
      ['Profile', '#perfil'],
      ['Services', '#servicios'],
      ['Skills', '#habilidades'],
      ['Projects', '#proyectos'],
    ],
    contactNav: "Let's talk",
    switchToEnglish: 'Switch language to English',
    switchToSpanish: 'Switch language to Spanish',
    themeLight: 'Switch to light theme',
    themeDark: 'Switch to dark theme',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    hero: {
      eyebrow: ['Professional portfolio', 'Software'],
      greeting: "Hi, I'm",
      role: 'Information Systems Technologist',
      description:
        'A Systems Engineering student in the final semesters at Universidad del Valle. I design and build useful digital solutions, combining software development with a people-centered approach.',
      projectsButton: 'Explore projects',
      cvButton: 'Download résumé',
      profileAria: "Jheison's professional profile",
      academic: 'Academic profile',
      degree: ['Final semesters', 'Universidad del Valle'],
      credential: 'Information Systems Technologist',
      scroll: 'Scroll to learn more',
    },
    about: {
      rail: 'Profile',
      eyebrow: ['About me'],
      title: 'Technology with',
      highlight: 'purpose.',
      lead:
        'Information Systems Technologist and Systems Engineering student in the final semesters at Universidad del Valle.',
      details: [
        'I enjoy turning real-world problems into thoughtful software solutions. My education spans programming, data, human-computer interaction, and ICT infrastructure, with a focus on quality, usability, and context.',
        'My projects have involved JavaScript, React, Angular, Java, Python, MySQL, Git, and GitHub, along with data modeling and networking fundamentals.',
      ],
      technologiesLabel: 'Technologies',
    },
    services: {
      eyebrow: ['Graduate profile', 'Univalle'],
      title: 'Knowledge to',
      highlight: 'build.',
      intro:
        'Core areas of Systems Engineering: from building software to managing ICT infrastructure.',
    },
    skills: {
      eyebrow: ['Systems Engineering', 'Univalle'],
      title: 'A well-rounded',
      highlight: 'education.',
      description:
        'My education connects software development, human-computer interaction, data analysis, and ICT infrastructure. I aim to apply this foundation with a focus on quality and people’s experience.',
      signature: ['Quality', 'usability', 'context'],
      areasLabel: 'Technical areas and technologies',
    },
    projects: {
      eyebrow: ['Selected work'],
      title: 'Featured',
      highlight: 'projects.',
      intro: 'A selection of interfaces and solutions I have developed or explored.',
      openThesis: 'Open the thesis deployment in a new tab',
    },
    contact: {
      eyebrow: ["Let's talk"],
      titleStart: 'Have an idea',
      titleMiddle: 'or a ',
      titleHighlight: 'suggestion?',
      description:
        "Tell me what you have in mind. You can also learn more about my work through my professional profiles.",
      cvButton: 'Download my résumé',
      nameLabel: 'Your name',
      namePlaceholder: 'What should I call you?',
      emailLabel: 'Your email address',
      emailPlaceholder: 'name@example.com',
      messageLabel: 'Your message or suggestion',
      messagePlaceholder: 'Write your message or suggestion here...',
      subject: 'New message from the portfolio website',
      submit: 'Send message',
      note: 'Your email will only be used to reply to you.',
    },
    footer: 'Designed and built with intention.',
  },
};

const nameCharacterVariants = {
  hidden: { opacity: 0, y: 9 },
  visible: { opacity: 1, y: 0 },
};

const professionalAreas = [
  {
    icon: Code2,
    number: '01',
    title: { es: 'Ingeniería de software', en: 'Software Engineering' },
    description: {
      es: 'Analizar, diseñar, desarrollar y documentar soluciones de software basadas en TIC.',
      en: 'Analyze, design, develop, and document ICT-based software solutions.',
    },
    tags: { es: ['Diseño', 'Desarrollo', 'Calidad'], en: ['Design', 'Development', 'Quality'] },
  },
  {
    icon: Accessibility,
    number: '02',
    title: { es: 'Interacción humano-computador', en: 'Human-Computer Interaction' },
    description: {
      es: 'Crear interfaces accesibles y evaluar su usabilidad desde la experiencia de las personas.',
      en: 'Create accessible interfaces and evaluate usability from the people’s perspective.',
    },
    tags: { es: ['Interfaces', 'Accesibilidad', 'Usabilidad'], en: ['Interfaces', 'Accessibility', 'Usability'] },
  },
  {
    icon: ChartNoAxesCombined,
    number: '03',
    title: { es: 'Análisis inteligente de datos', en: 'Intelligent Data Analysis' },
    description: {
      es: 'Procesar, interpretar y visualizar datos; explorar soluciones con aprendizaje automático.',
      en: 'Process, interpret, and visualize data; explore machine-learning solutions.',
    },
    tags: {
      es: ['Análisis', 'Visualización', 'Aprendizaje automático'],
      en: ['Analysis', 'Visualization', 'Machine learning'],
    },
  },
  {
    icon: FlaskConical,
    number: '04',
    title: { es: 'Computación e investigación', en: 'Computing and Research' },
    description: {
      es: 'Aplicar fundamentos de computación y métodos de investigación para abordar problemas.',
      en: 'Apply computing fundamentals and research methods to address problems.',
    },
    tags: { es: ['Algoritmos', 'Investigación', 'Innovación'], en: ['Algorithms', 'Research', 'Innovation'] },
  },
  {
    icon: Network,
    number: '05',
    title: { es: 'Infraestructura TIC', en: 'ICT Infrastructure' },
    description: {
      es: 'Diseñar y desplegar redes y servicios tecnológicos según las necesidades de cada organización.',
      en: 'Design and deploy networks and technology services to meet organizational needs.',
    },
    tags: { es: ['Redes', 'Servicios TIC', 'Despliegue'], en: ['Networks', 'ICT services', 'Deployment'] },
  },
  {
    icon: ShieldCheck,
    number: '06',
    title: { es: 'Calidad y seguridad informática', en: 'Software Quality and Information Security' },
    description: {
      es: 'Evaluar la calidad del software y contribuir a proteger redes, equipos y datos.',
      en: 'Assess software quality and help protect networks, devices, and data.',
    },
    tags: { es: ['Calidad', 'Seguridad', 'Gestión de riesgos'], en: ['Quality', 'Security', 'Risk management'] },
  },
];

const skillGroups = [
  {
    name: { es: 'Desarrollo de software', en: 'Software development' },
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Angular', 'Java', 'Python'],
  },
  {
    name: { es: 'Bases de datos', en: 'Databases' },
    technologies: ['SQL', 'MySQL', { es: 'Modelado relacional', en: 'Relational modeling' }],
  },
  {
    name: { es: 'Control de versiones', en: 'Version control' },
    technologies: ['Git', 'GitHub'],
  },
  {
    name: { es: 'Infraestructura y redes', en: 'Infrastructure and networking' },
    technologies: ['LAN', 'WLAN', 'WAN'],
  },
];

const projects = [
  {
    image: project1,
    title: { es: 'Admin Parking', en: 'Admin Parking' },
    category: { es: ['Aplicación de escritorio', 'Java'], en: ['Desktop application', 'Java'] },
    alt: {
      es: 'Interfaz de acceso de la aplicación Admin Parking',
      en: 'Admin Parking application login screen',
    },
  },
  {
    image: project2,
    title: {
      es: 'Aplicación Web Interactiva con Principios de Accesibilidad para apoyar el Bienestar Emocional de Estudiantes Universitarios',
      en: 'Interactive Web Application with Accessibility Principles to Support University Students’ Emotional Well-Being',
    },
    category: {
      es: ['Tesis', 'Accesibilidad y bienestar emocional'],
      en: ['Thesis', 'Accessibility and emotional well-being'],
    },
    alt: {
      es: 'Aplicación web interactiva de la tesis sobre accesibilidad y bienestar emocional de estudiantes universitarios',
      en: 'Interactive thesis web application about accessibility and university students’ emotional well-being',
    },
    href: 'https://accesibilidad-web-nine.vercel.app/',
  },
  ...[project3, project4, project5, project6, project7, project8, project9].map(
    (image, index) => ({
      image,
      title: {
        es: `Proyecto web ${String(index + 3).padStart(2, '0')}`,
        en: `Web project ${String(index + 3).padStart(2, '0')}`,
      },
      category: { es: ['Diseño y desarrollo web'], en: ['Web design and development'] },
      alt: {
        es: `Vista previa del proyecto web ${index + 3}`,
        en: `Preview of web project ${index + 3}`,
      },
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

function SectionThreeArt({ variant }) {
  const fallback = (
    <div className={`section-three section-three--${variant}`} aria-hidden="true">
      <span className="section-three__fallback" />
    </div>
  );

  return (
    <Suspense fallback={fallback}>
      <SectionThreeScene variant={variant} />
    </Suspense>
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
        <IconSeparatedText items={eyebrow} />
      </p>
      <h2 id={id}>
        {title} {highlight && <span>{highlight}</span>}
      </h2>
    </ScrollReveal>
  );
}

function IconSeparatedText({ items }) {
  return (
    <span className="icon-separated-text">
      {items.map((item, index) => (
        <React.Fragment key={`${item}-${index}`}>
          {index > 0 && (
            <ChevronRight
              className="icon-separated-text__separator"
              aria-hidden="true"
              size={11}
              strokeWidth={2}
            />
          )}
          <span>{item}</span>
        </React.Fragment>
      ))}
    </span>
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

function Brand({ label, onClick }) {
  return (
    <a className="brand" href="#inicio" onClick={onClick} aria-label={label}>
      <span className="brand__mark" aria-hidden="true">
        <span>J</span>
        <span>G</span>
      </span>
    </a>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('es');
  const t = translations[language];
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = language;
    document.title = t.pageTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = t.pageDescription;
  }, [language, theme, t.pageDescription, t.pageTitle]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <a className="skip-link" href="#contenido">{t.skipLink}</a>
      <header className="site-header">
        <div className="site-header__inner">
          <Brand label={t.brandLabel} onClick={closeMenu} />
          <nav
            className={`site-nav${menuOpen ? ' is-open' : ''}`}
            id="site-navigation"
            aria-label={t.navigationLabel}
          >
            {t.navigation.map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu}>{label}</a>
            ))}
            <a className="site-nav__contact" href="#contacto" onClick={closeMenu}>
              {t.contactNav} <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </nav>
          <div className="site-header__actions">
            <button
              className="language-toggle"
              type="button"
              aria-label={language === 'es' ? t.switchToEnglish : t.switchToSpanish}
              title={language === 'es' ? t.switchToEnglish : t.switchToSpanish}
              onClick={() => setLanguage((currentLanguage) => (currentLanguage === 'es' ? 'en' : 'es'))}
            >
              <Languages aria-hidden="true" size={16} />
              <span>{language === 'es' ? 'EN' : 'ES'}</span>
            </button>
            <button
              className="theme-toggle"
              type="button"
              aria-label={theme === 'dark' ? t.themeLight : t.themeDark}
              aria-pressed={theme === 'light'}
              title={theme === 'dark' ? t.themeLight : t.themeDark}
              onClick={() => setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))}
            >
              {theme === 'dark'
                ? <Sun aria-hidden="true" size={18} />
                : <Moon aria-hidden="true" size={18} />}
            </button>
            <button
              className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
              type="button"
              aria-label={menuOpen ? t.menuClose : t.menuOpen}
              aria-expanded={menuOpen}
              aria-controls="site-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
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
              <p className="eyebrow">
                <BriefcaseBusiness className="eyebrow__icon" aria-hidden="true" size={14} />
                <IconSeparatedText items={t.hero.eyebrow} />
              </p>
              <h1 id="hero-title" aria-label={`${t.hero.greeting} ${fullName}`}>
                {t.hero.greeting}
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
              <p className="hero__role">{t.hero.role}</p>
              <p className="hero__description">{t.hero.description}</p>
              <div className="hero__actions">
                <a className="button button--accent" href="#proyectos">
                  {t.hero.projectsButton} <ArrowDownRight aria-hidden="true" size={17} />
                </a>
                <a className="button button--outline" href={cvFile} download="Hoja-de-vida-Jheison-Gomez.pdf">
                  {t.hero.cvButton} <Download aria-hidden="true" size={16} />
                </a>
              </div>
            </motion.div>

            <motion.div
              className="hero__visual"
              role="group"
              aria-label={t.hero.profileAria}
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
                <p className="hero-profile__eyebrow">{t.hero.academic}</p>
                <h2>{language === 'es' ? <>Ingeniería<br />de Sistemas</> : <>Systems<br />Engineering</>}</h2>
                <p>
                  <IconSeparatedText items={t.hero.degree} />
                </p>
                <p className="hero-profile__credential">
                  <GraduationCap aria-hidden="true" size={16} />
                  <span>{t.hero.credential}</span>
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
            <span>{t.hero.scroll}</span>
            <ArrowDown aria-hidden="true" size={17} />
          </motion.a>
        </ParallaxSection>

        <ParallaxSection className="about" id="perfil" data-parallax aria-labelledby="about-title">
          <SectionThreeArt variant="profile" />
          <div className="about__inner section-wrap">
            <ScrollReveal className="about__index">
              <span>01</span>
              <span className="about__line" />
              <span>{t.about.rail}</span>
            </ScrollReveal>
            <div className="about__content">
              <SectionHeading
                id="about-title"
                number="01"
                eyebrow={t.about.eyebrow}
                title={t.about.title}
                highlight={t.about.highlight}
              />
              <ScrollReveal className="about__body" delay={0.08}>
                <p className="about__lead">{t.about.lead}</p>
                <div className="about__details">
                  {t.about.details.map((detail) => <p key={detail}>{detail}</p>)}
                </div>
              </ScrollReveal>
              <ScrollReveal className="tech-list" delay={0.14} aria-label={t.about.technologiesLabel}>
                {['JavaScript', 'React', 'Angular', 'Java', 'Python', 'MySQL', 'Git', 'GitHub'].map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </ScrollReveal>
            </div>
          </div>
        </ParallaxSection>

        <ParallaxSection className="services" id="servicios" data-parallax aria-labelledby="services-title">
          <SectionThreeArt variant="services" />
          <div className="services__inner section-wrap">
            <SectionHeading
              id="services-title"
              number="02"
              eyebrow={t.services.eyebrow}
              title={t.services.title}
              highlight={t.services.highlight}
            />
            <ScrollReveal className="services__intro" delay={0.06}>{t.services.intro}</ScrollReveal>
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
                    <h3>{service.title[language]}</h3>
                    <p>{service.description[language]}</p>
                    <ul className="tag-list">
                      {service.tags[language].map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                  </motion.article>
                );
              })}
            </ScrollStagger>
          </div>
        </ParallaxSection>

        <ParallaxSection className="skills" id="habilidades" data-parallax aria-labelledby="skills-title">
          <SectionThreeArt variant="skills" />
          <div className="skills__inner section-wrap">
            <ScrollReveal className="skills__intro">
              <SectionHeading
                id="skills-title"
                number="03"
                eyebrow={t.skills.eyebrow}
                title={t.skills.title}
                highlight={t.skills.highlight}
              />
              <p>{t.skills.description}</p>
                <p className="skills__signature">
                  <Braces aria-hidden="true" size={19} />
                  <IconSeparatedText items={t.skills.signature} />
                </p>
            </ScrollReveal>
              <ScrollReveal className="skills__list" delay={0.12} aria-label={t.skills.areasLabel}>
                {skillGroups.map((group, index) => (
                  <div className="skill-group" key={group.name.es}>
                    <p className="skill-group__title">
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {group.name[language]}
                    </p>
                    <div className="skill-group__technologies">
                      {group.technologies.map((technology) => {
                        const label = typeof technology === 'string' ? technology : technology[language];
                        return <span key={label}>{label}</span>;
                      })}
                    </div>
                  </div>
              ))}
            </ScrollReveal>
          </div>
        </ParallaxSection>

        <ParallaxSection className="projects" id="proyectos" data-parallax aria-labelledby="projects-title">
          <SectionThreeArt variant="projects" />
          <div className="projects__inner section-wrap">
            <div className="projects__heading">
              <SectionHeading
                id="projects-title"
                number="04"
                eyebrow={t.projects.eyebrow}
                title={t.projects.title}
                highlight={t.projects.highlight}
              />
              <p>{t.projects.intro}</p>
            </div>
            <ScrollStagger className="projects__grid">
              {projects.map((project, index) => (
                <motion.article className="project-card" key={project.title.es} variants={revealVariants}>
                  <div className="project-card__image">
                    <img src={project.image} alt={project.alt[language]} loading="lazy" />
                    <span className="project-card__number">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="project-card__caption">
                    <div>
                      <h3>{project.title[language]}</h3>
                      <p><IconSeparatedText items={project.category[language]} /></p>
                    </div>
                    {project.href ? (
                      <a
                        className="project-card__arrow"
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t.projects.openThesis}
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

        <ParallaxSection className="contact" id="contacto" data-parallax aria-labelledby="contact-title">
          <div className="contact__inner section-wrap">
            <ScrollReveal className="contact-card">
              <SectionThreeArt variant="contact" />
              <div className="contact-card__copy">
                <p className="eyebrow">
                  <MessageCircle className="eyebrow__icon" aria-hidden="true" size={14} />
                  <IconSeparatedText items={t.contact.eyebrow} />
                </p>
                <h2 id="contact-title">
                  {t.contact.titleStart}<br />{t.contact.titleMiddle}
                  <span>{t.contact.titleHighlight}</span>
                </h2>
                <p>{t.contact.description}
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
                    {t.contact.cvButton} <Download aria-hidden="true" size={16} />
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
                    <span>{t.contact.nameLabel}</span>
                    <input
                      type="text"
                      name="name"
                      placeholder={t.contact.namePlaceholder}
                      autoComplete="name"
                      required
                    />
                  </label>
                  <label className="contact-form__field">
                    <span>{t.contact.emailLabel}</span>
                    <input
                      type="email"
                      name="email"
                      placeholder={t.contact.emailPlaceholder}
                      autoComplete="email"
                      required
                    />
                  </label>
                  <label className="contact-form__field contact-form__field--message">
                    <span>{t.contact.messageLabel}</span>
                    <textarea
                      name="message"
                      placeholder={t.contact.messagePlaceholder}
                      rows="5"
                      required
                    />
                  </label>
                </div>
                <input type="hidden" name="_subject" value={t.contact.subject} />
                <button className="button button--accent contact-form__submit" type="submit">
                  {t.contact.submit} <Send aria-hidden="true" size={16} />
                </button>
                <p className="contact-form__note">{t.contact.note}</p>
              </form>
              <span className="contact-card__decoration" aria-hidden="true">JG</span>
            </ScrollReveal>
          </div>
        </ParallaxSection>
      </main>

      <footer className="site-footer">
        <Brand label={t.brandLabel} />
        <p>{t.footer}</p>
        <span>© {new Date().getFullYear()} Jheison Gómez</span>
      </footer>
      <ChatbotWidget language={language} />
    </>
  );
}

export default App;
