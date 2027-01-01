self.addEventListener("push", function (event) {
  let data = { title: "Giredhi", body: "Je hebt een nieuwe melding." };
  try {
    data = event.data ? event.data.json() : data;
  } catch {}

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: "/favicon.ico",
      badge: "/favicon.ico",
    })
  );
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  event.waitUntil(clients.openWindow("/"));
});
