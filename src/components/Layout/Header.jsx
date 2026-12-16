import './Header.css';

export const Header = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'multiplication', label: 'Perkalian', icon: '✖️' },
    { id: 'english-songs', label: 'English Songs', icon: '🎵' }
  ];

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-brand">
          <span className="brand-icon">🧠</span>
          <span className="brand-text">LearnHub</span>
        </div>
        
        <nav className="header-tabs" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onTabChange(tab.id)}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button className="theme-toggle" aria-label="Toggle theme" title="Ganti tema">
            🌓
          </button>
        </div>
      </div>
    </header>
  );
};