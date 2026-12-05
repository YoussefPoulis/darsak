// Darsak service worker: shows lesson reminders and other notifications, even when the site is closed.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: "درسك · Darsak", body: e.data ? e.data.text() : "" }; }
  const title = d.title || "درسك · Darsak";
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || "",
    icon: "icon-192.png",
    badge: "badge.png",
    tag: d.tag || undefined,
    renotify: !!d.tag,
    dir: d.lang === "en" ? "ltr" : "rtl",
    lang: d.lang || "ar",
    data: { url: d.url || "./#bookings" },
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./#bookings", self.registration.scope).href;
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of all) {
      if (c.url.startsWith(self.registration.scope)) { await c.focus(); try { await c.navigate(url); } catch (_) {} return; }
    }
    await self.clients.openWindow(url);
  })());
});
