// Local, privacy-respecting notifications for I'm Alive.
//
// Everything is on-device. We never send reminders through a server. The Web
// Notifications API is used only with the user's explicit permission and only
// while the app is open; a daily "nature moment" nudge is the only thing we
// ever send. If permission is unavailable, the in-app nudges still work.

export type NotificationPermissionState =
  | 'unsupported'
  | 'default'
  | 'granted'
  | 'denied';

export function notificationsSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function currentPermission(): NotificationPermissionState {
  if (!notificationsSupported()) return 'unsupported';
  return Notification.permission as NotificationPermissionState;
}

export async function requestPermission(): Promise<NotificationPermissionState> {
  if (!notificationsSupported()) return 'unsupported';
  try {
    return (await Notification.requestPermission()) as NotificationPermissionState;
  } catch {
    return 'denied';
  }
}

export function sendNotification(title: string, body?: string): boolean {
  if (!notificationsSupported() || Notification.permission !== 'granted') {
    return false;
  }
  try {
    new Notification(title, { body, icon: '/icon-192.png' });
    return true;
  } catch {
    return false;
  }
}
