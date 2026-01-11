import React from 'react';
import Sidebar from './Sidebar';
import Navigation from './Navigation';
import './Layout.css';

const Layout = ({ children }) => {
    return (
        <div className="layout">
            <Sidebar />
            <div className="main-wrapper">
                <Navigation />
                <main className="main-content">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;

