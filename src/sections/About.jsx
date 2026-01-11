import React from 'react';
import { personalInfo } from '../data/personalInfo';
import { services, skillIcons, softSkills } from '../data/skills';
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
                                <div className="card-icon">{service.icon}</div>
                                <h4 className="card-title">{service.title}</h4>
                                <p className="card-description">{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Skills */}
            <div className="skills-section">
                <h3 className="subsection-title">Skills</h3>
                <div className="skill-icons-grid">
                    {skillIcons.map((skill, index) => (
                        <div
                            key={index}
                            className="skill-icon"
                            title={skill.name}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <span style={{ fontSize: '2.5rem' }}>{skill.icon}</span>
                        </div>
                    ))}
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
