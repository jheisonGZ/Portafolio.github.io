import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { siCisco } from 'simple-icons';
import 'devicon/devicon.min.css';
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

const nameLines = ['Jheison Estiben', 'Gómez Muñoz'];
const fullName = nameLines.join(' ');
const nameCharacterCount = nameLines.reduce(
  (count, line) => count + Array.from(line).length,
  0,
);
let brandAudioContext;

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
      typewriterRoles: [
        'Lidero proyectos',
        'Me apasiona la ciencia de datos',
        'Trabajo con redes',
        'Programo soluciones',
        'Desarrollo software',
        'Diseño sistemas útiles',
      ],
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
      technologiesLabel: 'Tecnologías',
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
      nameLabel: 'Tu nombre',
      namePlaceholder: '¿Cómo te llamas?',
      emailLabel: 'Tu correo electrónico',
      emailPlaceholder: 'nombre@correo.com',
      messageLabel: 'Tu mensaje o sugerencia',
      messagePlaceholder: 'Escribe aquí tu comentario o sugerencia...',
      subject: 'Nuevo comentario desde la web',
      submit: 'Enviar mensaje',
      sending: 'Enviando...',
      successTitle: '¡Mensaje enviado!',
      successMessage: 'Gracias por escribirme. Recibí tu mensaje correctamente.',
      errorTitle: 'No se pudo enviar',
      errorMessage: 'No pudimos enviar tu mensaje. Inténtalo nuevamente.',
      alertConfirm: 'Entendido',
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
      typewriterRoles: [
        'I lead projects',
        'I enjoy data science',
        'I work with networks',
        'I build software',
        'I develop useful solutions',
        'I design useful systems',
      ],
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
      technologiesLabel: 'Technologies',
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
      nameLabel: 'Your name',
      namePlaceholder: 'What should I call you?',
      emailLabel: 'Your email address',
      emailPlaceholder: 'name@example.com',
      messageLabel: 'Your message or suggestion',
      messagePlaceholder: 'Write your message or suggestion here...',
      subject: 'New message from the portfolio website',
      submit: 'Send message',
      sending: 'Sending...',
      successTitle: 'Message sent!',
      successMessage: 'Thanks for reaching out. Your message was received.',
      errorTitle: 'Message not sent',
      errorMessage: 'We could not send your message. Please try again.',
      alertConfirm: 'Got it',
      note: 'Your email will only be used to reply to you.',
    },
    footer: 'Designed and built with intention.',
  },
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

