'use server';

import { db } from '@/lib/db/db';
import { pushSubscription } from '@schema';
import { eq } from 'drizzle-orm';
import { webpush } from '../webpush';

export async function sendNotificationToUser(userId: string, message: string) {
  try {
    const subscriptions = await db
      .select()
      .from(pushSubscription)
      .where(eq(pushSubscription.userId, userId));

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
    console.log('Can not send notification to user', error);
    return { status: 'error' };
  }
}
