import React from 'react';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { LanguageProvider } from './context/LanguageContext';
import Layout from './components/Layout';
import About from './sections/About';
import Resume from './sections/Resume';
import Portfolio from './sections/Portfolio';
import Photography from './sections/Photography';
import Contact from './sections/Contact';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/index.css';
import './styles/components.css';

function AppContent() {
  const { activeSection } = useNavigation();

  const renderSection = () => {
    switch (activeSection) {
      case 'about':
        return <About />;
      case 'resume':
        return <Resume />;
      case 'portfolio':
        return <Portfolio />;
      case 'hobbies':
        return <Photography />;
      case 'contact':
        return <Contact />;
      default:
        return <About />;
    }
  };

  return (
    <Layout>
      {renderSection()}
    </Layout>
  );
}

function App() {
  return (
    <LanguageProvider>
      <NavigationProvider>
        <AppContent />
      </NavigationProvider>
    </LanguageProvider>
  );
}

export default App;
