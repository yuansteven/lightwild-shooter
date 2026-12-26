# 微光枪战在线版

游戏页面和 WebSocket 房间服务器由同一个 Node.js 服务提供，不依赖图片、音频、素材站或第三方接口。

## Docker 部署

```bash
docker build -t lightwild-shooter .
docker run -p 8080:8080 lightwild-shooter
```

把服务器部署到支持 Docker 的公网主机，手机访问 `http://你的域名或IP:8080`。

## Node.js 部署

```bash
npm install
node server.js
```

两台手机不在同一 Wi-Fi 时，必须能访问公网服务器。可以不依赖 CDN 和外部素材，但在线对打本身需要互联网连接。
