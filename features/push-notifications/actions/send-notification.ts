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
        title: 'Pig',
        body: message,
        icon: '/icon-192x192.png',
      })
    );
    return { status: 'ok' };
  } catch (error) {
    console.error('Error sending push notification:', error);
    return { status: 'error' };
  }
}
