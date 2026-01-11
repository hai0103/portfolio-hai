export const projects = [
    {
        id: 1,
        name: "Libra",
        company: "Alpaca Vietnam",
        category: "Insurance System",
        type: "web",
        description: "A suite of 11-12 integrated module projects built on a core insurance system. Functions include managing users, departments/units, role assignments, agents/partners, insurance proposals/contracts, insurance products, claims assessments and indemnification, reporting, customer accounting, sales channels, etc.",
        role: "Major contributor and key developer on 5-6 modules, with a solid understanding of the remaining parts.",
        techStack: ["Next.js", "Bootstrap", "TailwindCSS", "Context API", "Socket", "SSO", "Micro-frontend", "TypeScript", "RESTful API", "GraphQL", "Angular", "React Native"],
        image: "/projects/libra.jpg",
        link: "#",
        featured: true
    },
    {
        id: 2,
        name: "Taurus",
        company: "Alpaca Vietnam",
        category: "Insurance System",
        type: "web",
        description: "The project involves building an insurance system. Key functions focus on providing insurance claims assessment and processing solutions (app/web), reporting, and managing a nationwide network of garages.",
        role: "Primary contributor in the most critical module (insurance assessment and indemnification).",
        techStack: ["Next.js", "React Native", "Bootstrap", "Context API", "Socket", "SSO", "Micro-frontend", "RESTful API"],
        image: "/projects/taurus.jpg",
        link: "#",
        featured: true
    },
    {
        id: 3,
        name: "Scorpio / 3go / Presales / VnHealth",
        company: "Alpaca Vietnam",
        category: "Insurance Projects",
        type: "web",
        description: "Projects built from the insurance core system, with functions added or removed to suit the requirements of each customer.",
        role: "Mainly responsible for building FE projects, adding/removing functions as required.",
        techStack: ["Next.js", "Bootstrap", "Context API", "Socket", "SSO", "RESTful API"],
        image: "/projects/insurance.jpg",
        link: "#",
        featured: false
    },
    {
        id: 4,
        name: "VBN",
        company: "Ecorau Technology",
        category: "Brand Management",
        type: "web",
        description: "A project for managing phone brand names. Core functions include registration, request management, public brand name display, quotation, and statistical reporting.",
        techStack: ["React.js", "Material UI", "Context API", "Socket", "RESTful API"],
        image: "/projects/vbn.jpg",
        link: "#",
        featured: false
    },
    {
        id: 5,
        name: "OneBook",
        company: "Ecorau Technology",
        category: "Accounting System",
        type: "web",
        description: "A project for managing accounting contracts. Basic functions include registration, customer management, accounting, monitoring, partnerships, invoice management, payments, and statistical reporting.",
        techStack: ["React.js", "Ant Design", "Redux", "Socket", "RESTful API"],
        image: "/projects/onebook.jpg",
        link: "#",
        featured: false
    },
    {
        id: 6,
        name: "Smart Hospital",
        company: "Ecorau Technology",
        category: "Healthcare System",
        type: "web",
        description: "A project to digitalize hospital information. A web application (ReactJS) is used by hospital staff and administrators to manage information, while patients access a kiosk (UWP C#) for information lookup.",
        techStack: ["React.js", "UWP C#", "Ant Design", "Redux", "Socket", "RESTful API"],
        image: "/projects/hospital.jpg",
        link: "#",
        featured: false
    }
];

export const categories = [
    { id: "all", name: "All", count: projects.length },
    { id: "web", name: "Web Apps", count: projects.filter(p => p.type === "web").length },
    { id: "mobile", name: "Mobile Apps", count: projects.filter(p => p.type === "mobile").length },
    { id: "Insurance System", name: "Insurance", count: projects.filter(p => p.category === "Insurance System" || p.category === "Insurance Projects").length }
];
