export const myProjects = [
  {
    id: 1,
    title: "Appointment Booking System",
    description:
      "A comprehensive multi-role booking platform featuring automated scheduling, secure payment processing, and cloud-native AWS deployment.",
    subDescription: [
      "Developed a full-featured booking application with 3 user roles: Admin, Staff, and Customer.",
      "Integrated Razorpay for seamless payment gateway processing, Google OAuth for authentication, and Google Calendar API for real-time synchronization.",
      "Architected and deployed a 4-part cloud infrastructure across AWS EC2, VPC, RDS PostgreSQL, and S3.",
      "Containerized a 4-service stack (Laravel, PostgreSQL, Redis, Nginx) using Docker Compose for streamlined development and deployment.",
    ],
    href: "https://github.com",
    logo: "",
    image: "/assets/projects/accessories.jpg",
    tags: [
      {
        id: 1,
        name: "Laravel",
        path: "/assets/logos/react.svg",
      },
      {
        id: 2,
        name: "React",
        path: "/assets/logos/react.svg",
      },
      {
        id: 3,
        name: "TypeScript",
        path: "/assets/logos/javascript.svg",
      },
      {
        id: 4,
        name: "PostgreSQL",
        path: "/assets/logos/sqlite.svg",
      },
      {
        id: 5,
        name: "AWS",
        path: "/assets/logos/azure.svg",
      },
      {
        id: 6,
        name: "Docker",
        path: "/assets/logos/git.svg",
      },
    ],
  },
  {
    id: 2,
    title: "Orgnice — ERP System",
    description:
      "An enterprise resource planning platform unifying key business operations with real-time reactive updates.",
    subDescription: [
      "Architected an ERP platform unifying 4 core modules: leave management, work-hour tracking, performance reviews, and interactive analytical dashboards.",
      "Enforced granular Role-Based Access Control (RBAC) across 4 roles (Admin, HR, Manager, Employee) ensuring stringent permission and data security.",
      "Automated complex administrative workflows across 2 departments (HR and Admin).",
      "Delivered a fluid, single-page reactive application experience using Inertia.js with Laravel and Vue.js.",
    ],
    href: "https://github.com",
    logo: "",
    image: "/assets/projects/auth-system.jpg",
    tags: [
      {
        id: 1,
        name: "Laravel",
        path: "/assets/logos/react.svg",
      },
      {
        id: 2,
        name: "Vue.js",
        path: "/assets/logos/javascript.svg",
      },
      {
        id: 3,
        name: "Inertia.js",
        path: "/assets/logos/react.svg",
      },
      {
        id: 4,
        name: "MySQL",
        path: "/assets/logos/sqlite.svg",
      },
    ],
  },
  {
    id: 3,
    title: "Easify Platform & Integrations",
    description:
      "Customer communications and business management suite featuring bi-directional webhook synchronization and analytics.",
    subDescription: [
      "Integrated GoHighLevel workflows and developed scalable REST APIs enabling real-time two-way communication between Gleap and GoHighLevel.",
      "Eliminated manual conversation re-entry across platforms with webhook event processing.",
      "Delivered end-to-end development of core Admin and Accounts modules.",
      "Contributed to Admin Analytics module and custom platform integrations.",
    ],
    href: "https://github.com",
    logo: "",
    image: "/assets/projects/blazor-app.jpg",
    tags: [
      {
        id: 1,
        name: "Laravel",
        path: "/assets/logos/react.svg",
      },
      {
        id: 2,
        name: "Vue.js",
        path: "/assets/logos/javascript.svg",
      },
      {
        id: 3,
        name: "MySQL",
        path: "/assets/logos/sqlite.svg",
      },
      {
        id: 4,
        name: "REST APIs",
        path: "/assets/logos/vitejs.svg",
      },
    ],
  },
  {
    id: 4,
    title: "Premier League Recap Generator",
    description:
      "An AI-powered web application providing intelligent, automated recaps and summaries of Premier League matches.",
    subDescription: [
      "Built a modern full-stack application using Next.js to fetch and parse official Premier League match datasets.",
      "Integrated Groq API / OpenAI LLMs to generate high-quality, natural-language match recaps in real time.",
      "Designed an intuitive, responsive user interface deployed and hosted on Vercel.",
    ],
    href: "https://premier-league-bice.vercel.app/",
    logo: "",
    image: "/assets/projects/elearning.jpg",
    tags: [
      {
        id: 1,
        name: "Next.js",
        path: "/assets/logos/react.svg",
      },
      {
        id: 2,
        name: "Sports API",
        path: "/assets/logos/javascript.svg",
      },
      {
        id: 3,
        name: "Groq API",
        path: "/assets/logos/vitejs.svg",
      },
      {
        id: 4,
        name: "OpenAI",
        path: "/assets/logos/react.svg",
      },
    ],
  },
  {
    id: 5,
    title: "Emotion Detection Using Machine Learning",
    description:
      "A desktop computer vision application that recognizes facial emotions in real-time using deep learning.",
    subDescription: [
      "Trained a convolutional neural network (CNN) classifier using TensorFlow to identify facial expressions and emotions.",
      "Integrated OpenCV and Pillow image processing pipelines for camera capture and frame pre-processing.",
      "Constructed a lightweight interactive GUI with Tkinter for desktop execution and instant inference visualization.",
    ],
    href: "https://github.com",
    logo: "",
    image: "/assets/projects/game-engine.jpg",
    tags: [
      {
        id: 1,
        name: "Python",
        path: "/assets/logos/javascript.svg",
      },
      {
        id: 2,
        name: "TensorFlow",
        path: "/assets/logos/vitejs.svg",
      },
      {
        id: 3,
        name: "OpenCV",
        path: "/assets/logos/git.svg",
      },
    ],
  },
];

