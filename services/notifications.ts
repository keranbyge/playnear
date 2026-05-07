import { getToken, onMessage } from "firebase/messaging";
import { getFirebaseMessaging } from "@/firebase/config";

export async function requestPushNotifications() {
  const messaging = await getFirebaseMessaging();
  if (!messaging || !process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY) return null;
  const permission = await Notification.requestPermission();
  if (permission !== "granted") return null;
  return getToken(messaging, { vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY });
}

export async function listenForForegroundNotifications(onNext: (payload: unknown) => void) {
  const messaging = await getFirebaseMessaging();
  if (!messaging) return () => undefined;
  return onMessage(messaging, onNext);
}
