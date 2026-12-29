// '받은 특송' 앱의 알림: 특송이 오면 띄우고, 누르면 받은 특송 목록을 연다 (자료를 저장하지 않음)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data.json().data || {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || '특송이 왔습니다', {
    body: d.body || '받은 특송 목록을 확인해 주세요.', icon: 'icon-song-192.png', tag: d.tag || 'song', renotify: true, data: { url: d.url || '' }
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const list = new URL('song-list.html', self.location).href;
  const url = (e.notification.data || {}).url || '';
  e.waitUntil(clients.openWindow(url.startsWith(list) ? url : list));
});