export const mySocials = [
  {
    name: "Email",
    href: "mailto:abhiramsanthosh2@gmail.com",
    icon: "/assets/socials/whatsApp.svg",
  },
  {
    name: "Linkedin",
    href: "https://linkedin.com",
    icon: "/assets/socials/linkedIn.svg",
  },
  {
    name: "GitHub",
    href: "https://github.com",
    icon: "/assets/logos/github.svg",
  },
];

export const experiences = [
  {
    title: "Software Developer",
    job: "IOCOD Infotech, Kozhikode",
    date: "Apr 2025 – Sep 2026",
    contents: [
      "Developed and deployed a production ERP system using Laravel and Vue.js, supporting 100+ concurrent users.",
      "Built and maintained RESTful APIs, backend business logic, and database operations for two production applications: the internal ERP and Easify.",
      "Delivered end-to-end development of two core Easify modules—Admin and Accounts—covering backend functionality, API integration, and frontend interfaces.",
      "Integrated GoHighLevel, Easify, and Gleap using webhooks and two-way chat synchronization, eliminating manual conversation re-entry across platforms.",
      "Centralized synchronized customer conversations into a unified dashboard, streamlining support workflows and reducing manual message forwarding.",
      "Collaborated with developers and QA testers to troubleshoot issues, validate features, and deliver reliable production releases.",
    ],
  },
  {
    title: "B.Tech in Computer Science & Engineering",
    job: "Vimal Jyothi Engineering College, Kannur",
    date: "2020 – 2024",
    contents: [
      "Graduated with core foundation in Data Structures, Algorithms, Software Engineering, Database Systems, and Cloud Computing.",
      "Completed projects in Machine Learning, Computer Vision, and Web Development.",
      "Active participant in technical symposiums, hackathons, and software development workshops.",
    ],
  },
];

export const reviews = [
  {
    name: "IOCOD Team",
    username: "@iocod",
    body: "Abhiram demonstrated strong engineering fundamentals, delivering robust backend APIs and flawless two-way synchronization workflows.",
    img: "https://robohash.org/abhiram1",
  },
  {
    name: "Product Lead",
    username: "@lead",
    body: "Exceptional ownership in architecting our ERP modules and optimizing database queries for high concurrency.",
    img: "https://robohash.org/abhiram2",
  },
  {
    name: "Tech Lead",
    username: "@techlead",
    body: "Consistently delivered clean, maintainable code across Laravel, Vue.js, and cloud deployments with Docker and AWS.",
    img: "https://robohash.org/abhiram3",
  },
  {
    name: "Peer Review",
    username: "@devpeer",
    body: "Great collaborator, skilled problem-solver, and dependable in delivering mission-critical production features.",
    img: "https://robohash.org/abhiram4",
  },
];
