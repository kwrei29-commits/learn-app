import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { useAudioPlayer, useKaraoke } from '../../hooks/useAudioPlayer';
import { VocabularyBuilder } from './VocabularyBuilder';
import './SongPlayer.css';

const STORAGE_KEY = 'learnhub-custom-audio';

export const SongPlayer = ({ song, onClose }) => {
  const [activeTab, setActiveTab] = useState('karaoke');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [customAudioUrl, setCustomAudioUrl] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  const effectiveAudioUrl = customAudioUrl || song.audioUrl;
  const audio = useAudioPlayer(effectiveAudioUrl);
  const karaoke = useKaraoke(song.lyrics, audio.currentTime);

  const savedCustomUrl = useCallback(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed[song.id] || null;
      }
    } catch (e) {
      console.warn('Failed to load custom audio:', e);
    }
    return null;
  }, [song.id]);

  useEffect(() => {
    const saved = savedCustomUrl();
    if (saved) setCustomAudioUrl(saved);
  }, [savedCustomUrl]);

  const handleFileUpload = (file) => {
    if (!file.type.startsWith('audio/')) {
      alert('File harus berformat audio (MP3, WAV, OGG, M4A)');
      return;
    }
    
    if (file.size > 50 * 1024 * 1024) {
      alert('File terlalu besar (max 50MB)');
      return;
    }

    setUploadProgress(0);
    const objectUrl = URL.createObjectURL(file);
    
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    saved[song.id] = objectUrl;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    
    setCustomAudioUrl(objectUrl);
    setShowUpload(false);
    setUploadProgress(100);
    
    setTimeout(() => setUploadProgress(0), 1000);
  };

  const removeCustomAudio = () => {
    if (customAudioUrl) {
      URL.revokeObjectURL(customAudioUrl);
    }
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    delete saved[song.id];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    setCustomAudioUrl(null);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      if (isFullscreen) setIsFullscreen(false);
      else if (showUpload) setShowUpload(false);
      else onClose();
    }
    if (e.key === ' ') {
      e.preventDefault();
      audio.togglePlay();
    }
    if (e.key === 'ArrowLeft') {
      audio.seek(Math.max(0, audio.currentTime - 5));
    }
    if (e.key === 'ArrowRight') {
      audio.seek(Math.min(audio.duration, audio.currentTime + 5));
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [audio, isFullscreen, showUpload]);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('drag-over');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) handleFileUpload(file);
    e.target.value = '';
  };

  const playerContent = (
    <div className={`song-player ${isFullscreen ? 'fullscreen' : ''}`}>
      <div className="player-header">
        <div className="song-info">
          <div className="song-level">{song.level}</div>
          <h2>{song.title}</h2>
          <p>by {song.artist}</p>
        </div>
        <div className="header-actions">
          <Button variant="ghost" size="sm" onClick={() => setIsFullscreen(!isFullscreen)}>
            {isFullscreen ? '⛶' : '⛶'}
          </Button>
          <Button variant="ghost" size="sm" onClick={onClose}>
            ✕
          </Button>
        </div>
      </div>

      <div className="player-tabs">
        {[
          { id: 'karaoke', label: '🎤 Karaoke', desc: 'Lirik berjalan dengan audio' },
          { id: 'lyrics', label: '📝 Lirik', desc: 'Lirik lengkap + terjemahan' },
          { id: 'vocabulary', label: '📚 Vocab', desc: 'Kosakata dari lagu ini' }
        ].map((tab) => (
          <button
            key={tab.id}
            className={`player-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
            title={tab.desc}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="player-content">
        {activeTab === 'karaoke' && (
          <KaraokeView 
            song={song} 
            audio={audio} 
            karaoke={karaoke}
            lyrics={song.lyrics}
          />
        )}
        
        {activeTab === 'lyrics' && (
          <LyricsView 
            lyrics={song.lyrics}
            currentLineIndex={karaoke.currentLineIndex}
          />
        )}
        
        {activeTab === 'vocabulary' && (
          <VocabularyBuilder 
            vocabulary={song.vocabulary}
            songTitle={song.title}
          />
        )}
      </div>

      <AudioControls 
        audio={audio}
        song={song}
        customAudioUrl={customAudioUrl}
        showUpload={showUpload}
        setShowUpload={setShowUpload}
        uploadProgress={uploadProgress}
        handleDragOver={handleDragOver}
        handleDragLeave={handleDragLeave}
        handleDrop={handleDrop}
        handleFileSelect={handleFileSelect}
        removeCustomAudio={removeCustomAudio}
      />
    </div>
  );

  if (isFullscreen) {
    return createPortal(
      <div className="fullscreen-overlay" onClick={onClose}>
        <div className="fullscreen-player" onClick={(e) => e.stopPropagation()}>
          {playerContent}
        </div>
      </div>,
      document.body
    );
  }

  return playerContent;
};

const KaraokeView = ({ song, audio, karaoke, lyrics }) => {
  const lyricsRef = useRef(null);

  useEffect(() => {
    if (lyricsRef.current && karaoke.currentLine) {
      const currentElement = lyricsRef.current.querySelector('.karaoke-line.current');
      if (currentElement) {
        currentElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [karaoke.currentLineIndex]);

  return (
    <div className="karaoke-view" ref={lyricsRef}>
      <div className="karaoke-current">
        {karaoke.currentLine ? (
          <>
            <div className="current-line-en">{karaoke.currentLine.text}</div>
            <div className="current-line-id">{karaoke.currentLine.translation}</div>
          </>
        ) : (
          <div className="karaoke-placeholder">
            <p>Tekan play untuk memulai karaoke</p>
            <small>Lirik akan muncul di sini sync dengan musik</small>
          </div>
        )}
      </div>

      <div className="karaoke-upcoming">
        {lyrics
          .filter((_, idx) => idx > karaoke.currentLineIndex)
          .slice(0, 3)
          .map((line, idx) => (
            <div key={karaoke.currentLineIndex + idx + 1} className="upcoming-line">
              <span className="upcoming-en">{line.text}</span>
              <span className="upcoming-id">{line.translation}</span>
            </div>
          ))}
      </div>

      <div className="karaoke-past">
        {lyrics
          .filter((_, idx) => idx < karaoke.currentLineIndex)
          .slice(-2)
          .map((line, idx) => (
            <div key={idx} className="past-line">
              <span className="past-en">{line.text}</span>
              <span className="past-id">{line.translation}</span>
            </div>
          ))}
      </div>
    </div>
  );
};

const LyricsView = ({ lyrics, currentLineIndex }) => (
  <div className="lyrics-view">
    {lyrics.map((line, idx) => (
      <div 
        key={idx}
        className={`lyrics-line ${idx === currentLineIndex ? 'current' : ''} ${idx < currentLineIndex ? 'past' : ''}`}
      >
        <span className="line-time">{formatTime(line.time)}</span>
        <div className="line-content">
          <div className="line-en">{line.text}</div>
          <div className="line-id">{line.translation}</div>
        </div>
      </div>
    ))}
  </div>
);

const AudioControls = ({ 
  audio, 
  song,
  customAudioUrl,
  showUpload,
  setShowUpload,
  uploadProgress,
  handleDragOver,
  handleDragLeave,
  handleDrop,
  handleFileSelect,
  removeCustomAudio
}) => (
  <Card variant="default" padding="md" className="audio-controls">
    <div className="progress-bar-container">
      <div className="time-display">
        <span>{audio.formatTime(audio.currentTime)}</span>
        <span>{audio.formatTime(audio.duration)}</span>
      </div>
      <div 
        className="progress-bar"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const percent = (e.clientX - rect.left) / rect.width;
          audio.seek(percent * audio.duration);
        }}
      >
        <div 
          className="progress-fill"
          style={{ width: `${audio.duration > 0 ? (audio.currentTime / audio.duration) * 100 : 0}%` }}
        ></div>
      </div>
    </div>

    <div className="controls-row">
      <div className="control-group">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => audio.seek(Math.max(0, audio.currentTime - 10))}
          ariaLabel="Mundur 10 detik"
        >
          ⏪ 10s
        </Button>
        <Button 
          variant={audio.isPlaying ? 'secondary' : 'primary'} 
          size="lg" 
          onClick={audio.togglePlay}
          className="play-btn"
        >
          {audio.isPlaying ? '⏸️' : '▶️'}
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => audio.seek(Math.min(audio.duration, audio.currentTime + 10))}
          ariaLabel="Maju 10 detik"
        >
          10s ⏩
        </Button>
      </div>

      <div className="control-group">
        <label className="control-label">
          Speed: {audio.playbackRate}x
          <select 
            value={audio.playbackRate}
            onChange={(e) => audio.changePlaybackRate(parseFloat(e.target.value))}
          >
            <option value={0.5}>0.5x</option>
            <option value={0.75}>0.75x</option>
            <option value={1}>1x</option>
            <option value={1.25}>1.25x</option>
            <option value={1.5}>1.5x</option>
          </select>
        </label>
        <label className="control-label">
          Volume: {Math.round(audio.volume * 100)}%
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={audio.volume}
            onChange={(e) => audio.changeVolume(parseFloat(e.target.value))}
          />
        </label>
      </div>
    </div>

    <div className="audio-source-section">
      <div className="source-info">
        <span className={customAudioUrl ? 'custom' : 'default'}>
          {customAudioUrl ? '🎵 File Lokal (MP3 Upload)' : '☁️ Streaming Default'}
        </span>
        {customAudioUrl && (
          <Button variant="ghost" size="sm" onClick={removeCustomAudio}>
            🗑️ Hapus & Kembali ke Default
          </Button>
        )}
      </div>
      
      <Button 
        variant={showUpload ? 'secondary' : 'ghost'} 
        size="sm" 
        onClick={() => setShowUpload(!showUpload)}
        className="upload-toggle"
      >
        {showUpload ? '📁 Tutup Upload' : '📁 Upload MP3 Sendiri'}
      </Button>

      {showUpload && (
        <div 
          className="upload-zone"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept="audio/*"
            onChange={handleFileSelect}
            id="audio-upload"
            className="upload-input"
            style={{ display: 'none' }}
          />
          <label htmlFor="audio-upload" className="upload-label">
            <div className="upload-icon">🎵</div>
            <p>Drag & drop file MP3 di sini</p>
            <small>atau klik untuk pilih file (max 50MB)</small>
            <small>Format: MP3, WAV, OGG, M4A</small>
          </label>
          {uploadProgress > 0 && (
            <div className="upload-progress">
              <div 
                className="upload-progress-bar"
                style={{ width: `${uploadProgress}%` }}
              ></div>
              <span>{uploadProgress === 100 ? '✅ Selesai!' : `Mempersiapkan... ${uploadProgress}%`}</span>
            </div>
          )}
        </div>
      )}
    </div>

    <div className="keyboard-hints">
      <kbd>Space</kbd> Play/Pause • 
      <kbd>←</kbd> -10s • 
      <kbd>→</kbd> +10s • 
      <kbd>Esc</kbd> Tutup
    </div>
  </Card>
);

const formatTime = (seconds) => {
  if (isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};