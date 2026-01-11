import React, { useState } from 'react';
import { projects, categories } from '../data/projects';
import '../styles/components.css';
import './Portfolio.css';

const Portfolio = () => {
    const [activeFilter, setActiveFilter] = useState('all');

    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(project => {
            if (activeFilter === 'Insurance System') {
                return project.category === 'Insurance System' || project.category === 'Insurance Projects';
            }
            return project.type === activeFilter;
        });

    return (
        <section className="portfolio-section fade-in">
            <h2 className="section-title">Portfolio</h2>

            {/* Filter Tabs */}
            <div className="filter-tabs">
                {categories.map(cat => (
                    <button
                        key={cat.id}
                        className={`filter-btn ${activeFilter === cat.id ? 'active' : ''}`}
                        onClick={() => setActiveFilter(cat.id)}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>

            {/* Projects Grid */}
            <div className="row g-4">
                {filteredProjects.map(project => (
                    <div key={project.id} className="col-lg-4 col-md-6">
                        <div className="project-card">
                            <div className="project-image">
                                <img
                                    src={project.image}
                                    alt={project.name}
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.nextSibling.style.display = 'flex';
                                    }}
                                />
                                <div className="project-image-placeholder" style={{ display: 'none' }}>
                                    {project.name.charAt(0)}
                                </div>
                            </div>
                            <div className="project-content">
                                <p className="project-category">{project.category}</p>
                                <h3 className="project-title">{project.name}</h3>
                                <p className="project-company">{project.company}</p>
                                <p className="project-description">{project.description}</p>
                                {project.role && (
                                    <p className="project-role"><strong>Role:</strong> {project.role}</p>
                                )}
                                <div className="project-tech">
                                    {project.techStack.slice(0, 5).map((tech, index) => (
                                        <span key={index} className="badge badge-primary">{tech}</span>
                                    ))}
                                    {project.techStack.length > 5 && (
                                        <span className="badge">+{project.techStack.length - 5} more</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredProjects.length === 0 && (
                <div className="no-projects">
                    <p>No projects found in this category.</p>
                </div>
            )}
        </section>
    );
};

export default Portfolio;
