import React from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaPinterest } from 'react-icons/fa';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';
import { SiThreads } from 'react-icons/si';
import { personalInfo } from '../data/personalInfo';
import './Sidebar.css';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-content">
                {/* Avatar */}
                <div className="avatar-container">
                    <div className="avatar">
                        <img
                            src={personalInfo.avatar}
                            alt={personalInfo.name}
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                            }}
                        />
                        <div className="avatar-placeholder" style={{ display: 'none' }}>
                            {personalInfo.name.charAt(0)}
                        </div>
                    </div>
                    <div className="status-indicator"></div>
                </div>

                {/* Name & Title */}
                <div className="profile-info">
                    <h1 className="profile-name">{personalInfo.name}</h1>
                    <p className="profile-title">{personalInfo.title}</p>
                </div>

                {/* Divider */}
                <div className="sidebar-divider"></div>

                {/* Contact Info */}
                <div className="contact-info">
                    <div className="contact-item">
                        <div className="contact-icon">
                            <HiOutlineMail />
                        </div>
                        <div className="contact-details">
                            <p className="contact-label">EMAIL</p>
                            <a href={`mailto:${personalInfo.email}`} className="contact-value">
                                {personalInfo.email}
                            </a>
                        </div>
                    </div>

                    <div className="contact-item">
                        <div className="contact-icon">
                            <HiOutlinePhone />
                        </div>
                        <div className="contact-details">
                            <p className="contact-label">PHONE</p>
                            <a href={`tel:${personalInfo.phone}`} className="contact-value">
                                {personalInfo.phone}
                            </a>
                        </div>
                    </div>

                    <div className="contact-item">
                        <div className="contact-icon">
                            <HiOutlineLocationMarker />
                        </div>
                        <div className="contact-details">
                            <p className="contact-label">LOCATION</p>
                            <p className="contact-value">{personalInfo.location}</p>
                        </div>
                    </div>
                </div>

                {/* Social Links */}
                <div className="social-links">
                    {personalInfo.linkedin && (
                        <a
                            href={personalInfo.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-icon"
                            title="LinkedIn"
                        >
                            <FaLinkedin />
                        </a>
                    )}
                    {personalInfo.github && (
                        <a
                            href={personalInfo.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-icon"
                            title="GitHub"
                        >
                            <FaGithub />
                        </a>
                    )}
                    {personalInfo.threads && (
                        <a
                            href={personalInfo.threads}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-icon"
                            title="Threads"
                        >
                            <SiThreads />
                        </a>
                    )}
                    {personalInfo.pinterest && (
                        <a
                            href={personalInfo.pinterest}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-icon"
                            title="Pinterest"
                        >
                            <FaPinterest />
                        </a>
                    )}
                    {personalInfo.zalo && (
                        <a
                            href={personalInfo.zalo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-icon"
                            title="Zalo"
                        >
                            <img src="/assets/images/Icon_of_Zalo.svg" alt="Zalo" />
                        </a>
                    )}
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
