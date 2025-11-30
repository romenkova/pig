'use server';

import { SubscriptionInput } from '../types';
import { getWebPush } from '../webpush';

export async function sendNotification(
  message: string,
  sub: SubscriptionInput
) {
  try {
    if (!sub) {
      throw new Error('No subscription available');
    }
    await getWebPush().sendNotification(
      sub,
      JSON.stringify({
        title: 'Pig', // TODO: move to args, or env var
        body: message,
        icon: '/icon-192x192.png', // TODO: move to args
      })
    );
    return { status: 'ok' };
  } catch (error) {
    console.error('Error sending push notification:', error);
    return { status: 'error' };
  }
}
