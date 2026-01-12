import React, { useState, useRef, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useLanguage } from '../context/LanguageContext';
import { FaDownload, FaChevronDown } from 'react-icons/fa';
import './Navigation.css';

const Navigation = () => {
    const { activeSection, setActiveSection } = useNavigation();
    const { language, setLanguage } = useLanguage();
    const [showLangDropdown, setShowLangDropdown] = useState(false);
    const dropdownRef = useRef(null);

    const navItems = [
        { id: 'about', label: 'About' },
        { id: 'resume', label: 'Resume' },
        { id: 'portfolio', label: 'Portfolio' },
        { id: 'hobbies', label: 'Hobbies' },
        { id: 'contact', label: 'Contact' }
    ];

    const languages = [
        { code: 'en', label: 'English', flag: '🇬🇧' },
        { code: 'vi', label: 'Tiếng Việt', flag: '🇻🇳' }
    ];

    const currentLang = languages.find(lang => lang.code === language);

    const cvFile = language === 'vi'
        ? '/CV_LeCongHai_FrontendDeveloper_Vi.pdf'
        : '/CV_LeCongHai_FrontendDeveloper.pdf';

    const cvFileName = language === 'vi'
        ? 'CV_LeCongHai_FrontendDeveloper_Vi.pdf'
        : 'CV_LeCongHai_FrontendDeveloper.pdf';

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowLangDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLanguageSelect = (langCode) => {
        setLanguage(langCode);
        setShowLangDropdown(false);
    };

    return (
        <nav className="navigation">
            <ul className="nav-list">
                {navItems.map(item => (
                    <li key={item.id} className="nav-item">
                        <button
                            className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                            onClick={() => setActiveSection(item.id)}
                        >
                            {item.label}
                        </button>
                    </li>
                ))}
            </ul>

            <div className="nav-actions">
                <div className="language-dropdown" ref={dropdownRef}>
                    <button
                        className="language-btn"
                        onClick={() => setShowLangDropdown(!showLangDropdown)}
                        title="Change Language"
                    >
                        <span className="flag-icon">{currentLang.flag}</span>
                        <span className="language-text">{currentLang.code.toUpperCase()}</span>
                        <FaChevronDown className={`dropdown-icon ${showLangDropdown ? 'open' : ''}`} />
                    </button>

                    {showLangDropdown && (
                        <div className="language-menu">
                            {languages.map(lang => (
                                <button
                                    key={lang.code}
                                    className={`language-option ${language === lang.code ? 'active' : ''}`}
                                    onClick={() => handleLanguageSelect(lang.code)}
                                >
                                    <span className="flag-icon">{lang.flag}</span>
                                    <span>{lang.label}</span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <a
                    href={cvFile}
                    download={cvFileName}
                    className="download-cv-btn"
                    title="Download CV"
                >
                    <FaDownload />
                    <span>Download CV</span>
                </a>
            </div>
        </nav>
    );
};

export default Navigation;


