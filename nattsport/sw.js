// Nattsport: egen service worker så att ingen annan apps cache lägger sig i.
// Ingen fetch-hanterare: allt (sök, ljud) går direkt till nätet.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
