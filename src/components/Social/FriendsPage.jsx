import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorMessage';
import { Icon } from '../UI/Icon';
import './Social.css';

const nameOf = (user) => {
  const fullName = typeof user?.fullName === 'string' ? user.fullName.trim() : '';
  const username = typeof user?.username === 'string' ? user.username.trim() : '';
  return fullName || username || 'Pengguna';
};

// Pastikan field dari API selalu bertipe yang aman dirender, supaya tidak ada
// "[object Object]" di kartu hasil pencarian.
const normalizeSearchUser = (user) => {
  if (!user || typeof user !== 'object') return null;
  return {
    ...user,
    fullName: typeof user.fullName === 'string' ? user.fullName : '',
    username: typeof user.username === 'string' ? user.username : '',
    level: Number.isFinite(Number(user.level)) ? Number(user.level) : 1,
    xp: Number.isFinite(Number(user.xp)) ? Number(user.xp) : 0,
  };
};

const Avatar = ({ user, size = 40 }) => (
  <div className="social-avatar" style={{ width: size, height: size }}>
    {user?.avatarUrl ? <img src={user.avatarUrl} alt="" /> : <span>{nameOf(user).charAt(0).toUpperCase()}</span>}
    <span className={`presence-dot ${user?.isOnline ? 'online' : 'offline'}`} aria-label={user?.isOnline ? 'Online' : 'Offline'} />
  </div>
);

