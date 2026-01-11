import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import './Navigation.css';

const Navigation = () => {
    const { activeSection, setActiveSection } = useNavigation();

    const navItems = [
        { id: 'about', label: 'About' },
        { id: 'resume', label: 'Resume' },
        { id: 'portfolio', label: 'Portfolio' },
        { id: 'hobbies', label: 'Hobbies' },
        { id: 'contact', label: 'Contact' }
    ];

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
        </nav>
    );
};

export default Navigation;

