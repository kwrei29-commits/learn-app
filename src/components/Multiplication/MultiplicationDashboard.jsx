import { useState } from 'react';
import { Card, StatCard } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Modal, ConfirmModal } from '../../components/UI/Modal';
import { useMultiplicationPractice, useMultiplicationGame, useInteractiveTable } from '../../hooks/useMultiplication';
import { PracticeMode } from './PracticeMode';
import { InteractiveTable } from './InteractiveTable';
import { GameMode } from './GameMode';
import './MultiplicationDashboard.css';

export const MultiplicationDashboard = () => {
  const [activeMode, setActiveMode] = useState('practice'); // 'practice', 'table', 'game'
  const [showLevelSelect, setShowLevelSelect] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState(0);
  
  const practice = useMultiplicationPractice(50);
  const game = useMultiplicationGame(selectedLevel);
  const table = useInteractiveTable(50);

  const modes = [
    { id: 'practice', label: 'Latihan Soal', icon: '📝', desc: 'Soal acak dengan skor & streak' },
    { id: 'table', label: 'Tabel Interaktif', icon: '📊', desc: 'Eksplorasi tabel perkalian 1-50' },
    { id: 'game', label: 'Mode Game', icon: '🎮', desc: 'Level berjenjang dengan nyawa' }
  ];

  return (
    <div className="multiplication-dashboard">
      <div className="dashboard-header">
        <h1>✖️ Belajar Perkalian</h1>
        <p className="subtitle">Kuasai perkalian 1-50 dengan cara yang menyenangkan</p>
      </div>

      <div className="mode-selector">
        {modes.map((mode) => (
          <Card
            key={mode.id}
            variant={activeMode === mode.id ? 'gradient' : 'default'}
            hover
            onClick={() => {
              if (mode.id === 'game') setShowLevelSelect(true);
              else setActiveMode(mode.id);
            }}
            className={`mode-card ${activeMode === mode.id ? 'active' : ''}`}
          >
            <div className="mode-icon">{mode.icon}</div>
            <div className="mode-info">
              <h3>{mode.label}</h3>
              <p>{mode.desc}</p>
            </div>
            {activeMode === mode.id && <div className="mode-check">✓</div>}
          </Card>
        ))}
      </div>

      <div className="stats-bar">
        <StatCard label="Total Soal" value={practice.totalQuestions} icon="📋" variant="default" />
        <StatCard label="Benar" value={practice.score} icon="✅" variant="default" />
        <StatCard label="Akurasi" value={`${practice.accuracy}%`} icon="🎯" variant="default" />
        <StatCard label="Streak Terbaik" value={practice.bestStreak} icon="🔥" variant="default" />
      </div>

      <div className="mode-content">
        {activeMode === 'practice' && <PracticeMode {...practice} />}
        {activeMode === 'table' && <InteractiveTable {...table} />}
        {activeMode === 'game' && <GameMode {...game} />}
      </div>

      <Modal 
        isOpen={showLevelSelect} 
        onClose={() => setShowLevelSelect(false)}
        title="Pilih Level Game"
        size="md"
      >
        <div className="level-select-grid">
          {game.level ? null : null}
        </div>
        <GameLevelSelector 
          currentLevel={selectedLevel}
          onSelect={(level) => {
            setSelectedLevel(level);
            setActiveMode('game');
            setShowLevelSelect(false);
          }}
          onCancel={() => setShowLevelSelect(false)}
        />
      </Modal>
    </div>
  );
};

const GameLevelSelector = ({ currentLevel, onSelect, onCancel }) => {
  const levels = [
    { level: 1, name: 'Pemula', range: '1-10', questions: 5, time: '15s', lives: 3, color: '#22c55e' },
    { level: 2, name: 'Mudah', range: '1-12', questions: 7, time: '12s', lives: 3, color: '#84cc16' },
    { level: 3, name: 'Sedang', range: '1-15', questions: 10, time: '10s', lives: 3, color: '#eab308' },
    { level: 4, name: 'Sulit', range: '1-20', questions: 12, time: '8s', lives: 2, color: '#f97316' },
    { level: 5, name: 'Ahli', range: '1-30', questions: 15, time: '6s', lives: 2, color: '#ef4444' },
    { level: 6, name: 'Master', range: '1-50', questions: 20, time: '5s', lives: 1, color: '#a855f7' },
  ];

  return (
    <div className="level-selector">
      <div className="level-grid">
        {levels.map((lvl) => (
          <button
            key={lvl.level}
            className={`level-card ${currentLevel === lvl.level - 1 ? 'current' : ''}`}
            onClick={() => onSelect(lvl.level - 1)}
            disabled={lvl.level - 1 > currentLevel + 1}
            style={{ '--level-color': lvl.color }}
          >
            <div className="level-badge">Level {lvl.level}</div>
            <div className="level-name">{lvl.name}</div>
            <div className="level-stats">
              <span>📊 {lvl.range}</span>
              <span>❓ {lvl.questions} soal</span>
              <span>⏱️ {lvl.time}/soal</span>
              <span>❤️ {lvl.lives} nyawa</span>
            </div>
            {lvl.level - 1 > currentLevel + 1 && <div className="level-locked">🔒 Kunci</div>}
            {currentLevel === lvl.level - 1 && <div className="level-current">▶ Sedang Dimainkan</div>}
          </button>
        ))}
      </div>
      <Button variant="ghost" onClick={onCancel} fullWidth>Batal</Button>
    </div>
  );
};