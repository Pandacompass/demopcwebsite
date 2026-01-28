
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Fleet from './pages/Fleet';
import Gear from './pages/Gear';
import Expeditions from './pages/Expeditions';
import TourDetail from './pages/TourDetail';
import Analysis from './pages/Analysis';
import HowItWorks from './pages/HowItWorks';
import Admin from './admin/Admin';
import { ContentProvider } from './hooks/ContentContext';
import { Page } from './types';

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [selectedTourId, setSelectedTourId] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');

      // Check for admin routes
      if (hash === 'admin' || hash.startsWith('admin/')) {
        setIsAdmin(true);
        return;
      }

      setIsAdmin(false);

      if (hash.startsWith('tour/')) {
        const id = hash.split('/')[1];
        setSelectedTourId(id);
        setCurrentPage(Page.TourDetail);
      } else if (Object.values(Page).includes(hash as Page)) {
        setCurrentPage(hash as Page);
        setSelectedTourId(null);
      } else {
        setCurrentPage(Page.Home);
      }
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Render admin console
  if (isAdmin) {
    return <Admin onExit={() => window.location.hash = 'home'} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <Home onNavigate={(page) => window.location.hash = page} />;
      case Page.OverlandCross:
        return <Expeditions category="overland" onSelectTour={(id) => window.location.hash = `tour/${id}`} />;
      case Page.Gear:
        return <Gear />;
      case Page.Fleet:
        return <Fleet />;
      case Page.Expeditions:
        return <Expeditions category="china" onSelectTour={(id) => window.location.hash = `tour/${id}`} />;
      case Page.TourDetail:
        return <TourDetail tourId={selectedTourId} onNavigate={(page) => window.location.hash = page} />;
      case Page.Analysis:
        return <Analysis />;
      case Page.Process:
        return <HowItWorks />;
      default:
        return <Home onNavigate={(page) => window.location.hash = page} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar currentPage={currentPage} onNavigate={(page) => window.location.hash = page} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ContentProvider>
      <AppContent />
    </ContentProvider>
  );
};

export default App;
