import webpush from 'web-push';

let isInitialized = false;

function getWebPush() {
  if (!isInitialized) {
    const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
    const privateKey = process.env.VAPID_PRIVATE_KEY;

    if (!publicKey || !privateKey) {
      throw new Error(
        'VAPID keys are not set. Please set NEXT_PUBLIC_VAPID_PUBLIC_KEY and VAPID_PRIVATE_KEY environment variables.'
      );
    }

    webpush.setVapidDetails(
      'mailto:rita.romenkova@gmail.com', // TODO: change to env var after testing
      publicKey,
      privateKey
    );
    isInitialized = true;
  }
  return webpush;
}

export { getWebPush };
