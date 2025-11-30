export async function registerServiceWorker() {
  try {
    const registration = await navigator.serviceWorker.register('/sw.js', {
      scope: '/',
      updateViaCache: 'none',
    });
    const sub = await registration.pushManager.getSubscription();
    return sub;
  } catch (error) {
    console.error('Service worker registration failed:', error);
    return null;
  }
}
