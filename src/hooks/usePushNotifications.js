import { useEffect, useCallback, useRef } from 'react';

/**
 * Hook untuk mengelola push notification dan jadwal daily challenge
 * - Meminta izin notifikasi
 * - Mendaftarkan subscription ke push server
 * - Menjadwalkan notifikasi harian jam 19:00
 */
export function usePushNotifications({ onDailyChallengeReady, enabled = true }) {
  const registrationRef = useRef(null);
  const permissionRef = useRef(typeof Notification !== 'undefined' ? Notification.permission : 'default');
  const scheduleRef = useRef(null);

  // Cek dukungan browser
  const isSupported = useCallback(() => {
    return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  }, []);

  // Dapatkan VAPID public key dari env
  const getVapidKey = useCallback(() => {
    return import.meta.env.VITE_VAPID_PUBLIC_KEY || '';
  }, []);

  // Konversi base64 ke Uint8Array untuk PushManager
  const urlBase64ToUint8Array = useCallback((base64String) => {
    if (!base64String) return new Uint8Array();
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
    const rawData = window.atob(base64);
    return Uint8Array.from([...rawData].map(char => char.charCodeAt(0)));
  }, []);

  // Minta izin notifikasi
  const requestPermission = useCallback(async () => {
    if (!isSupported()) return false;

    try {
      const permission = await Notification.requestPermission();
      permissionRef.current = permission;
      return permission === 'granted';
    } catch (err) {
      console.warn('[Push] Permission request failed:', err);
      return false;
    }
  }, [isSupported]);

  // Daftarkan push subscription
  const subscribe = useCallback(async (registration) => {
    if (!isSupported() || !registration) return null;

    try {
      // Cek subscription existing
      let subscription = await registration.pushManager.getSubscription();

      if (!subscription) {
        const vapidKey = getVapidKey();
        if (!vapidKey) {
          console.warn('[Push] No VAPID key configured');
          return null;
        }

        subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(vapidKey)
        });
      }

      console.log('[Push] Subscribed:', subscription);

      // TODO: Kirim subscription ke backend API
      // await fetch('/api/push/subscribe', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(subscription.toJSON())
      // });

      return subscription;
    } catch (err) {
      console.warn('[Push] Subscribe failed:', err);
      return null;
    }
  }, [isSupported, getVapidKey, urlBase64ToUint8Array]);

  // Inisialisasi service worker dan push
  const initialize = useCallback(async () => {
    if (!enabled || !isSupported()) return;

    try {
      // Tunggu service worker ready
      if (!registrationRef.current) {
        registrationRef.current = await navigator.serviceWorker.ready;
      }

      const permission = await requestPermission();
      if (!permission) return;

      await subscribe(registrationRef.current);

      console.log('[Push] Initialized successfully');
    } catch (err) {
      console.warn('[Push] Initialize failed:', err);
    }
  }, [enabled, isSupported, requestPermission, subscribe]);

  // Hitung delay sampai jam 19:00 hari ini (atau besok kalau sudah lewat)
  const getDelayUntilNext7PM = useCallback(() => {
    const now = new Date();
    const target = new Date();
    target.setHours(19, 0, 0, 0);

    if (target <= now) {
      target.setDate(target.getDate() + 1);
    }

    return target.getTime() - now.getTime();
  }, []);

  // Tampilkan notifikasi daily challenge
  const showDailyChallengeNotification = useCallback(async () => {
    if (!isSupported() || permissionRef.current !== 'granted') return;

    if (!registrationRef.current) {
      registrationRef.current = await navigator.serviceWorker.ready;
    }

    try {
      await registrationRef.current.showNotification('🎯 Tantangan Harian Siap!', {
        body: 'Buka LearnHub sekarang dan dapatkan XP bonus dari tantangan harian!',
        icon: '/favicon.svg',
        badge: '/favicon.svg',
        tag: 'daily-challenge',
        requireInteraction: false,
        actions: [
          { action: 'open', title: 'Buka Sekarang' },
          { action: 'dismiss', title: 'Nanti Saja' }
        ],
        data: {
          url: '/daily-challenges',
          timestamp: Date.now()
        }
      });

      // Trigger callback untuk update UI
      if (onDailyChallengeReady) onDailyChallengeReady();
    } catch (err) {
      console.warn('[Push] Show notification failed:', err);
    }
  }, [isSupported, onDailyChallengeReady]);

  // Jadwalkan notifikasi harian
  const scheduleDailyNotification = useCallback(() => {
    // Clear existing schedule
    if (scheduleRef.current) {
      clearTimeout(scheduleRef.current);
    }

    const delay = getDelayUntilNext7PM();

    scheduleRef.current = setTimeout(() => {
      showDailyChallengeNotification();

      // Re-schedule untuk hari berikutnya (24 jam)
      scheduleRef.current = setInterval(() => {
        showDailyChallengeNotification();
      }, 24 * 60 * 60 * 1000);
    }, delay);

    console.log(`[Push] Daily notification scheduled in ${Math.round(delay / 1000 / 60)} minutes`);
  }, [getDelayUntilNext7PM, showDailyChallengeNotification]);

  // Cancel scheduled notifications
  const cancelSchedule = useCallback(() => {
    if (scheduleRef.current) {
      clearTimeout(scheduleRef.current);
      clearInterval(scheduleRef.current);
      scheduleRef.current = null;
    }
  }, []);

  // Toggle daily notification schedule
  const setDailyNotificationEnabled = useCallback((enabled) => {
    if (enabled) {
      scheduleDailyNotification();
    } else {
      cancelSchedule();
    }
  }, [scheduleDailyNotification, cancelSchedule]);

  // Setup event listener for notification clicks. The service worker already
  // focuses/opens a client and posts a message; the page only needs to react
  // with a lightweight focus, since notification objects do not exist here.
  useEffect(() => {
    if (!isSupported()) return;

    const handleMessage = (event) => {
      if (event.data?.type === 'NOTIFICATION_CLICK') {
        window.focus?.();
      }
    };

    navigator.serviceWorker.addEventListener('message', handleMessage);

    return () => {
      navigator.serviceWorker.removeEventListener('message', handleMessage);
    };
  }, [isSupported]);

  // Auto-initialize on mount
  useEffect(() => {
    if (enabled) {
      initialize();
    }
  }, [enabled, initialize]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cancelSchedule();
    };
  }, [cancelSchedule]);

  return {
    isSupported: isSupported(),
    permission: isSupported() && 'Notification' in window ? Notification.permission : 'unsupported',
    isEnabled: enabled,
    initialize,
    requestPermission,
    subscribe: () => subscribe(registrationRef.current),
    showDailyChallengeNotification,
    scheduleDailyNotification,
    cancelSchedule,
    setDailyNotificationEnabled
  };
}

/**
 * Hook sederhana untuk notifikasi lokal (tanpa push server)
 * Berguna untuk notifikasi in-app atau fallback
 */
export function useLocalNotifications() {
  const requestPermission = useCallback(async () => {
    if (!('Notification' in window)) return false;
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }, []);

  const showNotification = useCallback((title, options = {}) => {
    if (!('Notification' in window) || Notification.permission !== 'granted') return null;

    const notification = new Notification(title, {
      icon: '/favicon.svg',
      badge: '/favicon.svg',
      ...options
    });

    // Auto close setelah 5 detik
    setTimeout(() => notification.close(), 5000);

    return notification;
  }, []);

  const showDailyChallengeReminder = useCallback(() => {
    return showNotification('🎯 Tantangan Harian', {
      body: 'Waktunya belajar! Selesaikan tantangan harian untuk XP bonus.',
      tag: 'daily-challenge-reminder',
      requireInteraction: true
    });
  }, [showNotification]);

  return { requestPermission, showNotification, showDailyChallengeReminder };
}