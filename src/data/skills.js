export const services = [
    {
        id: 1,
        icon: "/assets/images/icon-dev.svg",
        title: "Web Development",
        description: "High-quality development of sites at the professional level using ReactJS, NextJS, and Angular."
    },
    {
        id: 2,
        icon: "/assets/images/icon-app.svg",
        title: "Mobile Development",
        description: "Professional development of applications for Android and iOS using React Native and Flutter."
    },
    {
        id: 3,
        icon: "/assets/images/icon-design.svg",
        title: "UI/UX Implementation",
        description: "Modern and high-quality design implementation with responsive layouts and smooth animations."
    },
    {
        id: 4,
        icon: "/assets/images/icon-backend.svg",
        title: "Backend Integration",
        description: "Integration with backend services, RESTful APIs, GraphQL, and real-time communication with Socket."
    }
];

export const technicalSkills = [
    {
        category: "Frontend",
        skills: [
            { name: "HTML/CSS", level: 95 },
            { name: "JavaScript", level: 90 },
            { name: "TypeScript", level: 85 },
            { name: "ReactJS", level: 90 },
            { name: "NextJS", level: 85 },
            { name: "Angular", level: 75 }
        ]
    },
    {
        category: "Mobile",
        skills: [
            { name: "React Native", level: 85 },
            { name: "Flutter", level: 80 }
        ]
    },
    {
        category: "Styling",
        skills: [
            { name: "Bootstrap", level: 90 },
            { name: "TailwindCSS", level: 85 },
            { name: "Ant Design", level: 85 }
        ]
    },
    {
        category: "State Management",
        skills: [
            { name: "Redux", level: 85 },
            { name: "Context API", level: 90 }
        ]
    },
    {
        category: "Backend (Basic)",
        skills: [
            { name: "Node.js", level: 70 },
            { name: "Java", level: 60 }
        ]
    },
    {
        category: "Tools",
        skills: [
            { name: "Git/GitHub", level: 90 },
            { name: "Docker", level: 65 },
            { name: "Figma", level: 80 },
            { name: "Jira", level: 85 }
        ]
    }
];

export const skillIcons = [
    { name: "React", icon: "⚛️", color: "#61DAFB" },
    { name: "TypeScript", icon: "📘", color: "#3178C6" },
    { name: "JavaScript", icon: "📜", color: "#F7DF1E" },
    { name: "Flutter", icon: "🦋", color: "#02569B" },
    { name: "Angular", icon: "🅰️", color: "#DD0031" },
    { name: "Next.js", icon: "▲", color: "#000000" },
    { name: "Node.js", icon: "🟢", color: "#339933" },
    { name: "Git", icon: "🔀", color: "#F05032" }
];

export const techStack = {
    frontend: [
        { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", color: "#61DAFB" },
        { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", color: "#000000" },
        { name: "Redux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg", color: "#764ABC" },
        { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", color: "#F7DF1E" },
        { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", color: "#3178C6" },
        { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg", color: "#7952B3" },
        { name: "TailwindCSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg", color: "#06B6D4" },
        { name: "Framer Motion", icon: "https://cdn.worldvectorlogo.com/logos/framer-motion.svg", color: "#FF0055" },
        { name: "React Native", icon: "https://reactnative.dev/favicon.ico", color: "#06B6D4" },
        { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg", color: "#02569B" },
        // { name: "Angular", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angular/angular-original.svg", color: "#DD0031" }
    ],
    backend: [
        { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", color: "#339933" },
        { name: "Java Spring Boot (Basic)", icon: "https://img.icons8.com/color/48/spring-logo.png", color: "#007396" }
    ],
    database: [
        { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg", color: "#FFCA28" },
        { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", color: "#47A248" },
        { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", color: "#4479A1" },
        { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", color: "#4169E1" }
    ],
    tools: [
        { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", color: "#F05032" },
        { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg", color: "#FF6C37" },
        { name: "Jira", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg", color: "#0052CC" },
        { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg", color: "#F24E1E" },
        { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", color: "#2496ED" },
        { name: "Gemini", icon: "https://upload.wikimedia.org/wikipedia/commons/1/1d/Google_Gemini_icon_2025.svg", color: "#0052CC" },
        { name: "Claude", icon: "https://img.icons8.com/fluency/48/claude-ai.png", color: "#0052CC" },
        // { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", color: "#007ACC" }
    ]
};

export const softSkills = [
    "Self-learning",
    "Creative, quick to understand and solve problems",
    "Effective in both team and independent work environments",
    "Training and mentoring",
    "Adaptability and continuous improvement"
];
