export const education = [
    {
        id: 1,
        institution: "Military Technical Academy",
        degree: "Graduated with a degree in Software Engineering - Information Technology.",
        period: "Aug 2016 - Jun 2021",
        major: "Software Engineering"
    }
];

export const workExperience = [
    {
        id: 1,
        position: "Software Engineer",
        company: "Alpaca Vietnam",
        type: "Insurance Core System and Insurance Services Provider",
        period: "Jan 2021 - Present",
        duration: "4+ years",
        location: "Hanoi and Ho Chi Minh City, Vietnam",
        responsibilities: [
            "Part of the core development team, responsible for building the company's main products and services.",
            "Contributed to multiple project teams, from gathering requirements to implementing practical solutions. Always ready to support all teams.",
            "Gained a solid understanding of insurance business operations in relation to the developed products.",
            "Evolved from a learning/support role to become the Frontend Lead on several projects.",
            "Involved in recruitment, training, and mentoring interns and junior developers."
        ],
        current: true
    },
    {
        id: 2,
        position: "Frontend Developer",
        company: "Ecorau Technology",
        type: "Software Development Company",
        period: "Nov 2019 - Dec 2020",
        duration: "1 year 2 months",
        location: "Hanoi, Vietnam",
        responsibilities: [
            "Progressed from an intern to a full-time employee.",
            "Participated in numerous outsource projects (web apps, Windows apps), making notable contributions and playing key roles during the final phase of employment."
        ],
        current: false
    }
];

export const timeline = [
    ...workExperience.map(exp => ({
        type: 'work',
        ...exp
    })),
    ...education.map(edu => ({
        type: 'education',
        ...edu
    }))
].sort((a, b) => {
    // Sort by start year, most recent first
    const yearA = parseInt(a.period.split(' - ')[0].split(' ')[1] || a.period.split(' - ')[0]);
    const yearB = parseInt(b.period.split(' - ')[0].split(' ')[1] || b.period.split(' - ')[0]);
    return yearB - yearA;
});
