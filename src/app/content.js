// All of the site's text lives here. Edit this file to update the site.

export const profile = {
  name: "Manoj Kumar Gummadi",
  title: "Software Engineer, Data & AI",
  intro:
    "I build full-stack web and mobile applications, backend services and AI tools. I work at Amorphyx on data infrastructure and internal AI tooling for semiconductor R&D, and I hold a master's in computer science from Oregon State University.",
  email: "manojgummadik@gmail.com",
  github: "https://github.com/mkg5599",
  linkedin: "https://www.linkedin.com/in/manoj-kumar-gummadi/",
  resume: "/Manoj_Gummadi_Resume.pdf",
};

export const experience = [
  {
    title: "Software Engineer, Data & AI",
    company: "Amorphyx",
    location: "Corvallis, Oregon",
    dates: "Jul 2025 – Present",
    points: [
      "Joined as an intern and moved to full-time after graduating in December 2025. I own internal R&D tools from scoping with lab engineers through to launch.",
      "Build React and TypeScript admin panels on FastAPI services, which cut manual review effort by 40%.",
      "Designed normalized PostgreSQL schemas that support nearly 100K records per experiment, with Pydantic validation.",
      "Automated ETL pipelines with Python, pandas and Google Apps Script, cutting manual data entry by 60%.",
      "Built a RAG model that suggests data to lab engineers, and a PyQt6 desktop app that runs test scripts and plots the results.",
      "Improved page load time by 35% with query optimization, code splitting and lazy loading.",
    ],
  },
  {
    title: "AI Trainer & Reviewer (Contract)",
    company: "Handshake AI",
    location: "Remote",
    dates: "Jan 2026 – Sep 2026",
    points: [
      "Wrote and reviewed Python, JavaScript and TypeScript code used to train and evaluate AI models.",
      "Ranked model responses for accuracy, safety and reasoning, with written justifications, and wrote red-team prompts.",
    ],
  },
  {
    title: "Software Developer, Generative AI Platforms",
    company: "Oregon State University",
    location: "Corvallis, Oregon",
    dates: "Sep 2023 – Dec 2025",
    points: [
      "Shipped SpeedScore, a web and mobile app for speedgolfers, to more than 1,000 users.",
      "Built a customer-support RAG chatbot with LangChain and Pinecone that answered over 1,000 queries a day, with safeguards for personal data.",
      "Improved Core Web Vitals scores by 40% and added end-to-end tests with Jest and Playwright.",
      "Rebuilt the OSU Outdoor School Salesforce app with Lightning Web Components and Apex.",
    ],
  },
  {
    title: "Graduate Teaching Assistant",
    company: "Oregon State University",
    location: "Corvallis, Oregon",
    dates: "Dec 2024 – Dec 2025",
    points: [
      "Supported Introduction to Databases and Human-Computer Interaction: held office hours, graded projects and helped students with SQL and ER modeling.",
    ],
  },
  {
    title: "Software Engineer II",
    company: "Q3 Technologies",
    location: "Gurugram, India",
    dates: "Nov 2020 – Aug 2023",
    points: [
      "Led an Agile team of 15 engineers building Freedo Rental Services for web and mobile, a platform serving more than 1M users.",
      "Designed backend services with Node.js, Spring Boot, GraphQL, PostgreSQL and Redis, cutting API latency by 30%.",
      "Deployed Dockerized microservices on AWS EKS with GitLab CI/CD and NGINX, sustaining 99.9% uptime.",
      "Built a shared React and React Native component library that cut front-end rework by 25%.",
      "Mentored 5 engineers and ran code reviews.",
    ],
  },
];

