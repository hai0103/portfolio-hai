import React from 'react';
import { personalInfo } from '../data/personalInfo';
import { FaCamera, FaPinterest, FaExternalLinkAlt } from 'react-icons/fa';
import './Photography.css';

const Photography = () => {
    const { photography } = personalInfo;

    return (
        <section className="photography-section fade-in">
            <h2 className="section-title">Photography</h2>

            {/* Introduction */}
            <div className="photography-intro">
                <div className="intro-card">
                    <FaCamera className="intro-icon" />
                    <div className="intro-content">
                        <h3>My Photography Journey</h3>
                        <p>{photography.bio}</p>
                        <p className="equipment">
                            <strong>Equipment:</strong> {photography.equipment}
                        </p>
                    </div>
                </div>
            </div>

            {/* Pinterest Embed */}
            <div className="pinterest-section">
                <div className="pinterest-header">
                    <FaPinterest className="pinterest-icon" />
                    <h3>My Pinterest Gallery</h3>
                    <a
                        href={photography.pinterestUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                    >
                        View Full Gallery <FaExternalLinkAlt />
                    </a>
                </div>

                {/* Pinterest Profile Widget */}
                <div className="pinterest-embed">
                    <a
                        data-pin-do="embedUser"
                        data-pin-board-width="900"
                        data-pin-scale-height="600"
                        data-pin-scale-width="115"
                        href={photography.pinterestUrl}
                    >
                    </a>
                </div>

                {/* Fallback Link */}
                <div className="pinterest-fallback">
                    <p>
                        Can't see the gallery?
                        <a
                            href={photography.pinterestUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent"
                        >
                            {' '}Visit my Pinterest profile directly
                        </a>
                    </p>
                </div>
            </div>

            {/* About Photography */}
            <div className="photography-about">
                <h3>About My Photography</h3>
                <div className="row g-4">
                    <div className="col-md-4">
                        <div className="card">
                            <div className="card-icon">🇻🇳</div>
                            <h4 className="card-title">Vietnam Focus</h4>
                            <p className="card-description">
                                Capturing the beauty and spirit of Vietnam through my lens.
                            </p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card">
                            <div className="card-icon">🎨</div>
                            <h4 className="card-title">Minimalist Style</h4>
                            <p className="card-description">
                                Clean compositions with natural colors and cinematic feel.
                            </p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card">
                            <div className="card-icon">📸</div>
                            <h4 className="card-title">Fujifilm Lover</h4>
                            <p className="card-description">
                                Using Fujifilm XE4/XE5 with 16mm pro lens for stunning shots.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Photography;
