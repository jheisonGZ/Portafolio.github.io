import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronRight,
  Code2,
  FileText,
  GraduationCap,
  MessagesSquare,
  Send,
  X,
} from 'lucide-react';
import { useReducedMotion } from 'motion/react';

const chatbotCopy = {
  es: {
    eyebrow: 'PORTAFOLIO PERSONAL',
    title: 'Asistente de Jheison',
    closeAssistant: 'Cerrar asistente',
    welcome:
      'Hola, soy el asistente del portafolio. Puedo ayudarte a conocer la formación, los proyectos y la tesis de Jheison.',
    suggestionsAria: 'Preguntas sugeridas',
    suggestionsTitle: 'Explora el portafolio',
    inputLabel: 'Escribe una pregunta',
    inputPlaceholder: 'Pregunta por el perfil o los proyectos...',
    sendMessage: 'Enviar mensaje',
    launcherClose: 'Cerrar',
    launcherOpen: 'Asistente',
    questions: [
      { label: 'Formación académica', question: '¿Cuál es tu formación?', icon: GraduationCap },
      { label: 'Tesis y accesibilidad', question: 'Cuéntame de la tesis', icon: FileText },
      { label: 'Tecnologías y proyectos', question: '¿Qué tecnologías manejas?', icon: Code2 },
    ],
    answers: {
      thesis:
        'La tesis es una aplicación web interactiva con principios de accesibilidad para apoyar el bienestar emocional de estudiantes universitarios.',
      thesisLink: 'Visitar la aplicación',
      skills:
        'Su portafolio presenta experiencia y formación en desarrollo web, Java, Python, bases de datos, Git y redes.',
      skillsLink: 'Ver habilidades',
      education:
        'Jheison es Tecnólogo en Sistemas de Información y estudiante de últimos semestres de Ingeniería de Sistemas en la Universidad del Valle.',
      educationLink: 'Ver perfil',
      projects:
        'En la sección de proyectos encontrarás aplicaciones y trabajos de desarrollo, incluida la tesis sobre accesibilidad y bienestar emocional.',
      projectsLink: 'Explorar proyectos',
      fallback:
        'Puedo orientarte sobre la formación, las tecnologías, los proyectos y la tesis de Jheison. ¿Qué tema te interesa?',
    },
  },
  en: {
    eyebrow: 'PERSONAL PORTFOLIO',
    title: "Jheison's assistant",
    closeAssistant: 'Close assistant',
    welcome:
      "Hi, I'm the portfolio assistant. I can help you learn about Jheison's education, projects, and thesis.",
    suggestionsAria: 'Suggested questions',
    suggestionsTitle: 'Explore the portfolio',
    inputLabel: 'Write a question',
    inputPlaceholder: 'Ask about the profile or projects...',
    sendMessage: 'Send message',
    launcherClose: 'Close',
    launcherOpen: 'Assistant',
    questions: [
      { label: 'Education', question: 'What is your education?', icon: GraduationCap },
      { label: 'Thesis and accessibility', question: 'Tell me about the thesis', icon: FileText },
      { label: 'Technologies and projects', question: 'What technologies do you use?', icon: Code2 },
    ],
    answers: {
      thesis:
        'The thesis is an interactive web application that uses accessibility principles to support university students’ emotional well-being.',
      thesisLink: 'Visit the application',
      skills:
        'The portfolio highlights experience and education in web development, Java, Python, databases, Git, and networking.',
      skillsLink: 'View skills',
      education:
        'Jheison is an Information Systems Technologist and a Systems Engineering student in the final semesters at Universidad del Valle.',
      educationLink: 'View profile',
      projects:
        'The projects section features applications and development work, including the thesis on accessibility and emotional well-being.',
      projectsLink: 'Explore projects',
      fallback:
        'I can help with questions about Jheison’s education, technologies, projects, and thesis. What would you like to know?',
    },
  },
};

function answerQuestion(question, language) {
  const copy = chatbotCopy[language];
  const normalizedQuestion = question.toLocaleLowerCase();

  if (/(tesis|thesis|bienestar|well-being|emocional|emotional|accesibilidad|accessibility)/.test(normalizedQuestion)) {
    return {
      content: copy.answers.thesis,
      link: {
        href: 'https://accesibilidad-web-nine.vercel.app/',
        label: copy.answers.thesisLink,
        external: true,
      },
    };
  }

  if (/(tecnolog|technolog|habilidad|skill|herramient|tools?|lenguaje|language|program|database|redes|network)/.test(normalizedQuestion)) {
    return {
      content: copy.answers.skills,
      link: { href: '#habilidades', label: copy.answers.skillsLink },
    };
  }

  if (/(formaci|education|estud|stud|univalle|ingenier|engineering|degree)/.test(normalizedQuestion)) {
    return {
      content: copy.answers.education,
      link: { href: '#perfil', label: copy.answers.educationLink },
    };
  }

  if (/(proyecto|project|trabajo|work|portafolio|portfolio)/.test(normalizedQuestion)) {
    return {
      content: copy.answers.projects,
      link: { href: '#proyectos', label: copy.answers.projectsLink },
    };
  }

  return { content: copy.answers.fallback };
}

