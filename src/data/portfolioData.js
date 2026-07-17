// ============================================================
// portfolioData.js — Centralized configuration for Nysha's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Nysha Katiyar",
  firstName: "Nysha",
  brandName: "Nysha Katiyar",
  title: "AI & Software Engineer",
  location: "Jaipur, India",
  phone: "+91 9729787340",
  emails: {
    primary: "nyshakatiyar43@gmail.com",
    secondary: "",
  },
  summary:
    "Software engineer with hands-on experience building production-grade REST APIs, distributed IoT systems, and data pipelines. Strong fundamentals in DSA, system design, OS, and databases, complemented by applied ML and research experience. Seeking SDE roles to solve high-impact engineering challenges at scale.",
  resumeUrl: "/Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/nyshakatiyar",
  linkedin: "https://linkedin.com/in/nysha-katiyar-922b1a276",
  instagram: "https://www.instagram.com/nysha_katiyar",
};

export const heroContent = {
  greeting: "Hi, I'm Nysha",
  titleHighlight: "Software Engineer & AI Enthusiast",
  subtitle:
    "Building robust backend systems, distributed IoT architectures, and AI-driven applications.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:nyshakatiyar43@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Nysha,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-[#b5baca] text-xl font-[#4A0012] mx-1 tracking-wide uppercase">Nysha Katiyar</span>, a CS student who's into software engineering, ML/NLP, and honestly just building things that solve real problems. I've secured IoT communication systems, built full-stack Web3 platforms, and worked on NLP models that make legal documents easier to read — and I like it that way for now.`,
  techStack: ["Python", "FastAPI", "Node.js", "Docker"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into scalable systems",
  description:
    "I follow a structured, highly technical approach to architect and deploy backend systems, AI pipelines, and full-stack applications.",
  cards: [
    {
      number: "01",
      title: "Research & Design",
      text: "Analyzing system requirements, mapping out database schemas, and selecting the optimal tech stack for the challenge.",
    },
    {
      number: "02",
      title: "Develop",
      text: "Writing clean, scalable code with robust authentication, integrating APIs, and building seamless machine learning pipelines.",
    },
    {
      number: "03",
      title: "Optimize",
      text: "Fine-tuning database queries, reducing latency, and ensuring high throughput for concurrent processes like IoT communication.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Containerizing services with Docker, setting up CI/CD workflows, and pushing to cloud platforms for reliable availability.",
    },
  ],
  endText: "Ready to scale!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "C/C++", level: 90 },
        { name: "Python", level: 95 },
        { name: "Java", level: 85 },
        { name: "JavaScript", level: 85 },
        { name: "SQL", level: 90 },
        { name: "HTML/CSS", level: 85 }
      ]
    },
    {
      title: "Backend & APIs",
      skills: [
        { name: "Node.js", level: 90 },
        { name: "Express.js", level: 90 },
        { name: "FastAPI", level: 95 },
        { name: "REST APIs", level: 95 },
        { name: "JWT Auth", level: 85 },
        { name: "MQTT & WebSockets", level: 80 }
      ]
    },
    {
      title: "Cloud & DevOps",
      skills: [
        { name: "AWS (EC2, S3)", level: 85 },
        { name: "Azure", level: 75 },
        { name: "Docker", level: 85 },
        { name: "GitHub Actions", level: 80 },
        { name: "CI/CD", level: 85 }
      ]
    },
    {
      title: "ML & Others",
      skills: [
        { name: "TensorFlow", level: 80 },
        { name: "OpenCV", level: 75 },
        { name: "HuggingFace", level: 85 },
        { name: "LangChain", level: 85 },
        { name: "Prompt Engineering", level: 90 },
        { name: "Solidity", level: 70 }
      ]
    },
    {
      title: "Core CS",
      skills: [
        { name: "Data Structures & Algorithms", level: 95 },
        { name: "System Design", level: 85 },
        { name: "DBMS", level: 90 },
        { name: "Object-Oriented Prog.", level: 90 },
        { name: "Operating Systems", level: 85 },
        { name: "Computer Networks", level: 85 }
      ]
    }
  ]
};

export const contentCreation = {
  badge: "Research",
  heading: "Publications & Achievements",
  description: "Exploring the intersection of Machine Learning, AI, and Software Engineering through structured research and competitive programming.",
  categories: [
    {
      title: "EMG Gesture Recognition",
      description: "Accepted - CE2CT-2026, Paper ID 1371. Deep learning pipeline for EMG-based gesture classification under simulated motion artifact conditions.",
      stats: "Accepted Paper",
      icon: "📄"
    },
    {
      title: "FIR-Corpus-India",
      description: "Dataset of 203 FIRs collected via Indian Kanoon API with automated preprocessing and multilingual translation.",
      stats: "Dataset",
      icon: "📊"
    },
    {
      title: "IIC 2.0 Hackathon",
      description: "Selected among the top teams to compete in the final round (Sep 2025).",
      stats: "Finalist",
      icon: "🏆"
    },
    {
      title: "Competitive Programming",
      description: "Solved 400+ DSA problems on LeetCode spanning arrays, graphs, DP, trees, and binary search.",
      stats: "400+ LeetCode",
      icon: "💻"
    }
  ]
};

export const leadershipList = [
  {
    title: "Student Placement Coordinator",
    description: "Coordinate campus recruitment drives and manage communication between companies and student applicants, facilitating placement processes across multiple engineering departments.",
    role: "Career Placement Cell",
    badge: "Leadership"
  },
  {
    title: "Microsoft SEFA Program",
    description: "Chosen as a Student Empowerment participant (Jun 2024).",
    role: "Participant",
    badge: "Empowerment"
  },
  {
    title: "IIT Roorkee E-Summit'26",
    description: "Attended industry-led workshops on AWS, Azure, and cloud-based product development.",
    role: "Attendee",
    badge: "Workshop"
  },
  {
    title: "Dean's List",
    description: "Awarded for academic excellence (GPA: 9.72, 9.86, 9.6, 9.95) during Aug 2024 - May 2026 for 4 consecutive semesters.",
    role: "Honoree",
    badge: "Excellence"
  }
];

export const internshipsList = [
  {
    organization: "JSPARK",
    role: "Software Development Intern",
    duration: "June 2025 - July 2025",
    skills: ["RESTful APIs", "Node.js", "Express", "MySQL", "Agile", "Performance Optimization"],
    tech: ["Node.js", "Express", "MySQL"]
  }
];

export const softSkillsList = [
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex engineering tasks into clean, logical, and modular pieces." },
  { name: "Leadership", icon: "👑", desc: "Guiding students and managing communication as a placement coordinator." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new frameworks, cloud platforms, and machine learning models." },
  { name: "Communication", icon: "💬", desc: "Clear, concise, and structured interactions in professional and technical contexts." }
];

export const projects = [
  {
    id: "iot-security",
    number: "01",
    badge: "🚀 Featured Project",
    title: "Privacy & security in IoT communication",
    description:
      "Designed and implemented a JWT-based authentication system securing 900+ message exchanges/min across MQTT-based IoT devices. Prevented unauthorized publish/subscribe access, reducing potential security breaches. Containerized services using Docker and deployed scalable FastAPI endpoints.",
    techTags: ["MQTT", "JWT", "FastAPI", "Docker"],
    links: {
      github: "#",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "fir-simplify",
    number: "02",
    badge: null,
    title: "FIR-Simplify",
    description:
      "Built a 5-stage NLP pipeline using InLegalBERT NER, RAG-based IPC retrieval, and Gemini 2.0 prompting to simplify Indian FIR documents into 3 literacy levels. Deployed an end-to-end Gradio application on HuggingFace Spaces with rigorous evaluation metrics.",
    techTags: ["Python", "Gemini 2.0", "LangChain", "ChromaDB", "HuggingFace", "Gradio"],
    links: {
      github: "#",
    },
    isFlagship: false,
  },
  {
    id: "emg-gesture",
    number: "03",
    badge: null,
    title: "EMG Gesture Recognition",
    description:
      "Built a DL pipeline for EMG-based gesture classification under simulated motion artifact conditions for wearable e-tattoo systems. Compared CNN, Random Forest, and SVM across four noise levels, with CNN achieving 77% peak accuracy.",
    techTags: ["CNN", "TensorFlow", "NinaPro DB2", "Python"],
    links: {
      github: "#", 
    },
    isFlagship: false,
  },
  {
    id: "roamly",
    number: "04",
    badge: null,
    title: "Roamly - Smart Tourist Safety",
    description:
      "Built a full-stack Web3 tourist safety platform with real-time location tracking and geofencing alerts. Implemented Ethereum smart contracts and MetaMask-based decentralized identity for secure authentication. Designed an SOS-enabled dashboard reducing incident reporting time.",
    techTags: ["MongoDB", "Solidity", "Mapbox API", "Tailwind CSS"],
    links: {
      github: "#", 
    },
    isFlagship: false,
  },
];

export const allCertificates = [
  { name: "Data Analytics Essentials", file: "/certificates/Data_Analytics_Essentials_certificate_nysha-23fe10cii00031-muj-manipal-edu_66eab465-bb5c-4502-9731-aaac60ea21fa.pdf", icon: "📊" },
  { name: "Apply AI - Analyze Customer Reviews", file: "/certificates/Apply_AI-_Analyze_Customer_Reviews_certificate_nysha-23fe10cii00031-muj-manipal-edu_e94db4a2-8dba-451b-8d6f-10cb338bdf52.pdf", icon: "🤖" },
  { name: "CCNA - Enterprise Networking, Security, and Automation", file: "/certificates/CCNA-_Enterprise_Networking-_Security-_and_Automation_certificate_nysha-23fe10cii00031-muj-manipal-edu_cd2896a8-3e4a-4d99-b0cf-52edabcca6d5.pdf", icon: "🛡️" },
  { name: "CCNA - Introduction to Networks", file: "/certificates/CCNA-_Introduction_to_Networks_certificate_nysha-23fe10cii00031-muj-manipal-edu_b9f563c6-2d43-4e0e-ad75-8feb20570696.pdf", icon: "🌐" },
  { name: "CCNA - Switching, Routing, and Wireless Essentials", file: "/certificates/CCNA-_Switching-_Routing-_and_Wireless_Essentials_certificate_nysha-23fe10cii00031-muj-manipal-edu_10f91e0e-54a3-4ef2-80f8-5bd680e0d8c9.pdf", icon: "📡" },
  { name: "Cisco Certificate", file: "/certificates/Cisco certificate.pdf", icon: "🔌" },
  { name: "Coursera AI & ML", file: "/certificates/Coursera AIML.pdf", icon: "🧠" },
  { name: "Coursera Forensics", file: "/certificates/Coursera Forensics.pdf", icon: "🔎" },
  { name: "Coursera Mindfulness and well being", file: "/certificates/Coursera Mindfulness and well being.pdf", icon: "🧘" },
  { name: "Coursera React basic", file: "/certificates/Coursera React basic.pdf", icon: "⚛️" },
  { name: "Coursera AngularJS", file: "/certificates/Coursera angular js.pdf", icon: "🅰️" },
  { name: "Forage AWS", file: "/certificates/Forage AWS.pdf", icon: "☁️" },
  { name: "Forage Goldman Sachs", file: "/certificates/Forage Goldman Sachs.pdf", icon: "💼" },
  { name: "German A2", file: "/certificates/German A2.jpg", icon: "🇩🇪" },
  { name: "HCL GUVI Certification", file: "/certificates/HCL GUVI Certification - 102H07d6h985UO4274.png", icon: "🎓" },
  { name: "Introduction to Data Science", file: "/certificates/Introduction_to_Data_Science_certificate_nysha-23fe10cii00031-muj-manipal-edu_caace25b-67c3-49aa-ab30-0837f5a271b2.pdf", icon: "📈" },
  { name: "Introduction to Modern AI", file: "/certificates/Introduction_to_Modern_AI_certificate_nysha-23fe10cii00031-muj-manipal-edu_d0dad822-646c-4936-9a43-154a2bad83b9.pdf", icon: "🤖" },
  { name: "NPTEL DBMS", file: "/certificates/NPTEL DBMS.pdf", icon: "🗄️" },
  { name: "Python Essentials 2", file: "/certificates/Python_Essentials_2_certificate_nysha-23fe10cii00031-muj-manipal-edu_db6a1589-0a3d-4581-bcd8-897838551789.pdf", icon: "🐍" },
  { name: "RedHat System Administration II", file: "/certificates/RedHatSystemAdministrationIIRH134-RHA-Ver.9.3_Badge20250408-28-iyp8d0.pdf", icon: "🐧" },
  { name: "RedHat System Administration I", file: "/certificates/RedHatSystemAdministrationIRH124-RHA-Ver.9.3_Badge20250408-27-7x19cq.pdf", icon: "🐧" },
  { name: "RedHat Course", file: "/certificates/redHat course.pdf", icon: "🔴" },
  { name: "Deloitte Forage Simulation", file: "/certificates/deloitte forage simulation certificate.pdf", icon: "💼" }
];

export const certificates = {
  featured: [
    { name: "Claude API Course", issuer: "Anthropic", icon: "🤖" },
    { name: "Mastering Generative AI & ChatGPT", issuer: "GeeksforGeeks", icon: "🧠" },
    { name: "Data Analytics", issuer: "Deloitte (Forage)", icon: "📊" },
    { name: "DSA using Java", issuer: "NPTEL", icon: "☕" },
    { name: "Design and Analysis of Algorithms", issuer: "NPTEL", icon: "⚙️" },
    { name: "Database Management System", issuer: "NPTEL", icon: "🗄️" }
  ],
  viewAllUrl: "#certificates-grid",
};

export const education = {
  degree: "B.Tech. Computer Science (IoT & IS)",
  institution: "Manipal University Jaipur",
  cgpa: "9.40",
  graduation: "2027",
  twelfth: "12th - R.S. Public School - 87%",
  tenth: "10th - Delhi Public School - 96%",
};

export const footerContent = {
  taglines: [
    "Software Engineer",
    "Backend · IoT · AI/ML",
    "Scalable Architectures",
  ],
  credential: "B.Tech CSE (IoT & IS) · CGPA 9.40",
  copyright: `© ${new Date().getFullYear()} Nysha Katiyar | Built with React`,
};

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
