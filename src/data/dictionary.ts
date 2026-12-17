export type Language = "pt" | "en" | "es";

export const languageCorrespondence = {
  pt: "Português",
  en: "English",
  es: "Español",
};

export const dictionary = {
  en: {
    header: {
      home: "Home",
      sections: "Sections",
      settings: "Settings",
      menu: "Open main menu",
      about: "About",
      projects: "Projects",
      contact: "Contact",
      language: "Language",
      theme: "Theme Color",
      themeColor: {
        light: "Light",
        dark: "Dark",
        highContrast: "High Contrast",
      },
    },
    home: {
      title: "Hey, it's me, ",
      description: "I'm a developer who works with  ",
    },
    about: {
      aboutTitle: "AboutMe",
      presentation:
        "Full-stack developer with 1 year of hands-on experience, focused on organization and clean code. I build complete applications using TypeScript, React, and Node.js, with a focus on performance, scalability, and user experience.",
    },
    projects: {
      sectionTitle: "Projects",
      demoLabel: "View demo",
      repoLabel: "Repository",
      closeLabel: "Close",
    },
    contact: {
      sectionTitle: "Contact",
      description:
        "If you want to get in touch with me, whether it's for new opportunities or just to chat, feel free to reach out to me through any of these channels:",
    },
  },

  es: {
    header: {
      home: "Inicio",
      sections: "Secciones",
      settings: "Configuraciones",
      menu: "Abrir menú principal",
      about: "Acerca de",
      projects: "Proyectos",
      contact: "Contacto",
      language: "Idioma",
      theme: "Color del tema",
      themeColor: {
        light: "Claro",
        dark: "Oscuro",
        highContrast: "Alto Contraste",
      },
    },
    home: {
      title: "Hola! Soy ",
      description: "Me dedico al desarrollo de  ",
    },
    about: {
      aboutTitle: "QuienSoy",
      presentation:
        "Desarrollador full-stack con un año de experiencia práctica, centrado en la organización y el código limpio. Desarrollo aplicaciones completas en TypeScript, React y Node.js, prestando especial atención al rendimiento, la escalabilidad y la experiencia del usuario.",
    },
    projects: {
      sectionTitle: "Proyectos",
      demoLabel: "Ver demo",
      repoLabel: "Repositorio",
      closeLabel: "Cerrar",
    },
    contact: {
      sectionTitle: "Contacto",
      description:
        "Si quieres ponerte en contacto conmigo, ya sea para nuevas oportunidades o simplemente para charlar, no dudes en encontrarme en alguno de estos canales:",
    },
  },

  pt: {
    header: {
      home: "Início",
      sections: "Seções",
      settings: "Configurações",
      menu: "Abrir menu principal",
      about: "Sobre",
      projects: "Projetos",
      contact: "Contato",
      language: "Idioma",
      theme: "Cor do tema",
      themeColor: {
        light: "Claro",
        dark: "Escuro",
        highContrast: "Alto Contraste",
      },
    },
    home: {
      title: "Olá, me chamo ",
      description: "Eu sou desenvolvedor ",
    },
    about: {
      aboutTitle: "SobreMim",
      presentation:
        "Desenvolvedor full-stack com 1 ano de experiência prática, focado em organização e código limpo. Construo aplicações completas em TypeScript, React e Node.js, com foco em performance, escalabilidade e experiência de usuário.",
    },
    projects: {
      sectionTitle: "Projetos",
      demoLabel: "Ver demo",
      repoLabel: "Repositório",
      closeLabel: "Fechar",
    },
    contact: {
      sectionTitle: "Contato",
      description:
        "Se quiser entrar em contato comigo, seja para novas oportunidades ou apenas para bater um papo, sinta-se à vontade para me encontrar em algum desses canais:",
    },
  },
} as const;

export const projectDictionary = {
  en: {
    project1: {
      title: "YouZen",
      description:
        "A wellness and meditation app built with Next.js, Tailwind, and TypeScript. Explore guided breathing exercises, relaxing soundscapes, inspiring quotes, a gratitude journal, and much more — everything you need to find balance and peace in your daily life.",
      demoLink: "https://youzen.vercel.app/",
      repoLink: "https://github.com/venicius8/youzen",
    },
    project2: {
      title: "LangMachine",
      description:
        "LangMachine is an offline-first API. It ensures data persistence—managing users, sessions, and chat history via PostgreSQL, while delivering intelligent tutoring through a locally run Ollama model, guaranteeing privacy and uninterrupted learning.",
      demoLink: "",
      repoLink: "https://github.com/venicius8/langmachine",
    },
  },
  es: {
    project1: {
      title: "YouZen",
      description:
        "Una aplicación de bienestar y meditación creada con Next.js, Tailwind y TypeScript. Explora ejercicios guiados de respiración, paisajes sonoros relajantes, citas inspiradoras, un diario de gratitud y mucho más: todo lo que necesitas para encontrar equilibrio y paz en tu día a día.",
      demoLink: "https://youzen.vercel.app/",
      repoLink: "https://github.com/venicius8/youzen",
    },
    project2: {
      title: "LangMachine",
      description:
        "LangMachine es una API offline-first. Garantiza la persistencia de datos, gestionando usuarios, sesiones e historial de chat a través de PostgreSQL, mientras ofrece tutoría inteligente mediante un modelo Ollama ejecutado localmente, asegurando privacidad y aprendizaje ininterrumpido.",
      demoLink: "",
      repoLink: "https://github.com/venicius8/langmachine",
    },
  },
  pt: {
    project1: {
      title: "YouZen",
      description:
        "Um aplicativo de bem-estar e meditação criado com Next.js, Tailwind e TypeScript. Explore práticas guiadas de respiração, paisagens sonoras relaxantes, citações inspiradoras, um diário de gratidão e muito mais — tudo o que você precisa para encontrar equilíbrio e paz no seu dia a dia.",
      demoLink: "https://youzen.vercel.app/",
      repoLink: "https://github.com/venicius8/youzen",
    },
    project2: {
      title: "LangMachine",
      description:
        "LangMachine é uma API offline-first. Garante a persistência de dados—gerenciando usuários, sessões e histórico de chat via PostgreSQL, enquanto oferece tutoria inteligente por meio de um modelo Ollama executado localmente, garantindo privacidade e aprendizado ininterrupto.",
      demoLink: "",
      repoLink: "https://github.com/venicius8/langmachine",
    },
  },
} as const;
