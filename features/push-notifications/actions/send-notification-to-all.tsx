'use server';

import { db } from '@/lib/db/db';
import { pushSubscription } from '@schema';
import { webpush } from '../webpush';

export async function sendNotificationToAll(message: string) {
  try {
    const subscriptions = await db.select().from(pushSubscription);

    const results = await Promise.allSettled(
      subscriptions.map((sub) =>
        webpush.sendNotification(
          {
            endpoint: sub.endpoint,
            keys: {
              p256dh: sub.p256dh,
              auth: sub.auth,
            },
          },
          JSON.stringify({
            title: 'Pig',
            body: message,
            icon: '/icon-192x192.png',
          })
        )
      )
    );

    return { status: 'ok', data: results };
  } catch (error) {
    console.log('Can not send notification to all', error);
    return { status: 'error' };
  }
}
