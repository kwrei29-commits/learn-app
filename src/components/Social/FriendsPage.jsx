import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorMessage';
import { useLanguage } from '../../context/LanguageContext';
import { Icon } from '../UI/Icon';
import './Social.css';

const nameOf = (user) => {
  const fullName = typeof user?.fullName === 'string' ? user.fullName.trim() : '';
  const username = typeof user?.username === 'string' ? user.username.trim() : '';
  return fullName || username || 'User';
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

const Avatar = ({ user, size = 40, onlineLabel = 'Online', offlineLabel = 'Offline' }) => (
  <div className="social-avatar" style={{ width: size, height: size }}>
    {user?.avatarUrl ? <img src={user.avatarUrl} alt="" /> : <span>{nameOf(user).charAt(0).toUpperCase()}</span>}
    <span className={`presence-dot ${user?.isOnline ? 'online' : 'offline'}`} aria-label={user?.isOnline ? onlineLabel : offlineLabel} />
  </div>
);

export const FriendsPage = ({ onClose, onNavigate }) => {
  const { t } = useLanguage();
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
    setNotice({ type: 'error', text: getErrorMessage(err, fallback || t('friends.error.generic')) });
  }, [t]);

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
      if (seq === loadSeqRef.current && !silent) setErrorNotice(e, t('friends.error.load'));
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
      if (seq === searchSeqRef.current && !silent) setErrorNotice(e, t('friends.error.search'));
    } finally {
      if (seq === searchSeqRef.current && !silent) setSearching(false);
    }
  }, [setErrorNotice, t]);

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
      setNotice({ type: 'success', text: t('friends.notice.requestSent') });
      await refreshAfterAction();
    } catch (e) { setErrorNotice(e, t('friends.error.sendRequest')); }
  };

  const accept = async (id) => {
    try { await api.acceptFriendRequest(id); setNotice({ type: 'success', text: t('friends.notice.accepted') }); await refreshAfterAction(); }
    catch (e) { setErrorNotice(e, t('friends.error.accept')); }
  };
  const decline = async (id) => {
    try { await api.declineFriendRequest(id); setNotice({ type: 'info', text: t('friends.notice.declined') }); await refreshAfterAction(); }
    catch (e) { setErrorNotice(e, t('friends.error.decline')); }
  };
  const remove = async (friendId) => {
    if (!window.confirm(t('friends.confirm.remove'))) return;
    try { await api.removeFriend(friendId); setNotice({ type: 'info', text: t('friends.notice.removed') }); setSelected(null); await refreshAfterAction(); }
    catch (e) { setErrorNotice(e, t('friends.error.remove')); }
  };
  const block = async (targetId) => {
    if (!window.confirm(t('friends.confirm.block'))) return;
    try { await api.blockUser(targetId); setNotice({ type: 'info', text: t('friends.notice.blocked') }); setSelected(null); await refreshAfterAction(); }
    catch (e) { setErrorNotice(e, t('friends.error.block')); }
  };
  const unblock = async (targetId) => {
    try { await api.unblockUser(targetId); setNotice({ type: 'info', text: t('friends.notice.unblocked') }); await refreshAfterAction(); }
    catch (e) { setErrorNotice(e, t('friends.error.unblock')); }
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
        text: res?.alreadyReported ? t('friends.notice.alreadyReported') : t('friends.notice.reported'),
      });
      setReportTarget(null);
      setReportDetails('');
    } catch (e) {
      setErrorNotice(e, t('friends.error.report'));
    } finally {
      setReportSending(false);
    }
  };

  const reportReasons = [
    ['harassment', t('friends.report.harassment')],
    ['spam', t('friends.report.spam')],
    ['inappropriate', t('friends.report.inappropriate')],
    ['impersonation', t('friends.report.impersonation')],
    ['other', t('friends.report.other')],
  ];

  return (
    <div className="social-page">
      <div className="social-header">
        <button className="back-btn" onClick={onClose}><Icon name="arrowLeft" size={18} /> {t('common.back')}</button>
        <div className="social-title-row">
          <div>
            <h1><Icon name="users" size={24} /> {t('friends.title')}</h1>
            <p>{t('friends.subtitle')}</p>
          </div>
          <button className="quiz-start-btn" onClick={() => onNavigate('duel')}><Icon name="swords" size={18} /> {t('friends.openDuel')}</button>
        </div>
      </div>

      {notice && <div className={`social-notice ${notice.type}`}>{typeof notice.text === 'string' ? notice.text : t('friends.error.generic')}</div>}

      <div className="social-tabs">
        <button className={`social-tab ${tab === 'friends' ? 'active' : ''}`} onClick={() => setTab('friends')}>{t('friends.tab.friends', { count: friends.length })}</button>
        <button className={`social-tab ${tab === 'requests' ? 'active' : ''}`} onClick={() => setTab('requests')}>{t('friends.tab.requests')} {incoming.length > 0 ? `(${incoming.length})` : ''}</button>
        <button className={`social-tab ${tab === 'search' ? 'active' : ''}`} onClick={() => setTab('search')}>{t('friends.tab.search')}</button>
        <button className={`social-tab ${tab === 'blocked' ? 'active' : ''}`} onClick={() => setTab('blocked')}>{t('friends.tab.blocked', { count: blocked.length })}</button>
      </div>

      {loading ? (
        <div className="badges-loading"><div className="loading-spinner" /><p>{t('friends.loading')}</p></div>
      ) : (
        <>
          {tab === 'friends' && (
            <div className="social-list">
              {friends.length === 0 ? <div className="social-empty">{t('friends.empty.friends')}</div> : friends.map((f) => (
                <button key={f.id} className="social-card social-card-btn" onClick={() => setSelected(f)}>
                  <Avatar user={f} onlineLabel={t('friends.status.online')} offlineLabel={t('friends.status.offline')} />
                  <div className="social-card-body">
                    <div className="social-card-name">{f.fullName || f.username}</div>
                    <div className="social-card-meta">@{f.username} • Lv {f.level} • {f.xp} XP</div>
                  </div>
                  <span className={`social-status-pill ${f.isOnline ? 'online' : ''}`}>{f.isOnline ? t('friends.status.online') : t('friends.status.offline')}</span>
                </button>
              ))}
            </div>
          )}

          {tab === 'blocked' && (
            <div className="social-list">
              {blocked.length === 0 ? <div className="social-empty">{t('friends.empty.blocked')}</div> : blocked.map((u) => (
                <div key={u.id} className="social-card">
                  <Avatar user={u} onlineLabel={t('friends.status.online')} offlineLabel={t('friends.status.offline')} />
                  <div className="social-card-body">
                    <div className="social-card-name">{u.fullName || u.username}</div>
                    <div className="social-card-meta">@{u.username} • Lv {u.level} • {u.xp} XP</div>
                  </div>
                  <div className="social-actions">
                    <button className="quiz-nav-btn secondary" onClick={() => unblock(u.id)}>{t('friends.action.unblock')}</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'requests' && (
            <div className="social-requests">
              <h3 className="social-subhead">{t('friends.requests.incoming')}</h3>
              <div className="social-list">
                {incoming.length === 0 ? <div className="social-empty">{t('friends.empty.incoming')}</div> : incoming.map((r) => (
                  <div key={r.id} className="social-card">
                    <Avatar user={r.user} onlineLabel={t('friends.status.online')} offlineLabel={t('friends.status.offline')} />
                    <div className="social-card-body">
                      <div className="social-card-name">{r.user.fullName || r.user.username}</div>
                      <div className="social-card-meta">@{r.user.username} • Lv {r.user.level}</div>
                    </div>
                    <div className="social-actions">
                      <button className="quiz-nav-btn primary" onClick={() => accept(r.id)}>{t('friends.action.accept')}</button>
                      <button className="quiz-nav-btn secondary" onClick={() => decline(r.id)}>{t('friends.action.decline')}</button>
                    </div>
                  </div>
                ))}
              </div>
              <h3 className="social-subhead">{t('friends.requests.outgoing')}</h3>
              <div className="social-list">
                {outgoing.length === 0 ? <div className="social-empty">{t('friends.empty.outgoing')}</div> : outgoing.map((r) => (
                  <div key={r.id} className="social-card">
                    <Avatar user={r.user} onlineLabel={t('friends.status.online')} offlineLabel={t('friends.status.offline')} />
                    <div className="social-card-body">
                      <div className="social-card-name">{r.user.fullName || r.user.username}</div>
                      <div className="social-card-meta">@{r.user.username} • {t('friends.status.waiting')}</div>
                    </div>
                    <span className="social-status-pill">{t('friends.status.pending')}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'search' && (
            <div>
              <form className="social-search" onSubmit={doSearch}>
                <input className="social-input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('friends.search.placeholder')} aria-label={t('friends.search.aria')} />
                <button className="quiz-nav-btn primary" type="submit" disabled={searching}>{searching ? t('friends.search.searching') : t('friends.search.submit')}</button>
              </form>
              <div className="social-list">
                {results.length === 0 ? <div className="social-empty">{t('friends.empty.search')}</div> : results.map((u) => (
                  <div key={u.id} className="social-card">
                    <Avatar user={u} onlineLabel={t('friends.status.online')} offlineLabel={t('friends.status.offline')} />
                    <div className="social-card-body">
                      <div className="social-card-name">{u.fullName || u.username || t('friends.userFallback')}</div>
                      <div className="social-card-meta">@{u.username || 'user'} • Lv {u.level} • {u.xp} XP</div>
                    </div>
                    <div className="social-actions">
                      {u.relationship === 'friend' && <span className="social-status-pill online">{t('friends.status.friend')}</span>}
                      {u.relationship === 'outgoing' && <span className="social-status-pill">{t('friends.status.sent')}</span>}
                      {u.relationship === 'incoming' && <button className="quiz-nav-btn primary" onClick={() => accept(u.requestId)}>{t('friends.action.accept')}</button>}
                      {u.relationship === 'none' && <button className="quiz-nav-btn primary" onClick={() => sendRequest(u.id)}>{t('friends.action.add')}</button>}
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
              <Avatar user={selected} size={64} onlineLabel={t('friends.status.online')} offlineLabel={t('friends.status.offline')} />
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
              <button className="quiz-nav-btn secondary" onClick={() => remove(selected.id)}>{t('friends.action.remove')}</button>
              <button className="quiz-nav-btn secondary" onClick={() => block(selected.id)}>{t('friends.action.block')}</button>
              <button className="quiz-nav-btn secondary" onClick={() => openReport(selected)}>{t('friends.action.report')}</button>
              <button className="quiz-nav-btn primary" onClick={() => { onNavigate(`duel-invite-${selected.id}`); }}>{t('friends.action.challenge')}</button>
            </div>
            <button className="quiz-nav-btn secondary" style={{ marginTop: 10, width: '100%' }} onClick={() => setSelected(null)}>{t('friends.action.close')}</button>
          </div>
        </div>
      )}
      {reportTarget && (
        <div className="quiz-confirm-overlay" role="dialog" aria-modal="true" aria-label={t('friends.action.report')} onClick={(e) => { if (e.target === e.currentTarget && !reportSending) setReportTarget(null); }}>
          <div className="quiz-confirm-modal social-profile-modal">
            <h3>{t('friends.report.title', { username: reportTarget.username })}</h3>
            <p className="report-hint">{t('friends.report.hint')}</p>
            <div className="report-reasons" role="radiogroup" aria-label={t('friends.report.reasons')}>
              {reportReasons.map(([value, label]) => (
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
              placeholder={t('friends.report.details')}
              value={reportDetails}
              onChange={(e) => setReportDetails(e.target.value)}
              disabled={reportSending}
            />
            <div className="social-actions" style={{ marginTop: 14, justifyContent: 'flex-end' }}>
              <button className="quiz-nav-btn secondary" onClick={() => setReportTarget(null)} disabled={reportSending}>{t('friends.report.cancel')}</button>
              <button className="quiz-nav-btn primary" onClick={submitReport} disabled={reportSending}>
                {reportSending ? t('friends.report.sending') : t('friends.report.send')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