// Project descriptions follow the code and READMEs in each GitHub repository.
export const projects = [
  {
    title: "Voice Shopping Agent",
    description:
      "A voice-enabled assistant that answers questions about a product catalog. A Gemini agent calls tools on a Model Context Protocol server built with FastAPI, and the Next.js chat app streams each step as it happens. Search uses Gemini embeddings and falls back to keywords.",
    tech: ["Next.js", "TypeScript", "FastAPI", "Python", "MCP", "Gemini"],
    image: "/images/projects/voice-shopping-agent.png",
    live: "https://mcp-voice-app.manojkumargummadi.com/",
    code: "https://github.com/mkg5599/mcp-voice-app",
  },
  {
    title: "SpeedScore",
    description:
      "An app for speedgolfers to log rounds hole by hole, explore course maps and follow other players. I contributed to the MERN web app, then built the iOS and Android app for my master's project, with biometric login and offline request queueing.",
    tech: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "Node.js", "MongoDB"],
    image: "/images/projects/speedscore.png",
    live: "https://www.speedscore.org/",
    code: "https://github.com/mkg5599/SpeedScore",
  },
  {
    title: "Freedo Rental Services",
    description:
      "A two-wheeler rental platform for India with a website, a mobile app and an admin interface, including location tracking and secure payments. I led the team of 15 that built it at Q3 Technologies. The app has passed 1M downloads on the Play Store.",
    tech: ["React", "Redux", "Node.js", "Express", "PostgreSQL", "AWS"],
    image: "/images/projects/freedo.png",
    live: "https://freedo.rentals/",
    code: "https://github.com/mkg5599/Freedo-Rental-Services",
  },
  {
    title: "NextStep",
    description:
      "A professional networking app for iOS and Android, inspired by LinkedIn. It has a feed with likes and comments, profiles, real-time chat, notifications and offline caching.",
    tech: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "Firebase", "React Query"],
    code: "https://github.com/mkg5599/NextStep",
  },
  {
    title: "Hybrid Recommendation System",
    description:
      "A product recommender for Amazon fashion data that combines text similarity (TF-IDF and Word2Vec), image similarity (VGG-16) and collaborative filtering on ratings.",
    tech: ["Python", "TensorFlow", "Keras", "scikit-learn", "NLTK"],
    code: "https://github.com/mkg5599/Hybrid-Recommendation-System",
  },
  {
    title: "Machine Learning Projects",
    description:
      "Four studies: housing price prediction, sentiment analysis, document classification and binary classification. They compare perceptron, k-NN, logistic, Lasso and Ridge models, with feature engineering and hyperparameter tuning.",
    tech: ["Python", "scikit-learn", "pandas", "Word2Vec"],
    code: "https://github.com/mkg5599/Machine-Learning-Projects",
  },
  {
    title: "3D Traffic Simulation",
    description:
      "A real-time 3D traffic simulation in C++ and OpenGL. Vehicles follow lane rules and traffic lights that run on a timer or from the keyboard. The repository also holds my other computer graphics coursework, including GLSL shaders.",
    tech: ["C++", "OpenGL", "GLSL"],
    code: "https://github.com/mkg5599/ComputerGraphics",
  },
];

export const skills = [
  {
    group: "Languages",
    items: "Python, TypeScript, JavaScript, Java, Go, C++, C, C#, PHP, SQL",
  },
  {
    group: "Frontend and mobile",
    items:
      "React, Next.js, React Native, Expo, Redux Toolkit, Tailwind CSS, Angular, three.js",
  },
  {
    group: "Backend",
    items:
      "Node.js, Express, FastAPI, Spring Boot, NestJS, GraphQL, REST, RabbitMQ, Apache Kafka",
  },
  {
    group: "AI and machine learning",
    items:
      "RAG, Model Context Protocol, LangChain, Gemini, OpenAI, Pinecone, PyTorch, TensorFlow, scikit-learn",
  },
  {
    group: "Data",
    items: "PostgreSQL, MongoDB, Redis, MySQL, DynamoDB, Firebase, pandas",
  },
  {
    group: "Cloud and DevOps",
    items:
      "AWS, Docker, Kubernetes, Terraform, Ansible, NGINX, GitHub Actions, GitLab CI/CD, Vercel",
  },
  {
    group: "Testing",
    items: "Jest, Playwright, Cypress, React Testing Library, Detox, pytest",
  },
];

export const education = [
  {
    school: "Oregon State University",
    degree: "Master of Science in Computer Science",
    detail: "GPA 4.0 / 4.0",
    dates: "Sep 2023 – Dec 2025",
  },
  {
    school: "Indian Institute of Information Technology Kota",
    degree: "Bachelor's in Computer Science",
    detail: "GPA 3.2 / 4.0",
    dates: "Aug 2016 – May 2020",
  },
];

export const certifications = [
  { name: "AWS Certified Solutions Architect – Associate", detail: "Expires Dec 2028" },
  { name: "AWS Certified Cloud Practitioner", detail: "Expires May 2028" },
];
