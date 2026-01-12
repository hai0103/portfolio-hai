import React from 'react';
import { personalInfo } from '../data/personalInfo';
import { services, techStack, softSkills } from '../data/skills';
import '../styles/components.css';
import './About.css';

const About = () => {
    return (
        <section className="about-section fade-in">
            <h2 className="section-title">About Me</h2>

            {/* Introduction */}
            <div className="about-intro">
                <p>{personalInfo.summary}</p>
            </div>

            {/* What I'm Doing */}
            <div className="services-section">
                <h3 className="subsection-title">What I'm Doing</h3>
                <div className="row g-4">
                    {services.map(service => (
                        <div key={service.id} className="col-md-6">
                            <div className="card service-card">
                                <div className="d-flex align-items-center gap-4 py-4">
                                    <img className="card-icon-svg" src={service.icon} alt={service.title} />
                                    <h4 className="card-title">{service.title}</h4>
                                </div>
                                <p className="card-description">{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Tech Stack */}
            <div className="skills-section">
                <h3 className="subsection-title">My Stack</h3>

                {/* Frontend */}
                <div className="tech-category">
                    <h4 className="tech-category-title">FRONTEND</h4>
                    <div className="tech-stack-grid">
                        {techStack.frontend.map((tech, index) => (
                            <div key={index} className="tech-item" title={tech.name}>
                                <span className="tech-icon">
                                    <img src={tech.icon} alt={tech.name} />
                                </span>
                                <span className="tech-name">{tech.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Backend */}
                <div className="tech-category">
                    <h4 className="tech-category-title">BACKEND</h4>
                    <div className="tech-stack-grid">
                        {techStack.backend.map((tech, index) => (
                            <div key={index} className="tech-item" title={tech.name}>
                                <span className="tech-icon">
                                    <img src={tech.icon} alt={tech.name} />
                                </span>
                                <span className="tech-name">{tech.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Database */}
                <div className="tech-category">
                    <h4 className="tech-category-title">DATABASE</h4>
                    <div className="tech-stack-grid">
                        {techStack.database.map((tech, index) => (
                            <div key={index} className="tech-item" title={tech.name}>
                                <span className="tech-icon">
                                    <img src={tech.icon} alt={tech.name} />
                                </span>
                                <span className="tech-name">{tech.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tools */}
                <div className="tech-category">
                    <h4 className="tech-category-title">TOOLS</h4>
                    <div className="tech-stack-grid">
                        {techStack.tools.map((tech, index) => (
                            <div key={index} className="tech-item" title={tech.name}>
                                <span className="tech-icon">
                                    <img src={tech.icon} alt={tech.name} />
                                </span>
                                <span className="tech-name">{tech.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Soft Skills */}
                <div className="soft-skills">
                    <h4 className="soft-skills-title">Professional Qualities</h4>
                    <div className="soft-skills-list">
                        {softSkills.map((skill, index) => (
                            <div key={index} className="soft-skill-item">
                                <span className="skill-bullet">▸</span>
                                <span>{skill}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
