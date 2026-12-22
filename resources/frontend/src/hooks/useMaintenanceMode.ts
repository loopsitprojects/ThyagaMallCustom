'use client';

import { useSyncExternalStore } from 'react';
import { api, MAINTENANCE_EVENT } from '@/services/api';
import { MaintenanceMode } from '@/types';

const OPEN: MaintenanceMode = { enabled: false, message: null };
const STORAGE_KEY = 'thyaga_maintenance';

// One shared status per page load, so every component agrees on whether the store is closed.
let current: MaintenanceMode = OPEN;
let started = false;
const listeners = new Set<() => void>();

function publish(next: MaintenanceMode) {
  if (next.enabled === current.enabled && next.message === current.message) return;
  current = next;
  try {
    if (next.enabled) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Storage can be unavailable (private mode); the status still applies to this page.
  }
  listeners.forEach((listener) => listener());
}

/** Asks the server whether the store is closed; keeps the last known status if the request fails. */
export function refreshMaintenanceMode(): Promise<MaintenanceMode> {
  return api
    .getMaintenanceMode()
    .then((res) => {
      if (res.success) publish({ ...OPEN, ...res.data });
      return current;
    })
    .catch(() => current);
}

/** Lets the admin page update the status straight after saving it. */
export function setMaintenanceMode(next: MaintenanceMode) {
  publish(next);
}

function start() {
  if (started || typeof window === 'undefined') return;
  started = true;

  // Remembered from the last visit, so a closed store doesn't flash before the check returns.
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && saved.enabled === true) current = { ...OPEN, ...saved };
  } catch {
    // Ignore a damaged saved value.
  }

  // Any storefront request refused for maintenance closes the store straight away.
  window.addEventListener(MAINTENANCE_EVENT, () => {
    publish({ ...current, enabled: true });
    void refreshMaintenanceMode();
  });

  void refreshMaintenanceMode();
}

function subscribe(listener: () => void) {
  start();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Whether Admin → Maintenance Mode has closed the store (open until known, unless the last visit saw it closed). */
export function useMaintenanceMode(): MaintenanceMode {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => OPEN,
  );
}
