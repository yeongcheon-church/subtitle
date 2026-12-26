// 새 자막 알림을 띄우고, 누르면 받은 목록을 연다 (자료를 저장하지 않음)
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data.json().data || {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || '받은 자막', {
    body: d.body || '새 자막이 있습니다.', icon: 'icon-list-192.png', tag: d.tag || 'sermon', renotify: true
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    const open = list.find((c) => new URL(c.url).pathname.endsWith('/list.html'));
    return open ? open.focus() : clients.openWindow('list.html');
  }));
});
