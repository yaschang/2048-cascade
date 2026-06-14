// 最小限のPWA認識用サービスワーカー
self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  // 現状は常にネットワークから最新を読み込む（GAS連携のバグ防止のため）
});
```

### 3. 本体コードの `<head>` に2行だけリンクを貼る
これだけは既存のHTML（`2048_cascade.html`）の `<head>` の中に追加してね。

```html
<link rel="manifest" href="manifest.json">
<script>
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js');
  }
</script>