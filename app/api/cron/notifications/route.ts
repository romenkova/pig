import { NextResponse } from 'next/server';
import { db } from '@/lib/db/db';
import { pushSubscription } from '@schema';
import { sendToSubscriptions } from '@/features/_experimental-push-notifications/send-to-subscriptions';

export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization');

  if (!process.env.CRON_SECRET)
    throw Error('Cron secret is not set on the server');

  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const shouldNotify = await checkIfShouldNotify();

    if (!shouldNotify) {
      return NextResponse.json({ status: 'skipped' });
    }

    const subscriptions = await db.select().from(pushSubscription);

    const results = await sendToSubscriptions(subscriptions, {
      title: 'Pig',
      body: 'Your scheduled notification',
    });

    return NextResponse.json({ status: 'ok', sent: results.length });
  } catch (error) {
    console.error('Cron notification error:', error);
    return NextResponse.json({ status: 'error' }, { status: 500 });
  }
}

async function checkIfShouldNotify(): Promise<boolean> {
  // TODO: Add  date/condition logic here
  return true;
}
