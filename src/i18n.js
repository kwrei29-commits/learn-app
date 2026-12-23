// Lightweight i18n foundation. Currently covers the Settings page; more pages
// can be migrated incrementally by adding keys and using `t` from useLanguage.
export const LANGUAGE_KEY = 'learnhub-language';

export const LANGUAGES = [
  { id: 'id', label: 'Bahasa Indonesia', short: 'ID' },
  { id: 'en', label: 'English', short: 'EN' },
];

const STRINGS = {
  id: {
    'settings.title': 'Pengaturan',
    'settings.subtitle': 'Atur tampilan, bahasa, notifikasi, dan data aplikasi.',
    'appearance.title': 'Tampilan',
    'appearance.desc': 'Pilih tema terang, gelap, atau ikuti sistem perangkat.',
    'appearance.light': 'Terang',
    'appearance.dark': 'Gelap',
    'appearance.system': 'Ikut Sistem',
    'language.title': 'Bahasa',
    'language.desc': 'Bahasa antarmuka. Halaman lain akan menyusul bertahap.',
    'notifications.title': 'Notifikasi',
    'notifications.desc': 'Pilih notifikasi yang ingin kamu terima di perangkat ini.',
    'notifications.daily': 'Pengingat harian',
    'notifications.dailyHint': 'Pengingat tantangan harian sekitar jam 19.00.',
    'notifications.duel': 'Undangan duel',
    'notifications.duelHint': 'Beri tahu saat teman menantangmu duel.',
    'notifications.friend': 'Permintaan teman',
    'notifications.friendHint': 'Beri tahu saat ada permintaan pertemanan baru.',
    'notifications.unsupported': 'Browser ini tidak mendukung notifikasi.',
    'notifications.blocked': 'Izin notifikasi diblokir. Aktifkan dari pengaturan browser.',
    'notifications.active': 'Aktif',
    'notifications.inactive': 'Nonaktif',
    'account.title': 'Akun & Keamanan',
    'account.desc': 'Kelola akses akunmu di perangkat ini.',
    'account.password': 'Ganti password',
    'account.passwordDesc': 'Buka halaman Profil untuk mengganti password akunmu.',
    'account.openProfile': 'Buka Profil',
    'account.logoutOthers': 'Keluar dari semua perangkat lain',
    'account.logoutOthersDesc': 'Sesi di perangkat lain akan diakhiri. Kamu tetap masuk di perangkat ini.',
    'account.logoutConfirm': 'Keluar dari semua perangkat lain?',
    'account.logoutDone': 'Berhasil keluar dari {count} sesi perangkat lain.',
    'data.title': 'Data',
    'data.desc': 'Reset progress lokal di perangkat ini. XP dan reward yang sudah tersimpan di server tidak dihapus.',
    'data.confirm': 'Ketik',
    'data.confirmAfter': 'untuk konfirmasi',
    'data.reset': 'Reset Progress',
    'data.done': 'Progress lokal sudah direset.',
  },
  en: {
    'settings.title': 'Settings',
    'settings.subtitle': 'Manage appearance, language, notifications, and app data.',
    'appearance.title': 'Appearance',
    'appearance.desc': 'Choose a light, dark, or system theme.',
    'appearance.light': 'Light',
    'appearance.dark': 'Dark',
    'appearance.system': 'System',
    'language.title': 'Language',
    'language.desc': 'Interface language. Other pages will follow gradually.',
    'notifications.title': 'Notifications',
    'notifications.desc': 'Choose which notifications you receive on this device.',
    'notifications.daily': 'Daily reminder',
    'notifications.dailyHint': 'Reminds you about the daily challenge around 7 PM.',
    'notifications.duel': 'Duel invites',
    'notifications.duelHint': 'Notify me when a friend challenges me to a duel.',
    'notifications.friend': 'Friend requests',
    'notifications.friendHint': 'Notify me about new friend requests.',
    'notifications.unsupported': 'This browser does not support notifications.',
    'notifications.blocked': 'Notification permission is blocked. Enable it in your browser settings.',
    'notifications.active': 'On',
    'notifications.inactive': 'Off',
    'account.title': 'Account & Security',
    'account.desc': 'Manage your account access on this device.',
    'account.password': 'Change password',
    'account.passwordDesc': 'Open the Profile page to change your account password.',
    'account.openProfile': 'Open Profile',
    'account.logoutOthers': 'Log out of all other devices',
    'account.logoutOthersDesc': 'Sessions on other devices will end. You stay signed in here.',
    'account.logoutConfirm': 'Log out of all other devices?',
    'account.logoutDone': 'Logged out of {count} other device session(s).',
    'data.title': 'Data',
    'data.desc': 'Reset local progress on this device. XP and rewards saved on the server are not removed.',
    'data.confirm': 'Type',
    'data.confirmAfter': 'to confirm',
    'data.reset': 'Reset Progress',
    'data.done': 'Local progress has been reset.',
  },
};

export const translate = (language, key, vars = {}) => {
  const template = STRINGS[language]?.[key] ?? STRINGS.id[key] ?? key;
  return template.replace(/\{(\w+)\}/g, (match, name) => (vars[name] !== undefined ? String(vars[name]) : match));
};

export const readLanguage = () => {
  try {
    const saved = localStorage.getItem(LANGUAGE_KEY);
    return saved === 'en' ? 'en' : 'id';
  } catch {
    return 'id';
  }
};
