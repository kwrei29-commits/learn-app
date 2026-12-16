import { useState } from 'react';
import { Card, StatCard } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { songsData } from '../../data/songs';
import { SongPlayer } from './SongPlayer';
import './SongsDashboard.css';

export const SongsDashboard = () => {
  const [selectedSong, setSelectedSong] = useState(null);
  const [filterLevel, setFilterLevel] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid', 'list'

  const levels = ['all', 'Beginner', 'Intermediate', 'Advanced'];
  const filteredSongs = filterLevel === 'all' 
    ? songsData 
    : songsData.filter(s => s.level === filterLevel);

  return (
    <div className="songs-dashboard">
      <div className="dashboard-header">
        <h1>🎵 Belajar Nyanyi Bahasa Inggris</h1>
        <p className="subtitle">Tingkatkan fluency dengan lirik, karaoke, & vocabulary</p>
      </div>

      <div className="dashboard-toolbar">
        <div className="filter-group">
          <label>Level: </label>
          <select value={filterLevel} onChange={(e) => setFilterLevel(e.target.value)}>
            {levels.map(l => <option key={l} value={l}>{l === 'all' ? 'Semua Level' : l}</option>)}
          </select>
        </div>
        <div className="view-toggle">
          <button 
            className={viewMode === 'grid' ? 'active' : ''} 
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
          >⛶</button>
          <button 
            className={viewMode === 'list' ? 'active' : ''} 
            onClick={() => setViewMode('list')}
            aria-label="List view"
          >☰</button>
        </div>
      </div>

      <div className="stats-bar">
        <StatCard label="Total Lagu" value={songsData.length} icon="🎵" variant="default" />
        <StatCard label="Beginner" value={songsData.filter(s => s.level === 'Beginner').length} icon="🌱" variant="default" />
        <StatCard label="Intermediate" value={songsData.filter(s => s.level === 'Intermediate').length} icon="🌿" variant="default" />
        <StatCard label="Total Vocab" value={songsData.reduce((acc, s) => acc + s.vocabulary.length, 0)} icon="📚" variant="default" />
      </div>

      <div className={`songs-grid ${viewMode}`}>
        {filteredSongs.map((song) => (
          <SongCard 
            key={song.id} 
            song={song} 
            onClick={() => setSelectedSong(song)}
            isSelected={selectedSong?.id === song.id}
          />
        ))}
      </div>

      {selectedSong && (
        <SongPlayer 
          song={selectedSong} 
          onClose={() => setSelectedSong(null)}
        />
      )}
    </div>
  );
};

const SongCard = ({ song, onClick, isSelected }) => (
  <Card 
    variant={isSelected ? 'gradient' : 'default'} 
    hover 
    onClick={onClick}
    className={`song-card ${isSelected ? 'selected' : ''}`}
    padding="md"
  >
    <div className="song-card-header">
      <div className="song-level-badge">{song.level}</div>
      <div className="song-duration">{song.duration}</div>
    </div>
    
    <div className="song-card-body">
      <h3 className="song-title">{song.title}</h3>
      <p className="song-artist">{song.artist}</p>
    </div>
    
    <div className="song-card-footer">
      <span className="vocab-count">📚 {song.vocabulary.length} kata</span>
      <span className="play-hint">▶ Klik untuk buka</span>
    </div>
    
    {isSelected && (
      <div className="selection-indicator">
        <span>🎵 Sedang Diputar</span>
      </div>
    )}
  </Card>
);