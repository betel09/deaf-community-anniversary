
self.addEventListener("push", (event) => {
  let data = {};

  if (event.data) {
    try {
      data = event.data.json();
    } catch {
      data = {
        title: "Deaf Community Celebration",
        body: event.data.text(),
      };
    }
  }

  const title =
    data.title || "Deaf Community Celebration";

  const options = {
    body: data.body || "Our special celebration is tomorrow!",
    icon: "/church-logo.webp",
    badge: "/church-logo.webp",
    vibrate: [200, 100, 200, 100, 300],
    data: {
      url: data.url || "/",
    },
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const url = event.notification.data?.url || "/";

  event.waitUntil(
    clients.matchAll({
      type: "window",
      includeUncontrolled: true,
    }).then((windowClients) => {
      for (const client of windowClients) {
        if ("focus" in client) {
          client.navigate(url);
          return client.focus();
        }
      }

      return clients.openWindow(url);
    })
  );
});
