import { getWebPush } from './webpush';

type Subscription = {
  endpoint: string;
  p256dh: string;
  auth: string;
};

type NotificationPayload = {
  title: string;
  body: string;
  icon?: string;
};

export async function sendToSubscriptions(
  subscriptions: Subscription[],
  payload: NotificationPayload
) {
  return Promise.allSettled(
    subscriptions.map((sub) =>
      getWebPush().sendNotification(
        {
          endpoint: sub.endpoint,
          keys: {
            p256dh: sub.p256dh,
            auth: sub.auth,
          },
        },
        JSON.stringify({
          icon: '/icon-192x192.png',
          ...payload,
        })
      )
    )
  );
}
