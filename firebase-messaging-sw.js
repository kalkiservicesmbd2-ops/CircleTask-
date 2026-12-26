importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyC1aSENaEgzarC2UfdzLC33fh3B1690J8Y",
  authDomain: "task-f64e0.firebaseapp.com",
  projectId: "task-f64e0",
  storageBucket: "task-f64e0.firebasestorage.app",
  messagingSenderId: "248132199959",
  appId: "1:248132199959:web:e01c91f7a71be399f49e52"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title =
    payload.notification?.title ||
    payload.data?.title ||
    "CircleTasks Alert";

  const options = {
    body:
      payload.notification?.body ||
      payload.data?.body ||
      "Aapke liye ek naya update hai!",
    icon: payload.data?.icon || "https://cdn-icons-png.flaticon.com/512/906/906334.png",
    data: payload.data || {}
  };

  // Agar server sirf data payload bhej raha hai toh showNotification zaroori hai
  if (!payload.notification) {
    return self.registration.showNotification(title, options);
  }
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification?.data?.url || "/";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          client.focus();
          if ("navigate" in client && targetUrl) {
            return client.navigate(targetUrl);
          }
          return;
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
