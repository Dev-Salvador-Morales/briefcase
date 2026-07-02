export const profile = {
  name: 'Salvador Morales Alarcón',
  title: 'Ingeniero de Software & Docente',
  age: 25,
  bio: 'Ingeniero en Sistemas Computacionales con pasión por la tecnología, el desarrollo de sistemas robustos y la enseñanza. Combino rigurosidad técnica con claridad pedagógica para transmitir conocimientos complejos de forma accesible.',
  bioExtended:
    'Creo firmemente en el aprendizaje práctico y continuo. Cuando no estoy diseñando arquitecturas de software o impartiendo clases, dedico mi tiempo a la mecánica automotriz, el car audio de alta fidelidad y el gaming estratégico.',
};

export const skills = [
  { category: 'Frontend', items: ['React', 'Next.js', 'Angular', 'TypeScript', 'Tailwind CSS', 'LitElement'] },
  { category: 'Backend', items: ['Node.js', 'Java', 'Spring Boot', 'Microservicios'] },
  { category: 'DevOps', items: ['Jenkins', 'GitHub Actions', 'Bitbucket', 'CI/CD'] },
  { category: 'Sistemas', items: ['Linux (Ubuntu)', 'REST APIs', 'Scrum'] },
];

export const interests = [
  { icon: '⚙️', label: 'Mecánica', description: 'Apasionado por los automóviles y la ingeniería mecánica.' },
  { icon: '🔊', label: 'Música', description: 'Car audio de alta fidelidad y Rels B.' },
  { icon: '🎮', label: 'Gaming', description: 'Age of Empires y Call of Duty.' },
  { icon: '🐕', label: 'Vida diaria', description: 'Me gusta salir de paseo y desconectar al aire libre.' },
];

export const education = {
  degree: 'Ingeniería en Sistemas Computacionales',
  status: 'Titulado',
  school: 'Liceo UPG — Universidad Pedro de Gante',
  description:
    'Formación en desarrollo de software, arquitectura de microservicios, diseño web y gestión de bases de datos.',
  technologies: ['Java', 'Spring Boot', 'JavaScript', 'React', 'TypeScript', 'HTML/CSS', 'Microservicios'],
  certificates: [
    { title: 'Título profesional', description: 'Ingeniería en Sistemas Computacionales' },
    { title: 'Certificado 1', description: 'Espacio para agregar certificado' },
    { title: 'Certificado 2', description: 'Espacio para agregar certificado' },
    { title: 'Certificado 3', description: 'Espacio para agregar certificado' },
  ],
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  technologies: string[];
  highlights: { title: string; description: string }[];
  evidence?: string;
};

export const experiences: Experience[] = [
  {
    role: 'Desarrollador Web',
    company: 'Agave Media',
    period: 'Agosto 2022 – Enero 2023',
    technologies: ['Angular', 'Node.js', 'Core Web Vitals'],
    highlights: [
      {
        title: 'Optimización Core Web Vitals',
        description:
          'Diagnostiqué y optimicé una plataforma web médica (sector odontológico) en Angular, elevando los puntajes de PageSpeed y las métricas de Core Web Vitals.',
      },
      {
        title: 'Desarrollo Full-Stack',
        description:
          'Conecté flujos frontend con un servidor en Node.js para dar soporte a operaciones CRUD completas.',
      },
    ],
    evidence: 'Captura de métricas PageSpeed antes/después',
  },
  {
    role: 'Analista de Desarrollo Frontend',
    company: 'Indra (Minsait)',
    period: 'Febrero 2023 – Agosto 2023',
    technologies: ['LitElement', 'Bootstrap', 'SCSS', 'REST', 'Scrum'],
    highlights: [
      {
        title: 'Componentes modulares',
        description:
          'Construí web components reutilizables con LitElement, gestionando flujos dinámicos mediante eventos personalizados y paso de propiedades.',
      },
      {
        title: 'APIs seguras',
        description:
          'Integré servicios REST con esquemas de autenticación bancaria (tsec) y manejo robusto de excepciones.',
      },
      {
        title: 'Diseño responsivo',
        description:
          'Maqueté interfaces accesibles con Bootstrap y SCSS, garantizando consistencia visual y usabilidad.',
      },
      {
        title: 'Metodología ágil',
        description: 'Participación activa en flujos Scrum con entregas incrementales en cada Sprint.',
      },
    ],
    evidence: 'Captura de componentes o interfaces desarrolladas',
  },
  {
    role: 'Desarrollador de Software',
    company: 'BBVA',
    period: 'Agosto 2023 – Enero 2025',
    technologies: ['Angular', 'TypeScript', 'React', 'Java', 'Jenkins', 'GitHub Actions'],
    highlights: [
      {
        title: 'Arquitectura BFF',
        description:
          'Diseñé y construí un módulo Backend-for-Frontend para carga masiva de archivos con Angular y TypeScript, reduciendo la complejidad de integración con microservicios Java.',
      },
      {
        title: 'Integración financiera',
        description:
          'Acoplé componentes frontend con backends bancarios (Cells, JSP, Framework Nacar) sobre arquitecturas React y Angular.',
      },
      {
        title: 'Optimización de rendimiento',
        description:
          'Implementé Lazy Loading en plataformas internas, reduciendo significativamente los tiempos de carga.',
      },
      {
        title: 'Estandarización de APIs',
        description:
          'Centralicé el consumo REST con Fetch API, unificando el control de errores a nivel global.',
      },
      {
        title: 'DevOps',
        description:
          'Automaticé despliegues con pipelines CI/CD en Jenkins, Bitbucket y GitHub Actions.',
      },
    ],
    evidence: 'Diagrama de arquitectura BFF o pipeline CI/CD',
  },
];

export const projects = [
  {
    title: 'Optimización plataforma médica',
    company: 'Agave Media',
    description: 'Mejora de Core Web Vitals en plataforma Angular del sector odontológico.',
    technologies: ['Angular', 'Node.js', 'PageSpeed'],
    evidence: 'Screenshot de métricas PageSpeed',
  },
  {
    title: 'Web Components bancarios',
    company: 'Indra (Minsait)',
    description: 'Componentes modulares con LitElement para flujos dinámicos de datos.',
    technologies: ['LitElement', 'REST', 'Bootstrap'],
    evidence: 'Captura de componentes en producción',
  },
  {
    title: 'Módulo BFF — Carga masiva',
    company: 'BBVA',
    description: 'Backend-for-Frontend para gestión masiva de archivos integrado con microservicios Java.',
    technologies: ['Angular', 'TypeScript', 'Java'],
    evidence: 'Diagrama de arquitectura',
  },
  {
    title: 'Pipelines CI/CD',
    company: 'BBVA',
    description: 'Automatización de despliegues con Jenkins, Bitbucket y GitHub Actions.',
    technologies: ['Jenkins', 'GitHub Actions', 'Bitbucket'],
    evidence: 'Captura de pipeline exitoso',
  },
];

export const contact = {
  email: 'salvador.morales@email.com',
  linkedin: 'https://linkedin.com/in/tu-perfil',
  github: 'https://github.com/tu-usuario',
  cvPath: '/cv-salvador-morales.pdf',
};
