// 새 자막 알림을 띄우고, 누르면 받은 목록을 연다 (자료를 저장하지 않음)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data.json().data || {}; } catch (x) {}
  const song = !!d.url;   // 특송 알림에만 다른 그림
  e.waitUntil(self.registration.showNotification(d.title || '받은 자막', {
    body: d.body || '새 자막이 있습니다.', icon: song ? 'icon-song-192.png' : 'icon-list-192.png', tag: d.tag || 'sermon', renotify: true, data: { url: d.url || '' }
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = (e.notification.data || {}).url || '';
  if (url.startsWith(new URL('song-list.html', self.location).href)) {   // 특송 알림은 특송 받은 목록을 연다
    e.waitUntil(clients.openWindow(url));
    return;
  }
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    const open = list.find((c) => new URL(c.url).pathname.endsWith('/list.html'));
    return open ? open.focus() : clients.openWindow('list.html');
  }));
});
