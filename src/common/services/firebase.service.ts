import { initializeApp, cert } from 'firebase-admin/app';
import { getMessaging } from 'firebase-admin/messaging';
import path from 'path';

const serviceAccount = require(path.join(__dirname, '../../../cafe-ebcf5-firebase-adminsdk-fbsvc-bcc3b53cf2.json'));

const app = initializeApp({
  credential: cert(serviceAccount)
});

export const messaging = getMessaging(app);

export const sendPushNotification = async (
  fcmToken: string,
  title: string,
  body: string,
  data?: Record<string, string>
): Promise<void> => {
  try {
    const message = {
      notification: {
        title,
        body,
      },
      data: data || {},
      token: fcmToken,
    };
    const response = await messaging.send(message);
    console.log("Successfully sent push notification:", response);
  } catch (error) {
    console.error("Error sending push notification:", error);
  }
};

export const sendMulticastNotification = async (
  tokens: string[],
  title: string,
  body: string,
  data?: Record<string, string>
): Promise<void> => {
  if (tokens.length === 0) return;
  try {
    const message = {
      notification: {
        title,
        body,
      },
      data: data || {},
      tokens,
    };
    const response = await messaging.sendEachForMulticast(message);
    console.log(`Successfully sent multicast notification. Success: ${response.successCount}, Failed: ${response.failureCount}`);
  } catch (error) {
    console.error("Error sending multicast notification:", error);
  }
};
