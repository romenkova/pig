'use server';

import { db } from '@/lib/db/db';
import { pushSubscription } from '@schema';

import { sendToSubscriptions } from '../send-to-subscriptions';

export async function sendNotificationToAll(message: string) {
  try {
    const subscriptions = await db.select().from(pushSubscription);

    const results = await sendToSubscriptions(subscriptions, {
      title: 'Pig',
      body: message,
    });

    return { status: 'ok', data: results };
  } catch (error) {
    console.error('Can not send notification to all', error);
    return { status: 'error' };
  }
}