export default function ChatbotWidget({ language }) {
  const copy = chatbotCopy[language];
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState([{
    id: 'welcome',
    role: 'assistant',
    content: chatbotCopy.es.welcome,
  }]);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const messagesEndRef = useRef(null);
  const messageId = useRef(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setMessages((currentMessages) => currentMessages.map((message) => (
      message.id === 'welcome' ? { ...message, content: copy.welcome } : message
    )));
  }, [copy.welcome]);

  useEffect(() => {
    if (!isOpen) return undefined;

    inputRef.current?.focus();
    function handleKeyDown(event) {
      if (event.key === 'Escape') closeChat();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  function closeChat() {
    setIsOpen(false);
    launcherRef.current?.focus();
  }

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'end',
    });
  }, [isOpen, messages, shouldReduceMotion]);

  function sendMessage(question) {
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) return;

    const reply = answerQuestion(trimmedQuestion, language);
    const userMessage = {
      id: `message-${messageId.current += 1}`,
      role: 'user',
      content: trimmedQuestion,
    };
    const assistantMessage = {
      id: `message-${messageId.current += 1}`,
      role: 'assistant',
      ...reply,
    };

    setMessages((currentMessages) => [...currentMessages, userMessage, assistantMessage]);
    setDraft('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage(draft);
  }

  return (
    <div className={`chatbot${isOpen ? ' is-open' : ''}`}>
      <section
        className="chatbot__panel"
        id="chatbot-panel"
        role="dialog"
        aria-labelledby="chatbot-title"
        aria-modal="false"
        hidden={!isOpen}
      >
        <header className="chatbot__header">
          <span className="chatbot__avatar" aria-hidden="true">
            <MessagesSquare size={20} />
          </span>
          <div className="chatbot__heading">
            <p className="chatbot__eyebrow">{copy.eyebrow}</p>
            <h2 id="chatbot-title">{copy.title}</h2>
          </div>
          <button
            className="chatbot__close"
            type="button"
            aria-label={copy.closeAssistant}
            onClick={closeChat}
          >
            <X size={18} />
          </button>
        </header>

        <div className="chatbot__messages" role="log" aria-live="polite" aria-relevant="additions">
          {messages.map((message) => (
            <div className={`chatbot__message chatbot__message--${message.role}`} key={message.id}>
              {message.role === 'assistant' && (
                <span className="chatbot__message-avatar" aria-hidden="true">
                  <MessagesSquare size={14} />
                </span>
              )}
              <div className="chatbot__bubble">
                <p>{message.content}</p>
                {message.link && (
                  <a
                    className="chatbot__message-link"
                    href={message.link.href}
                    target={message.link.external ? '_blank' : undefined}
                    rel={message.link.external ? 'noopener noreferrer' : undefined}
                  >
                    {message.link.label}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))}
          {messages.length === 1 && (
            <div className="chatbot__suggestions" aria-label={copy.suggestionsAria}>
              <p className="chatbot__suggestions-title">{copy.suggestionsTitle}</p>
              {copy.questions.map(({ label, question, icon: Icon }) => (
                <button
                  type="button"
                  key={question}
                  onClick={() => sendMessage(question)}
                >
                  <span className="chatbot__suggestion-icon" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <span>{label}</span>
                  <ChevronRight className="chatbot__suggestion-arrow" size={16} aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className="chatbot__form" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="chatbot-input">{copy.inputLabel}</label>
          <input
            id="chatbot-input"
            ref={inputRef}
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={copy.inputPlaceholder}
            autoComplete="off"
            maxLength={500}
            required
          />
          <button type="submit" aria-label={copy.sendMessage} disabled={!draft.trim()}>
            <Send size={17} aria-hidden="true" />
          </button>
        </form>
      </section>

      <button
        ref={launcherRef}
        className="chatbot__launcher"
        type="button"
        aria-label={isOpen ? copy.closeAssistant : copy.launcherOpen}
        aria-expanded={isOpen}
        aria-controls="chatbot-panel"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X size={20} aria-hidden="true" /> : <BriefcaseBusiness size={19} aria-hidden="true" />}
        <span>{isOpen ? copy.launcherClose : copy.launcherOpen}</span>
      </button>
    </div>
  );
}
