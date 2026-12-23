// All of the site's text lives here. Edit this file to update the site.

export const profile = {
  name: "Manoj Kumar Gummadi",
  title: "Software Engineer, Data & AI",
  headline: "I design and build the systems behind web, mobile and AI products.",
  intro:
    "I build data and AI tools for semiconductor R&D at Amorphyx. Before that, I led a team of 15 engineers on a rental platform with more than 1M users.",
  email: "manojgummadik@gmail.com",
  github: "https://github.com/mkg5599",
  linkedin: "https://www.linkedin.com/in/manoj-kumar-gummadi/",
  resume: "/Manoj_Gummadi_Resume.pdf",
};

// "results" are the figures shown beside a job, and "diagram" is the system it describes:
// each inner list is one step, drawn from left to right. "branch" places the job on the
// career graph: months are [year, month], and lanes count down from the top (0 is the main line).
export const experience = [
  {
    title: "Software Engineer, Data & AI",
    company: "Amorphyx",
    location: "Corvallis, Oregon",
    dates: "Jul 2025 – Present",
    color: "teal",
    branch: { start: [2025, 7], lane: -2, note: "Intern, then full-time" },
    results: [
      { value: "60%", label: "less manual data entry" },
      { value: "40%", label: "less manual review" },
      { value: "35%", label: "faster page loads" },
    ],
    diagram: [["Lab data"], ["Python ETL"], ["PostgreSQL"], ["FastAPI"], ["React panels"]],
    points: [
      "Joined as an intern and moved to full-time after graduating in December 2025. I own internal R&D tools from scoping with lab engineers through to launch.",
      "Build React and TypeScript admin panels on FastAPI services that validate and ingest experiment data.",
      "Designed normalized PostgreSQL schemas that support nearly 100K records per experiment, with Pydantic validation.",
      "Automated ETL pipelines with Python, pandas and Google Apps Script.",
      "Built a RAG model that suggests data to lab engineers, and a PyQt6 desktop app that runs test scripts and plots the results.",
    ],
  },
  {
    title: "AI Trainer & Reviewer (Contract)",
    company: "Handshake AI",
    location: "Remote",
    dates: "Jan 2026 – Sep 2026",
    color: "pink",
    branch: { start: [2026, 1], end: [2026, 9], lane: -1 },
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
    color: "orange",
    branch: { start: [2023, 9], end: [2025, 12], lane: 2, note: "Software Developer, with a master's" },
    results: [
      { value: "1,000+", label: "SpeedScore users" },
      { value: "1,000+", label: "chatbot queries a day" },
      { value: "40%", label: "better Core Web Vitals" },
    ],
    diagram: [["Customer question"], ["LangChain chatbot"], ["Pinecone search"]],
    points: [
      "Shipped SpeedScore, a web and mobile app for speedgolfers.",
      "Built a customer-support RAG chatbot with LangChain and Pinecone, with safeguards for personal data.",
      "Designed REST APIs with authentication and role-based access, and added end-to-end tests with Jest and Playwright.",
      "Rebuilt the OSU Outdoor School Salesforce app with Lightning Web Components and Apex.",
    ],
  },
  {
    title: "Graduate Teaching Assistant",
    company: "Oregon State University",
    location: "Corvallis, Oregon",
    dates: "Dec 2024 – Dec 2025",
    color: "gold",
    branch: { start: [2024, 12], end: [2025, 12], lane: 1, name: "Teaching Assistant" },
    points: [
      "Supported Introduction to Databases and Human-Computer Interaction: held office hours, graded projects and helped students with SQL and ER modeling.",
    ],
  },
  {
    title: "Software Engineer II",
    company: "Q3 Technologies",
    location: "Gurugram, India",
    dates: "Nov 2020 – Aug 2023",
    color: "blue",
    branch: { start: [2020, 11], end: [2023, 8], lane: 0, note: "Led a team of 15" },
    results: [
      { value: "1M+", label: "platform users" },
      { value: "99.9%", label: "uptime" },
      { value: "30%", label: "lower API latency" },
    ],
    diagram: [["Web", "Mobile"], ["NGINX"], ["Services on AWS EKS"], ["PostgreSQL", "Redis"]],
    points: [
      "Led an Agile team of 15 engineers building Freedo Rental Services for web and mobile.",
      "Designed backend services with Node.js, Spring Boot, GraphQL, PostgreSQL and Redis.",
      "Deployed Dockerized microservices on AWS EKS with GitLab CI/CD and NGINX.",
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
    image: "/images/projects/speedscore.png",
    tech: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "Node.js", "MongoDB"],
    live: "https://www.speedscore.org/",
    code: "https://github.com/mkg5599/SpeedScore",
  },
  {
    title: "Freedo Rental Services",
    description:
      "A two-wheeler rental platform for India with a website, a mobile app and an admin interface, including location tracking and secure payments. I led the team of 15 that built it at Q3 Technologies. The app has passed 1M downloads on the Play Store.",
    image: "/images/projects/freedo.png",
    tech: ["React", "Redux", "Node.js", "Express", "PostgreSQL", "AWS"],
    live: "https://freedo.rentals/",
    code: "https://github.com/mkg5599/Freedo-Rental-Services",
  },
  {
    title: "NextStep",
    description:
      "A professional networking app for iOS and Android, inspired by LinkedIn. It has a feed with likes and comments, profiles, real-time chat, notifications and offline caching.",
    diagram: [["iOS", "Android"], ["React Query cache"], ["Firebase"]],
    tech: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "Firebase", "React Query"],
    code: "https://github.com/mkg5599/NextStep",
  },
  {
    title: "Hybrid Recommendation System",
    description:
      "A product recommender for Amazon fashion data that combines text similarity (TF-IDF and Word2Vec), image similarity (VGG-16) and collaborative filtering on ratings.",
    diagram: [["Text", "Images", "Ratings"], ["Similarity models"], ["Ranked products"]],
    tech: ["Python", "TensorFlow", "Keras", "scikit-learn", "NLTK"],
    code: "https://github.com/mkg5599/Hybrid-Recommendation-System",
  },
  {
    title: "Machine Learning Projects",
    description:
      "Four studies: housing price prediction, sentiment analysis, document classification and binary classification. They compare perceptron, k-NN, logistic, Lasso and Ridge models, with feature engineering and hyperparameter tuning.",
    diagram: [["Text", "Housing data"], ["Feature engineering"], ["Trained models"]],
    tech: ["Python", "scikit-learn", "pandas", "Word2Vec"],
    code: "https://github.com/mkg5599/Machine-Learning-Projects",
  },
  {
    title: "3D Traffic Simulation",
    description:
      "A real-time 3D traffic simulation in C++ and OpenGL. Vehicles follow lane rules and traffic lights that run on a timer or from the keyboard. The repository also holds my other computer graphics coursework, including GLSL shaders.",
    diagram: [["Timer", "Keyboard"], ["Traffic lights"], ["Vehicles"]],
    tech: ["C++", "OpenGL", "GLSL"],
    code: "https://github.com/mkg5599/ComputerGraphics",
  },
];

