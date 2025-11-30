'use client';

import { urlBase64ToUint8Array } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { Button, Card, Input } from '@/ui/primitives';
import { subscribeUser } from './actions/subscribe';
import { unsubscribeUser } from './actions/unsubscribe';
import { sendNotification } from './actions/send-notification';
import { useIsSupported } from './hooks/use-is-supported';
import { registerServiceWorker } from './register-service-worker';

export function PushNotificationManager() {
  const isSupported = useIsSupported();
  const [subscription, setSubscription] = useState<PushSubscription | null>(
    null
  );
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isSupported) {
      setIsLoading(false);
      return;
    }

    (async () => {
      try {
        const sub = await registerServiceWorker();
        if (sub) setSubscription(sub);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [isSupported]);

  async function subscribeToPush() {
    setIsLoading(true);
    try {
      const registration = await navigator.serviceWorker.ready;
      const sub = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(
          process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!
        ),
      });
      setSubscription(sub);
      const serializedSub = JSON.parse(JSON.stringify(sub));
      await subscribeUser(serializedSub);
    } finally {
      setIsLoading(false);
    }
  }

  async function unsubscribeFromPush() {
    if (!subscription) return;
    setIsLoading(true);
    try {
      const endpoint = subscription.endpoint;
      await subscription.unsubscribe();
      setSubscription(null);
      await unsubscribeUser(endpoint);
    } finally {
      setIsLoading(false);
    }
  }

  async function sendTestNotification() {
    if (!subscription) {
      console.log('No subscription available');
      return;
    }
    setIsLoading(true);
    const serializedSub = JSON.parse(JSON.stringify(subscription));
    try {
      const result = await sendNotification(message, serializedSub);
      console.log('Notification result:', result);
    } catch (error) {
      console.error('Failed to send notification:', error);
    } finally {
      setIsLoading(false);
      setMessage('');
    }
  }

  if (isLoading) return null;

  if (!isSupported)
    return <p>Push notifications are not supported in this browser.</p>;

  return (
    <Card className="flex flex-col gap-4 max-w-sm" title="Push Notifications">
      {subscription ? (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">
            You are subscribed to push notifications.
          </p>
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Enter notification message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <Button
              onClick={sendTestNotification}
              disabled={isLoading || !message}
            >
              Send Test
            </Button>
          </div>
          <Button onClick={unsubscribeFromPush} disabled={isLoading}>
            Unsubscribe
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">
            You are not subscribed to push notifications.
          </p>
          <Button
            variant="ghost"
            onClick={subscribeToPush}
            disabled={isLoading}
          >
            Subscribe
          </Button>
        </div>
      )}
    </Card>
  );
}
