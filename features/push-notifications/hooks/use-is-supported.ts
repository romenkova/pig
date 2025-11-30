import { useSyncExternalStore } from 'react';

function getIsSupported() {
  return !!navigator.serviceWorker && !!window.PushManager;
}

function subscribe() {
  return () => {};
}

export function useIsSupported() {
  return useSyncExternalStore(subscribe, getIsSupported, () => false);
}
