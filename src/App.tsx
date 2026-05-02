import { useState } from 'react';
import { TopNav, BottomNav, DesktopNav } from './components/Navigation';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { GalleryPage } from './pages/GalleryPage';
import { BookPage } from './pages/BookPage';

export default function App() {
  const [currentView, setCurrentView] = useState('home');

  return (
    <div className="bg-background text-on-background font-body-md antialiased pb-24 pt-16 min-h-screen flex flex-col">
      <TopNav />
      
      {/* Desktop Navigation for non-home pages */}
      {currentView !== 'home' && (
        <DesktopNav currentView={currentView} setView={setCurrentView} />
      )}

      {currentView === 'home' && <HomePage setView={setCurrentView} />}
      {currentView === 'menu' && <MenuPage setView={setCurrentView} />}
      {currentView === 'gallery' && <GalleryPage />}
      {currentView === 'book' && <BookPage />}

      <BottomNav currentView={currentView} setView={setCurrentView} />
    </div>
  );
}
