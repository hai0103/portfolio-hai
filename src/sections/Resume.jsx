import React from 'react';
import { education, workExperience } from '../data/experience';
import { FaBriefcase, FaGraduationCap, FaStar } from 'react-icons/fa';
import '../styles/components.css';
import './Resume.css';

const Resume = () => {
    return (
        <section className="resume-section fade-in">
            <h2 className="section-title">Resume</h2>

            {/* Education */}
            <div className="resume-block">
                <div className="block-header">
                    <FaGraduationCap className="block-icon" />
                    <h3 className="block-title">Education</h3>
                </div>
                <div className="timeline">
                    {education.map(edu => (
                        <div key={edu.id} className="timeline-item">
                            <div className="timeline-date">{edu.period}</div>
                            <h4 className="timeline-title">{edu.institution}</h4>
                            <p className="timeline-subtitle">{edu.degree}</p>
                            <p className="timeline-description">Major: {edu.major}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Experience */}
            <div className="resume-block">
                <div className="block-header">
                    <FaBriefcase className="block-icon" />
                    <h3 className="block-title">Experience</h3>
                </div>
                <div className="timeline">
                    {workExperience.map(exp => (
                        <div key={exp.id} className="timeline-item">
                            <div className="timeline-header">
                                <div className="timeline-date">
                                    {exp.period}
                                    {exp.current && <span className="current-badge">Current</span>}
                                </div>
                                <div className="timeline-duration">{exp.duration}</div>
                            </div>
                            <h4 className="timeline-title">{exp.position}</h4>
                            <p className="timeline-subtitle">
                                {exp.company} • {exp.type}
                            </p>
                            <div className="timeline-description">
                                <ul>
                                    {exp.responsibilities.map((resp, index) => (
                                        <li key={index}>{resp}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Resume;