const technologyRows = [
  [
    { name: 'Java', icon: 'devicon-java-plain colored' },
    { name: 'Python', icon: 'devicon-python-plain colored' },
    { name: 'PHP', icon: 'devicon-php-plain colored' },
    { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
    { name: 'SQL', icon: 'devicon-microsoftsqlserver-plain colored' },
    { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
    { name: 'React', icon: 'devicon-react-original colored' },
    { name: 'Blender', icon: 'devicon-blender-original colored' },
    { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-original colored' },
    { name: 'Three.js', icon: 'devicon-threejs-original colored', monochrome: true },
  ],
  [
    { name: 'Next.js', icon: 'devicon-nextjs-plain colored', monochrome: true },
    { name: 'FastAPI', icon: 'devicon-fastapi-plain colored' },
    { name: 'Linux', icon: 'devicon-linux-plain colored', monochrome: true },
    { name: 'Git', icon: 'devicon-git-plain colored' },
    { name: 'Docker', icon: 'devicon-docker-plain colored' },
    { name: 'Postman', icon: 'devicon-postman-plain colored' },
    { name: 'MySQL', icon: 'devicon-mysql-original colored' },
    { name: 'AWS', icon: 'devicon-amazonwebservices-plain colored' },
    { name: 'Cisco', icon: 'cisco' },
  ],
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

function TechnologyCard({ technology }) {
  const isCiscoIcon = technology.icon === 'cisco';

  return (
    <div className="technology-card" role="listitem">
      {isCiscoIcon ? (
        <svg className="technology-card__icon" aria-hidden="true" viewBox="0 0 24 24">
          <path fill={`#${siCisco.hex}`} d={siCisco.path} />
        </svg>
      ) : (
        <i
          className={`technology-card__icon ${technology.icon}${technology.monochrome ? ' technology-card__icon--monochrome' : ''}`}
          aria-hidden="true"
        />
      )}
      <span>{technology.name}</span>
    </div>
  );
}

function withBrandAudioContext(scheduleSound, soundDescription) {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) return;

  const context = brandAudioContext || (brandAudioContext = new AudioContextConstructor());

  if (context.state === 'running') {
    scheduleSound(context);
    return;
  }

  context.resume().then(() => scheduleSound(context)).catch((error) => {
    console.error(`Unable to play the ${soundDescription}.`, error);
  });
}

function playBrandChime() {
  withBrandAudioContext((context) => {
    const notes = [783.99, 987.77, 1174.66, 1567.98];
    const startTime = context.currentTime + 0.015;

    notes.forEach((frequency, index) => {
      const start = startTime + index * 0.085;
      const end = start + 0.72;
      const tone = context.createOscillator();
      const overtone = context.createOscillator();
      const overtoneGain = context.createGain();
      const envelope = context.createGain();

      tone.type = 'sine';
      tone.frequency.setValueAtTime(frequency, start);
      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(frequency * 2.01, start);
      overtoneGain.gain.setValueAtTime(0.16, start);
      tone.connect(envelope);
      overtone.connect(overtoneGain);
      overtoneGain.connect(envelope);
      envelope.connect(context.destination);
      envelope.gain.setValueAtTime(0.0001, start);
      envelope.gain.exponentialRampToValueAtTime(0.055, start + 0.02);
      envelope.gain.exponentialRampToValueAtTime(0.0001, end);

      tone.start(start);
      overtone.start(start);
      tone.stop(end);
      overtone.stop(end);
    });
  }, 'JG brand chime');
}

function playButtonClick() {
  withBrandAudioContext((context) => {
    const start = context.currentTime + 0.005;
    const end = start + 0.075;
    const tone = context.createOscillator();
    const envelope = context.createGain();

    tone.type = 'sine';
    tone.frequency.setValueAtTime(740, start);
    tone.frequency.exponentialRampToValueAtTime(480, end);
    tone.connect(envelope);
    envelope.connect(context.destination);
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(0.018, start + 0.008);
    envelope.gain.exponentialRampToValueAtTime(0.0001, end);
    tone.start(start);
    tone.stop(end);
  }, 'button click');
}

function Brand({ label, onClick, shouldReduceMotion }) {
  function handleClick(event) {
    playBrandChime();

    const bounds = event.currentTarget.getBoundingClientRect();
    const origin = {
      x: (bounds.left + bounds.width / 2) / window.innerWidth,
      y: (bounds.top + bounds.height / 2) / window.innerHeight,
    };
    const colors = ['#ffffff', '#d8b4fe', '#93c5fd', '#7c3aed'];

    if (!shouldReduceMotion) {
      confetti({
        particleCount: 58,
        spread: 76,
        startVelocity: 32,
        gravity: 0.9,
        scalar: 0.82,
        ticks: 190,
        origin,
        colors,
        disableForReducedMotion: true,
      });
      window.setTimeout(() => {
        confetti({
          particleCount: 30,
          spread: 106,
          startVelocity: 23,
          gravity: 1,
          scalar: 0.62,
          ticks: 150,
          origin,
          colors,
          disableForReducedMotion: true,
        });
      }, 100);
    }

    onClick?.(event);
  }

  return (
    <a className="brand" href="#inicio" onClick={handleClick} aria-label={label}>
      <span className="brand__mark" aria-hidden="true">
        <span>J</span>
        <span>G</span>
      </span>
    </a>
  );
}

function TypewriterName({ shouldReduceMotion }) {
  const [visibleCharacterCount, setVisibleCharacterCount] = useState(
    shouldReduceMotion ? nameCharacterCount : 0,
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisibleCharacterCount(nameCharacterCount);
      return undefined;
    }

    let currentCharacterCount = 0;
    let timeoutId;
    setVisibleCharacterCount(0);

    function typeNextCharacter() {
      if (currentCharacterCount >= nameCharacterCount) return;
      currentCharacterCount += 1;
      setVisibleCharacterCount(currentCharacterCount);
      timeoutId = window.setTimeout(typeNextCharacter, 85);
    }

    timeoutId = window.setTimeout(typeNextCharacter, 450);
    return () => window.clearTimeout(timeoutId);
  }, [shouldReduceMotion]);

  let characterIndex = 0;

  return (
    <span className="hero__name" aria-hidden="true">
      {nameLines.map((line, lineIndex) => (
        <span className="hero__name-line" key={line}>
          {lineIndex === 0 && visibleCharacterCount === 0 && (
            <span className="hero__name-caret" />
          )}
          {Array.from(line).map((character, index) => {
            const position = characterIndex;
            characterIndex += 1;
            const isVisible = position < visibleCharacterCount;

            return (
              <React.Fragment key={`${lineIndex}-${index}`}>
                <motion.span
                  className={character === ' ' ? 'hero__name-space' : 'hero__name-character'}
                  animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 5 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {character}
                </motion.span>
                {visibleCharacterCount < nameCharacterCount
                  && position + 1 === visibleCharacterCount && (
                  <span className="hero__name-caret" />
                )}
              </React.Fragment>
            );
          })}
        </span>
      ))}
    </span>
  );
}

function TypewriterRole({ language, shouldReduceMotion }) {
  const roles = translations[language].hero.typewriterRoles;
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleCharacterCount, setVisibleCharacterCount] = useState(
    shouldReduceMotion ? Array.from(roles[0]).length : 0,
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setPhraseIndex(0);
      setVisibleCharacterCount(Array.from(roles[0]).length);
      return undefined;
    }

    let currentPhraseIndex = 0;
    let currentCharacterCount = 0;
    let isDeleting = false;
    let timeoutId;
    setPhraseIndex(0);
    setVisibleCharacterCount(0);

    function advance() {
      const currentPhraseLength = Array.from(roles[currentPhraseIndex]).length;

      if (!isDeleting && currentCharacterCount < currentPhraseLength) {
        currentCharacterCount += 1;
        setVisibleCharacterCount(currentCharacterCount);
        timeoutId = window.setTimeout(advance, 90);
        return;
      }

      if (!isDeleting) {
        isDeleting = true;
        timeoutId = window.setTimeout(advance, 1200);
        return;
      }

      if (currentCharacterCount > 0) {
        currentCharacterCount -= 1;
        setVisibleCharacterCount(currentCharacterCount);
        timeoutId = window.setTimeout(advance, 65);
        return;
      }

      isDeleting = false;
      currentPhraseIndex = (currentPhraseIndex + 1) % roles.length;
      setPhraseIndex(currentPhraseIndex);
      timeoutId = window.setTimeout(advance, 380);
    }

    timeoutId = window.setTimeout(advance, 500);
    return () => window.clearTimeout(timeoutId);
  }, [language, roles, shouldReduceMotion]);

  const characters = Array.from(roles[phraseIndex]);

  return (
    <span className="hero__tagline-text" aria-hidden="true">
      {characters.map((character, index) => {
        const isVisible = index < visibleCharacterCount;

        return (
          <React.Fragment key={index}>
            <motion.span
              className={character === ' ' ? 'hero__tagline-space' : 'hero__tagline-character'}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 4 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {character}
            </motion.span>
            {visibleCharacterCount < characters.length
              && index + 1 === visibleCharacterCount && (
              <span className="hero__tagline-caret" />
            )}
          </React.Fragment>
        );
      })}
      {visibleCharacterCount === 0 && <span className="hero__tagline-caret" />}
    </span>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('es');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);
  const cursorGlowRef = useRef(null);
  const cursorDesignRef = useRef(null);
  const t = translations[language];
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const cursorGlow = cursorGlowRef.current;
    const cursorDesign = cursorDesignRef.current;
    const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!cursorGlow || !cursorDesign || !supportsHover || prefersReducedMotion) return undefined;

    let frameId = 0;
    let latestPointer = null;

    function handlePointerMove(event) {
      if (event.pointerType === 'touch') return;
      latestPointer = event;
      const target = event.target instanceof Element ? event.target : null;
      const isInteractive = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"], [tabindex]:not([tabindex="-1"])'),
      );
      const isTextEntry = Boolean(
        target?.closest('input[type="text"], input[type="email"], input[type="search"], input[type="tel"], input[type="url"], input[type="password"], textarea, [contenteditable="true"], [contenteditable=""]'),
      );
      cursorDesign.classList.toggle('cursor-design--interactive', isInteractive && !isTextEntry);
      cursorDesign.classList.toggle('cursor-design--text', isTextEntry);
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        if (!latestPointer) return;
        cursorGlow.style.setProperty('--pointer-x', `${latestPointer.clientX}px`);
        cursorGlow.style.setProperty('--pointer-y', `${latestPointer.clientY}px`);
        cursorDesign.style.setProperty('--pointer-x', `${latestPointer.clientX}px`);
        cursorDesign.style.setProperty('--pointer-y', `${latestPointer.clientY}px`);
        cursorGlow.classList.add('cursor-glow--visible');
        cursorDesign.classList.add('cursor-design--visible');
      });
    }

    function handlePointerLeave(event) {
      if (event.relatedTarget) return;
      latestPointer = null;
      cursorGlow.classList.remove('cursor-glow--visible');
      cursorDesign.classList.remove(
        'cursor-design--visible',
        'cursor-design--interactive',
        'cursor-design--text',
      );
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerout', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerout', handlePointerLeave);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    function handleControlClick(event) {
      if (!(event.target instanceof Element)) return;

      const control = event.target.closest('button, a.button, .site-nav__contact');
      if (
        !control
        || control.matches(':disabled')
        || control.getAttribute('aria-disabled') === 'true'
      ) {
        return;
      }

      playButtonClick();
    }

    document.addEventListener('click', handleControlClick, true);
    return () => document.removeEventListener('click', handleControlClick, true);
  }, []);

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

  async function handleContactSubmit(event) {
    event.preventDefault();
    if (isSubmittingRef.current) return;

    const form = event.currentTarget;
    isSubmittingRef.current = true;
    setIsSubmitting(true);

    try {
      let sweetAlert;
      try {
        const { default: SweetAlert } = await import('sweetalert2');
        sweetAlert = SweetAlert;
      } catch (error) {
        console.error('Unable to load the contact form alert.', error);
        window.alert(t.contact.errorMessage);
        return;
      }

      let sent = false;
      try {
        const response = await fetch('https://formsubmit.co/ajax/jheison.gomez@correounivalle.edu.co', {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(Object.fromEntries(new FormData(form))),
        });
        const result = await response.json();

        if (!response.ok || (result.success !== 'true' && result.success !== true)) {
          throw new Error(result.message || `FormSubmit returned ${response.status}.`);
        }

        sent = true;
        form.reset();
      } catch (error) {
        console.error('Contact form submission failed.', error);
      }

      try {
        await sweetAlert.fire({
          icon: sent ? 'success' : 'error',
          iconColor: sent ? '#8ed8cc' : undefined,
          title: sent ? t.contact.successTitle : t.contact.errorTitle,
          text: sent ? t.contact.successMessage : t.contact.errorMessage,
          confirmButtonText: t.contact.alertConfirm,
          confirmButtonColor: '#8b5cf6',
        });
      } catch (error) {
        console.error('Unable to display the contact form result.', error);
        window.alert(sent ? t.contact.successMessage : t.contact.errorMessage);
      }
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <div className="cursor-glow" ref={cursorGlowRef} aria-hidden="true" />
      <div className="cursor-design" ref={cursorDesignRef} aria-hidden="true">
        <svg className="cursor-design__icon" viewBox="0 0 24 32" focusable="false">
          <defs>
            <linearGradient id="cursor-design-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--accent)" />
              <stop offset="100%" stopColor="var(--mint)" />
            </linearGradient>
          </defs>
          <path
            className="cursor-design__outline"
            d="M2 1.5v28l7.1-6.5 4.6 8.5 3.7-2-4.5-8.4h8.7z"
          />
          <path
            className="cursor-design__shape"
            d="M2 1.5v28l7.1-6.5 4.6 8.5 3.7-2-4.5-8.4h8.7z"
          />
        </svg>
      </div>
      <a className="skip-link" href="#contenido">{t.skipLink}</a>
      <header className="site-header">
        <div className="site-header__inner">
          <Brand
            label={t.brandLabel}
            onClick={closeMenu}
            shouldReduceMotion={shouldReduceMotion}
          />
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
                <TypewriterName shouldReduceMotion={shouldReduceMotion} />
              </h1>
              <p className="hero__role">{t.hero.role}</p>
              <p className="hero__tagline">
                <TypewriterRole language={language} shouldReduceMotion={shouldReduceMotion} />
                <span className="sr-only">{t.hero.typewriterRoles.join('. ')}</span>
              </p>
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
          </div>
          <ScrollReveal className="skills__technologies" delay={0.12}>
            <div className="section-wrap">
              <h3 className="skills__technologies-title">{t.skills.technologiesLabel}</h3>
            </div>
            <div className="skills__marquees" role="region" aria-label={t.skills.technologiesLabel}>
              {technologyRows.map((row, index) => (
                <div
                  className={`skills__marquee-row${index === 1 ? ' skills__marquee-row--reverse' : ''}`}
                  key={index}
                  tabIndex={0}
                >
                  <div className="skills__marquee-track">
                    {[0, 1].map((copy) => (
                      <div
                        className={`skills__marquee-sequence${copy === 1 ? ' skills__marquee-sequence--clone' : ''}`}
                        key={copy}
                        role={copy === 0 ? 'list' : undefined}
                        aria-hidden={copy === 1 || undefined}
                      >
                        {row.map((technology) => (
                          <TechnologyCard key={technology.name} technology={technology} />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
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
                </div>
              </div>
              <form
                className="contact-form"
                action="https://formsubmit.co/jheison.gomez@correounivalle.edu.co"
                method="POST"
                onSubmit={handleContactSubmit}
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
                <button
                  className="button button--accent contact-form__submit"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? t.contact.sending : t.contact.submit}
                  <Send aria-hidden="true" size={16} />
                </button>
                <p className="contact-form__note">{t.contact.note}</p>
              </form>
              <span className="contact-card__decoration" aria-hidden="true">JG</span>
            </ScrollReveal>
          </div>
        </ParallaxSection>
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <p className="site-footer__tagline">{t.footer}</p>
          <nav
            className="site-footer__navigation"
            aria-label={language === 'es' ? 'Navegación del pie de página' : 'Footer navigation'}
          >
            {t.navigation.map(([label, href]) => (
              <a key={href} href={href}>{label}</a>
            ))}
            <a href="#contacto">{t.contactNav}</a>
          </nav>
          <p className="site-footer__copyright">© {new Date().getFullYear()} Jheison Gómez</p>
        </div>
      </footer>
      <ChatbotWidget language={language} />
    </>
  );
}

export default App;