// "area" is the block's place in the stack drawing, laid out in globals.css.
export const skills = [
  {
    group: "Frontend and mobile",
    area: "front",
    items: "React, Next.js, React Native, Expo, Redux Toolkit, Tailwind CSS, Angular, three.js",
  },
  {
    group: "Backend",
    area: "back",
    items:
      "Node.js, Express, FastAPI, Spring Boot, NestJS, GraphQL, REST, RabbitMQ, Apache Kafka",
  },
  {
    group: "AI and machine learning",
    area: "ai",
    items:
      "RAG, Model Context Protocol, LangChain, Gemini, OpenAI, Pinecone, PyTorch, TensorFlow, scikit-learn",
  },
  {
    group: "Data",
    area: "data",
    items: "PostgreSQL, MongoDB, Redis, MySQL, DynamoDB, Firebase, pandas",
  },
  {
    group: "Cloud and DevOps",
    area: "cloud",
    items:
      "AWS, Docker, Kubernetes, Terraform, Ansible, NGINX, GitHub Actions, GitLab CI/CD, Vercel",
  },
  {
    group: "Languages",
    area: "lang",
    items: "Python, TypeScript, JavaScript, Java, Go, C++, C, C#, PHP, SQL",
  },
  {
    group: "Testing",
    area: "test",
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
  { name: "AWS Certified Cloud Practitioner", detail: "Expires Dec 2028" },
];
