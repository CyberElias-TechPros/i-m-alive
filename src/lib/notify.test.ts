import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  notificationsSupported,
  currentPermission,
  sendNotification,
  requestPermission,
  type NotificationPermissionState,
} from './notify';

class FakeNotification {
  static permission: NotificationPermissionState = 'granted';
  static requestPermission = vi.fn(async () => 'granted' as NotificationPermissionState);
  constructor(_title: string, _opts?: unknown) {}
}

function install() {
  (globalThis as Record<string, unknown>).Notification = FakeNotification;
}
function uninstall() {
  delete (globalThis as Record<string, unknown>).Notification;
}

describe('notify', () => {
  beforeEach(() => {
    install();
    FakeNotification.permission = 'granted';
    FakeNotification.requestPermission.mockClear();
  });

  it('detects support and granted permission', () => {
    expect(notificationsSupported()).toBe(true);
    expect(currentPermission()).toBe('granted');
  });

  it('sends a notification when granted', () => {
    let constructed = false;
    const Original = FakeNotification;
    (globalThis as Record<string, unknown>).Notification = class extends Original {
      constructor(title: string, opts?: unknown) {
        super(title, opts);
        constructed = true;
      }
    };
    expect(sendNotification('Hi', 'body')).toBe(true);
    expect(constructed).toBe(true);
  });

  it('does not send when denied', () => {
    FakeNotification.permission = 'denied';
    expect(sendNotification('Hi')).toBe(false);
  });

  it('requests permission', async () => {
    const p = await requestPermission();
    expect(p).toBe('granted');
    expect(FakeNotification.requestPermission).toHaveBeenCalled();
  });

  it('reports unsupported when Notification is absent', () => {
    uninstall();
    expect(notificationsSupported()).toBe(false);
    expect(currentPermission()).toBe('unsupported');
    expect(sendNotification('x')).toBe(false);
  });
});
