'use server';

import webpush from 'web-push';
import { db } from '@/lib/db/db';
import { pushSubscription } from '@schema';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { eq } from 'drizzle-orm';

webpush.setVapidDetails(
  'mailto:rita.romenkova@gmail.com',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
);

interface SubscriptionInput {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
}

export async function subscribeUser(sub: SubscriptionInput) {
  const userId = await getServerUID();

  await db
    .insert(pushSubscription)
    .values({
      userId,
      endpoint: sub.endpoint,
      p256dh: sub.keys.p256dh,
      auth: sub.keys.auth,
    })
    .onConflictDoUpdate({
      target: pushSubscription.endpoint,
      set: {
        p256dh: sub.keys.p256dh,
        auth: sub.keys.auth,
      },
    });

  return { success: true };
}

export async function unsubscribeUser(endpoint: string) {
  await getServerUID();

  await db
    .delete(pushSubscription)
    .where(eq(pushSubscription.endpoint, endpoint));

  return { success: true };
}

export async function sendNotification(
  message: string,

  sub: SubscriptionInput
) {
  if (!sub) {
    throw new Error('No subscription available');
  }

  try {
    await webpush.sendNotification(
      sub,
      JSON.stringify({
        title: 'Pig',
        body: message,

        icon: '/icon-192x192.png',
      })
    );
    return { success: true };
  } catch (error) {
    console.error('Error sending push notification:', error);
    return { success: false, error: 'Failed to send notification' };
  }
}

// Send notification to a specific user (call from server)
export async function sendNotificationToUser(userId: string, message: string) {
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

  return { success: true, results };
}

// Send notification to all users (call from server)
export async function sendNotificationToAll(message: string) {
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

  return { success: true, results };
}
