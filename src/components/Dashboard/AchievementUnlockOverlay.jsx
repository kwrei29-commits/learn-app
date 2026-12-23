import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon, achievementIcon } from '../UI/Icon';
import { ACHIEVEMENT_RARITIES } from '../../data/gamification';
import './AchievementUnlockOverlay.css';

const MUTE_KEY = 'learnhub-achievement-sound-muted';

const playTone = (rarity) => {
  try {
    if (localStorage.getItem(MUTE_KEY) === '1') return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.connect(ctx.destination);
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
    master.gain.exponentialRampToValueAtTime(0.0001, now + (rarity === 'legendary' ? 0.7 : 0.35));
    const freqs = rarity === 'legendary' ? [523.25, 659.25, 783.99, 1046.5] : [659.25, 880];
    freqs.forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = rarity === 'legendary' ? 'triangle' : 'sine';
      o.frequency.setValueAtTime(f, now + i * 0.07);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.9, now + i * 0.07 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + (rarity === 'legendary' ? 0.6 : 0.28) + i * 0.05);
      o.connect(g); g.connect(master);
      o.start(now + i * 0.07);
      o.stop(now + (rarity === 'legendary' ? 0.75 : 0.4));
    });
    setTimeout(() => { ctx.close?.(); }, 900);
  } catch { /* sound is optional */ }
};

const PARTICLE_COUNT = { common: 10, rare: 16, epic: 22, legendary: 32 };

export const AchievementUnlockOverlay = ({ achievement, rewardXP = 0, levelBefore = 1, levelAfter = 1, xpBefore = 0, xpAfter = 0, xpForNext = 100, onClose }) => {
  const rarity = achievement?.rarity || 'common';
  const rarityMeta = ACHIEVEMENT_RARITIES[rarity] || ACHIEVEMENT_RARITIES.common;
  const [shownXP, setShownXP] = useState(0);
  const [barPct, setBarPct] = useState(() => Math.max(0, Math.min(100, (xpBefore / Math.max(1, xpForNext)) * 100)));
  const [muted, setMuted] = useState(() => { try { return localStorage.getItem(MUTE_KEY) === '1'; } catch { return false; } });
  const closeRef = useRef(null);
  const reduceMotion = useMemo(() => window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches, []);

  useEffect(() => { closeRef.current?.focus(); }, []);

  useEffect(() => {
    if (!muted) playTone(rarity);
    // only on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    if (reduceMotion) { setShownXP(rewardXP); setBarPct(Math.max(0, Math.min(100, (xpAfter / Math.max(1, xpForNext)) * 100))); return; }
    const duration = 900;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      setShownXP(Math.round(rewardXP * ease));
      const from = Math.max(0, Math.min(100, (xpBefore / Math.max(1, xpForNext)) * 100));
      const to = Math.max(0, Math.min(100, (xpAfter / Math.max(1, xpForNext)) * 100));
      setBarPct(from + (to - from) * ease);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [rewardXP, xpBefore, xpAfter, xpForNext, reduceMotion]);

  const toggleMute = () => {
    setMuted((m) => {
      const next = !m;
      try { localStorage.setItem(MUTE_KEY, next ? '1' : '0'); } catch {}
      return next;
    });
  };

  const particles = Array.from({ length: reduceMotion ? 0 : (PARTICLE_COUNT[rarity] || 10) });

  return (
    <div className={`ach-unlock-overlay rarity-${rarity}`} role="dialog" aria-modal="true" aria-label="Achievement unlocked" onClick={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div className="ach-unlock-modal">
        <button className="ach-unlock-mute" onClick={toggleMute} aria-label={muted ? 'Aktifkan suara' : 'Matikan suara'} title={muted ? 'Suara mati' : 'Suara aktif'}>
          <Icon name={muted ? 'volumeX' : 'volume'} size={18} />
        </button>

        <div className="ach-unlock-burst" aria-hidden="true">
          {particles.map((_, i) => (
            <span key={i} className="ach-particle" style={{ '--i': i, '--n': particles.length }} />
          ))}
        </div>

        {!reduceMotion && (
          <div className="ach-unlock-confetti" aria-hidden="true">
            {Array.from({ length: 18 }).map((_, i) => (
              <span key={i} className="ach-confetti" style={{ '--i': i }} />
            ))}
          </div>
        )}

        <p className="ach-unlock-kicker">ACHIEVEMENT UNLOCKED!</p>

        <div className="ach-unlock-badge" style={{ '--rarity-color': rarityMeta.color }}>
          <div className="ach-unlock-badge-inner">
            <Icon name={achievementIcon(achievement?.id)} size={44} />
          </div>
          <div className="ach-unlock-ring" />
        </div>

        <h2 className="ach-unlock-name">{achievement?.name}</h2>
        <p className="ach-unlock-desc">{achievement?.description}</p>

        <div className="ach-unlock-reward" aria-live="polite">
          <span className="ach-unlock-reward-label">Reward</span>
          <span className="ach-unlock-reward-xp">+{shownXP} XP</span>
        </div>

        <div className="ach-unlock-xpbar">
          <div className="ach-unlock-xpbar-labels">
            <span>Level {levelAfter || levelBefore}</span>
            <span>{Math.round(barPct)}%</span>
          </div>
          <div className="ach-unlock-xpbar-track">
            <div className="ach-unlock-xpbar-fill" style={{ width: `${barPct}%` }} />
          </div>
          {levelAfter > levelBefore && <div className="ach-unlock-levelup">Level Up! Lv {levelBefore} → Lv {levelAfter}</div>}
        </div>

        <button ref={closeRef} className="ach-unlock-close" onClick={onClose}>Awesome!</button>
      </div>
    </div>
  );
};
