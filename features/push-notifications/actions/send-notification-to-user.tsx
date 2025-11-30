'use server';

import { db } from '@/lib/db/db';
import { pushSubscription } from '@schema';
import { eq } from 'drizzle-orm';

import { sendToSubscriptions } from '../send-to-subscriptions';

export async function sendNotificationToUser(userId: string, message: string) {
  try {
    const subscriptions = await db
      .select()
      .from(pushSubscription)
      .where(eq(pushSubscription.userId, userId));

    const results = await sendToSubscriptions(subscriptions, {
      title: 'Pig',
      body: message,
    });

    return { status: 'ok', data: results };
  } catch (error) {
    console.error(`Can not send notification to user: ${userId}`, error);
    return { status: 'error' };
  }
}
