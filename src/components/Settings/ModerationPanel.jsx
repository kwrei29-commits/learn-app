import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorMessage';
import { useLanguage } from '../../context/LanguageContext';
import { Icon } from '../UI/Icon';

const REASON_KEYS = {
  harassment: 'admin.reason.harassment',
  spam: 'admin.reason.spam',
  inappropriate: 'admin.reason.inappropriate',
  impersonation: 'admin.reason.impersonation',
  other: 'admin.reason.other',
};

const formatDate = (value, language) => (
  value ? new Date(value).toLocaleString(language === 'en' ? 'en-US' : 'id-ID', { dateStyle: 'medium', timeStyle: 'short' }) : '-'
);

export const ModerationPanel = () => {
  const { t, language } = useLanguage();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);
  const [busyId, setBusyId] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const result = await api.listReports();
      setReports(Array.isArray(result?.reports) ? result.reports : []);
    } catch (err) {
      setNotice({ type: 'error', text: getErrorMessage(err, t('admin.error')) });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const markDone = async (report) => {
    if (busyId) return;
    setBusyId(report.id);
    setNotice(null);
    try {
      const result = await api.resolveReport(report.id);
      setReports((prev) => prev.map((item) => (item.id === report.id ? { ...item, resolvedAt: result?.resolvedAt || Date.now() } : item)));
      setNotice({ type: 'success', text: t('admin.resolvedNotice') });
    } catch (err) {
      setNotice({ type: 'error', text: getErrorMessage(err, t('admin.actionError')) });
    } finally {
      setBusyId('');
    }
  };

  const blockUser = async (report) => {
    if (busyId) return;
    if (!window.confirm(t('admin.blockConfirm', { username: report.reportedUser.username }))) return;
    setBusyId(report.id);
    setNotice(null);
    try {
      await api.blockUser(report.reportedUser.id);
      setNotice({ type: 'success', text: t('admin.blocked') });
    } catch (err) {
      setNotice({ type: 'error', text: getErrorMessage(err, t('admin.actionError')) });
    } finally {
      setBusyId('');
    }
  };

  const openCount = reports.filter((report) => !report.resolvedAt).length;

  return (
    <section className="settings-section" aria-labelledby="settings-moderation">
      <div className="settings-section-head">
        <h2 id="settings-moderation"><Icon name="shield" size={18} /> {t('admin.title')} ({openCount})</h2>
        <p>{t('admin.desc')}</p>
      </div>

      {notice && (
        <p className={`settings-done ${notice.type === 'error' ? 'settings-failed' : ''}`} role="status">{notice.text}</p>
      )}

      {loading ? (
        <p className="settings-row-sub" role="status">{t('admin.loading')}</p>
      ) : reports.length === 0 ? (
        <p className="settings-row-sub">{t('admin.empty')}</p>
      ) : (
        <ul className="settings-sessions">
          {reports.map((report) => (
            <li key={report.id} className={`settings-session moderation-item ${report.resolvedAt ? 'is-resolved' : ''}`}>
              <div className="moderation-body">
                <strong>
                  @{report.reportedUser.username}
                  <span className={`moderation-status ${report.resolvedAt ? 'resolved' : 'open'}`}>
                    {report.resolvedAt ? t('admin.resolved') : t('admin.open')}
                  </span>
                </strong>
                <span className="settings-row-sub">
                  {t(REASON_KEYS[report.reason] || 'admin.reason.other')} · {t('admin.reportedBy', { username: report.reporterUsername })} · {formatDate(report.createdAt, language)}
                </span>
                {report.details && <p className="moderation-details">{report.details}</p>}
              </div>
              {!report.resolvedAt && (
                <div className="moderation-actions">
                  <button type="button" className="settings-link-btn" disabled={busyId === report.id} onClick={() => markDone(report)}>
                    {t('admin.markDone')}
                  </button>
                  <button type="button" className="settings-link-btn danger" disabled={busyId === report.id} onClick={() => blockUser(report)}>
                    {t('admin.block')}
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default ModerationPanel;