export const FriendsPage = ({ onClose, onNavigate }) => {
  const [tab, setTab] = useState('friends'); // friends | requests | search | blocked
  const [friends, setFriends] = useState([]);
  const [incoming, setIncoming] = useState([]);
  const [outgoing, setOutgoing] = useState([]);
  const [blocked, setBlocked] = useState([]);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [notice, setNotice] = useState(null);
  const [selected, setSelected] = useState(null);
  const [reportTarget, setReportTarget] = useState(null);
  const [reportReason, setReportReason] = useState('harassment');
  const [reportDetails, setReportDetails] = useState('');
  const [reportSending, setReportSending] = useState(false);
  const loadSeqRef = useRef(0);
  const searchSeqRef = useRef(0);

  const setErrorNotice = useCallback((err, fallback) => {
    setNotice({ type: 'error', text: getErrorMessage(err, fallback || 'Terjadi kesalahan.') });
  }, []);

  const load = async ({ silent = false } = {}) => {
    const seq = ++loadSeqRef.current;
    if (!silent) setLoading(true);
    try {
      const [f, r, bl] = await Promise.all([api.listFriends(), api.listFriendRequests(), api.listBlockedUsers()]);
      if (seq !== loadSeqRef.current) return;
      setFriends(Array.isArray(f?.friends) ? f.friends : []);
      setIncoming(Array.isArray(r?.incoming) ? r.incoming : []);
      setOutgoing(Array.isArray(r?.outgoing) ? r.outgoing : []);
      setBlocked(Array.isArray(bl?.blocked) ? bl.blocked : []);
    } catch (e) {
      if (seq === loadSeqRef.current && !silent) setErrorNotice(e, 'Gagal memuat data teman.');
    } finally {
      if (seq === loadSeqRef.current && !silent) setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);
  useEffect(() => {
    const id = setInterval(() => { load({ silent: true }); }, 10000);
    return () => clearInterval(id);
  }, []);

  const runSearch = useCallback(async (rawQuery, { silent = false } = {}) => {
    const term = String(rawQuery ?? '').trim();
    if (term.length < 2) {
      searchSeqRef.current += 1;
      setResults([]);
      if (!silent) setSearching(false);
      return;
    }
    const seq = ++searchSeqRef.current;
    if (!silent) setSearching(true);
    try {
      const res = await api.searchUsers(term);
      if (seq !== searchSeqRef.current) return;
      const users = Array.isArray(res?.users) ? res.users : [];
      setResults(users.map(normalizeSearchUser).filter(Boolean));
    } catch (e) {
      if (seq === searchSeqRef.current && !silent) setErrorNotice(e, 'Gagal mencari pengguna.');
    } finally {
      if (seq === searchSeqRef.current && !silent) setSearching(false);
    }
  }, [setErrorNotice]);

  // Cari otomatis sambil mengetik (debounce), hanya di tab pencarian.
  useEffect(() => {
    if (tab !== 'search') return undefined;
    const term = query.trim();
    if (term.length < 2) {
      searchSeqRef.current += 1;
      setResults([]);
      return undefined;
    }
    const timer = setTimeout(() => { runSearch(term, { silent: true }); }, 350);
    return () => clearTimeout(timer);
  }, [query, tab, runSearch]);

  const doSearch = (e) => {
    e?.preventDefault();
    return runSearch(query);
  };

  const refreshAfterAction = async () => {
    const tasks = [load({ silent: true })];
    if (query.trim().length >= 2) tasks.push(runSearch(query, { silent: true }));
    await Promise.all(tasks);
  };

  const sendRequest = async (toUserId) => {
    try {
      await api.sendFriendRequest(toUserId);
      setNotice({ type: 'success', text: 'Permintaan pertemanan dikirim.' });
      await refreshAfterAction();
    } catch (e) { setErrorNotice(e, 'Gagal mengirim permintaan.' ); }
  };

  const accept = async (id) => {
    try { await api.acceptFriendRequest(id); setNotice({ type: 'success', text: 'Permintaan diterima.' }); await refreshAfterAction(); }
    catch (e) { setErrorNotice(e, 'Gagal menerima permintaan.' ); }
  };
  const decline = async (id) => {
    try { await api.declineFriendRequest(id); setNotice({ type: 'info', text: 'Permintaan ditolak.' }); await refreshAfterAction(); }
    catch (e) { setErrorNotice(e, 'Gagal menolak permintaan.' ); }
  };
  const remove = async (friendId) => {
    if (!window.confirm('Hapus teman ini?')) return;
    try { await api.removeFriend(friendId); setNotice({ type: 'info', text: 'Teman dihapus.' }); setSelected(null); await refreshAfterAction(); }
    catch (e) { setErrorNotice(e, 'Gagal menghapus teman.' ); }
  };
  const block = async (targetId) => {
    if (!window.confirm('Blokir pengguna ini? Pertemanan dan undangan duel yang menunggu akan dihapus.')) return;
    try { await api.blockUser(targetId); setNotice({ type: 'info', text: 'Pengguna diblokir.' }); setSelected(null); await refreshAfterAction(); }
    catch (e) { setErrorNotice(e, 'Gagal memblokir pengguna.'); }
  };
  const unblock = async (targetId) => {
    try { await api.unblockUser(targetId); setNotice({ type: 'info', text: 'Blokir dibuka.' }); await refreshAfterAction(); }
    catch (e) { setErrorNotice(e, 'Gagal membuka blokir.'); }
  };

  const openReport = (user) => {
    setReportTarget(user);
    setReportReason('harassment');
    setReportDetails('');
  };

  const submitReport = async () => {
    if (!reportTarget || reportSending) return;
    setReportSending(true);
    try {
      const res = await api.reportUser(reportTarget.id, { reason: reportReason, details: reportDetails });
      setNotice({
        type: 'info',
        text: res?.alreadyReported
          ? 'Laporan untuk pengguna ini sudah dikirim sebelumnya.'
          : 'Laporan terkirim. Terima kasih sudah membantu menjaga komunitas.',
      });
      setReportTarget(null);
      setReportDetails('');
    } catch (e) {
      setErrorNotice(e, 'Gagal mengirim laporan.');
    } finally {
      setReportSending(false);
    }
  };

  return (
    <div className="social-page">
      <div className="social-header">
        <button className="back-btn" onClick={onClose}><Icon name="arrowLeft" size={18} /> Kembali</button>
        <div className="social-title-row">
          <div>
            <h1><Icon name="users" size={24} /> Teman</h1>
            <p>Cari teman, kelola permintaan, dan tantang mereka ke Quiz Duel.</p>
          </div>
          <button className="quiz-start-btn" onClick={() => onNavigate('duel')}><Icon name="swords" size={18} /> Buka Duel</button>
        </div>
      </div>

      {notice && <div className={`social-notice ${notice.type}`}>{typeof notice.text === 'string' ? notice.text : 'Terjadi kesalahan.'}</div>}

      <div className="social-tabs">
        <button className={`social-tab ${tab === 'friends' ? 'active' : ''}`} onClick={() => setTab('friends')}>Teman ({friends.length})</button>
        <button className={`social-tab ${tab === 'requests' ? 'active' : ''}`} onClick={() => setTab('requests')}>Permintaan {incoming.length > 0 ? `(${incoming.length})` : ''}</button>
        <button className={`social-tab ${tab === 'search' ? 'active' : ''}`} onClick={() => setTab('search')}>Cari Pengguna</button>
        <button className={`social-tab ${tab === 'blocked' ? 'active' : ''}`} onClick={() => setTab('blocked')}>Diblokir ({blocked.length})</button>
      </div>

      {loading ? (
        <div className="badges-loading"><div className="loading-spinner" /><p>Memuat...</p></div>
      ) : (
        <>
          {tab === 'friends' && (
            <div className="social-list">
              {friends.length === 0 ? <div className="social-empty">Belum ada teman. Cari pengguna dan kirim permintaan.</div> : friends.map((f) => (
                <button key={f.id} className="social-card social-card-btn" onClick={() => setSelected(f)}>
                  <Avatar user={f} />
                  <div className="social-card-body">
                    <div className="social-card-name">{f.fullName || f.username}</div>
                    <div className="social-card-meta">@{f.username} • Lv {f.level} • {f.xp} XP</div>
                  </div>
                  <span className={`social-status-pill ${f.isOnline ? 'online' : ''}`}>{f.isOnline ? 'Online' : 'Offline'}</span>
                </button>
              ))}
            </div>
          )}

          {tab === 'blocked' && (
            <div className="social-list">
              {blocked.length === 0 ? <div className="social-empty">Tidak ada pengguna yang diblokir.</div> : blocked.map((u) => (
                <div key={u.id} className="social-card">
                  <Avatar user={u} />
                  <div className="social-card-body">
                    <div className="social-card-name">{u.fullName || u.username}</div>
                    <div className="social-card-meta">@{u.username} • Lv {u.level} • {u.xp} XP</div>
                  </div>
                  <div className="social-actions">
                    <button className="quiz-nav-btn secondary" onClick={() => unblock(u.id)}>Buka Blokir</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'requests' && (
            <div className="social-requests">
              <h3 className="social-subhead">Masuk</h3>
              <div className="social-list">
                {incoming.length === 0 ? <div className="social-empty">Tidak ada permintaan masuk.</div> : incoming.map((r) => (
                  <div key={r.id} className="social-card">
                    <Avatar user={r.user} />
                    <div className="social-card-body">
                      <div className="social-card-name">{r.user.fullName || r.user.username}</div>
                      <div className="social-card-meta">@{r.user.username} • Lv {r.user.level}</div>
                    </div>
                    <div className="social-actions">
                      <button className="quiz-nav-btn primary" onClick={() => accept(r.id)}>Terima</button>
                      <button className="quiz-nav-btn secondary" onClick={() => decline(r.id)}>Tolak</button>
                    </div>
                  </div>
                ))}
              </div>
              <h3 className="social-subhead">Terkirim</h3>
              <div className="social-list">
                {outgoing.length === 0 ? <div className="social-empty">Tidak ada permintaan terkirim.</div> : outgoing.map((r) => (
                  <div key={r.id} className="social-card">
                    <Avatar user={r.user} />
                    <div className="social-card-body">
                      <div className="social-card-name">{r.user.fullName || r.user.username}</div>
                      <div className="social-card-meta">@{r.user.username} • Menunggu respons</div>
                    </div>
                    <span className="social-status-pill">Pending</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'search' && (
            <div>
              <form className="social-search" onSubmit={doSearch}>
                <input className="social-input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari username atau nama..." aria-label="Cari pengguna" />
                <button className="quiz-nav-btn primary" type="submit" disabled={searching}>{searching ? 'Mencari...' : 'Cari'}</button>
              </form>
              <div className="social-list">
                {results.length === 0 ? <div className="social-empty">Cari pengguna dengan minimal 2 huruf.</div> : results.map((u) => (
                  <div key={u.id} className="social-card">
                    <Avatar user={u} />
                    <div className="social-card-body">
                      <div className="social-card-name">{u.fullName || u.username || 'Pengguna'}</div>
                      <div className="social-card-meta">@{u.username || 'pengguna'} • Lv {u.level} • {u.xp} XP</div>
                    </div>
                    <div className="social-actions">
                      {u.relationship === 'friend' && <span className="social-status-pill online">Teman</span>}
                      {u.relationship === 'outgoing' && <span className="social-status-pill">Terkirim</span>}
                      {u.relationship === 'incoming' && <button className="quiz-nav-btn primary" onClick={() => accept(u.requestId)}>Terima</button>}
                      {u.relationship === 'none' && <button className="quiz-nav-btn primary" onClick={() => sendRequest(u.id)}>Tambah</button>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {selected && (
        <div className="quiz-confirm-overlay" role="dialog" aria-modal="true" onClick={(e) => { if (e.target === e.currentTarget) setSelected(null); }}>
          <div className="quiz-confirm-modal social-profile-modal">
            <div className="social-profile-top">
              <Avatar user={selected} size={64} />
              <div>
                <h3>{selected.fullName || selected.username}</h3>
                <p>@{selected.username}</p>
                <div className="social-profile-stats">
                  <span>Lv {selected.level}</span>
                  <span>{selected.xp} XP</span>
                  <span>{selected.achievementsCount || 0} achievement</span>
                </div>
              </div>
            </div>
            <div className="social-actions" style={{ marginTop: 18, justifyContent: 'flex-end' }}>
              <button className="quiz-nav-btn secondary" onClick={() => remove(selected.id)}>Hapus Teman</button>
              <button className="quiz-nav-btn secondary" onClick={() => block(selected.id)}>Blokir</button>
              <button className="quiz-nav-btn secondary" onClick={() => openReport(selected)}>Laporkan</button>
              <button className="quiz-nav-btn primary" onClick={() => { onNavigate(`duel-invite-${selected.id}`); }}>Tantang Duel</button>
            </div>
            <button className="quiz-nav-btn secondary" style={{ marginTop: 10, width: '100%' }} onClick={() => setSelected(null)}>Tutup</button>
          </div>
        </div>
      )}
      {reportTarget && (
        <div className="quiz-confirm-overlay" role="dialog" aria-modal="true" aria-label="Laporkan pengguna" onClick={(e) => { if (e.target === e.currentTarget && !reportSending) setReportTarget(null); }}>
          <div className="quiz-confirm-modal social-profile-modal">
            <h3>Laporkan @{reportTarget.username}</h3>
            <p className="report-hint">Laporan dikirim ke moderasi. Pilih alasan yang paling sesuai.</p>
            <div className="report-reasons" role="radiogroup" aria-label="Alasan laporan">
              {[
                ['harassment', 'Pelecehan / perundungan'],
                ['spam', 'Spam'],
                ['inappropriate', 'Konten tidak pantas'],
                ['impersonation', 'Meniru orang lain'],
                ['other', 'Lainnya'],
              ].map(([value, label]) => (
                <label key={value} className={`report-reason ${reportReason === value ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="report-reason"
                    value={value}
                    checked={reportReason === value}
                    onChange={() => setReportReason(value)}
                    disabled={reportSending}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
            <textarea
              className="social-input report-details"
              rows={3}
              maxLength={500}
              placeholder="Detail tambahan (opsional)"
              value={reportDetails}
              onChange={(e) => setReportDetails(e.target.value)}
              disabled={reportSending}
            />
            <div className="social-actions" style={{ marginTop: 14, justifyContent: 'flex-end' }}>
              <button className="quiz-nav-btn secondary" onClick={() => setReportTarget(null)} disabled={reportSending}>Batal</button>
              <button className="quiz-nav-btn primary" onClick={submitReport} disabled={reportSending}>
                {reportSending ? 'Mengirim...' : 'Kirim Laporan'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
