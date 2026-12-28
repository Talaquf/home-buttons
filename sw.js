// Retired: the app moved to https://home.mohsenovic.com/. This worker removes the old
// offline copy, unregisters itself and sends open windows to the new address.
// Other apps share talaquf.github.io, so only this app's own cache is deleted.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  await caches.delete("home-app");
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: "window" })) c.navigate("https://home.mohsenovic.com/").catch(() => {});
})()));
