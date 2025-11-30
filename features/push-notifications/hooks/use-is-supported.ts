import { useSyncExternalStore } from 'react';

function getIsSupported() {
  return 'serviceWorker' in navigator && 'PushManager' in window;
}

function subscribe() {
  return () => {};
}

export function useIsSupported() {
  return useSyncExternalStore(subscribe, getIsSupported, () => false);
}
