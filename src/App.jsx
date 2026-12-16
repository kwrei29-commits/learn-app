import { useState, useEffect } from 'react';
import { Header } from './components/Layout/Header';
import { MultiplicationDashboard } from './components/Multiplication/MultiplicationDashboard';
import { SongsDashboard } from './components/EnglishSongs/SongsDashboard';
import './styles/index.css';

function App() {
  const [activeTab, setActiveTab] = useState('multiplication');
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('learnhub-theme');
    if (saved) setIsDark(saved === 'dark');
    else setIsDark(window.matchMedia('(prefers-color-scheme: dark)').matches);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('learnhub-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const renderContent = () => {
    switch (activeTab) {
      case 'multiplication':
        return <MultiplicationDashboard />;
      case 'english-songs':
        return <SongsDashboard />;
      default:
        return <MultiplicationDashboard />;
    }
  };

  return (
    <div className="app">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="main-content">
        <div className="container">
          {renderContent()}
        </div>
      </main>
      <footer className="app-footer">
        <p>LearnHub - Belajar dengan Senang 🧠✨</p>
        <div className="footer-links">
          <span>Perkalian 1-50</span>
          <span>•</span>
          <span>English Songs</span>
          <span>•</span>
          <span>Karaoke & Vocab</span>
        </div>
      </footer>
    </div>
  );
}

export default App;