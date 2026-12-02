# CodeGrowth 云端独立部署包

这是一个完整 Node.js 网页应用，前端静态资源和模型 API 代理由同一个服务提供，不依赖本机隧道。

## Render 部署（推荐）

1. 将本目录上传到 GitHub 仓库。
2. 在 Render 新建 Blueprint，选择该仓库。
3. Render 会读取 `render.yaml`。
4. 在环境变量中填写 `DEEPSEEK_API_KEY`。
5. 部署完成后会得到固定的 `https://...onrender.com` 地址。

## Railway 部署

1. 将目录上传到 GitHub。
2. 在 Railway 新建项目并连接仓库。
3. 添加环境变量：
   - `DEEPSEEK_API_KEY`
   - `DEEPSEEK_BASE_URL=https://api.deepseek.com`
   - `DEEPSEEK_MODEL=deepseek-flash`
   - `DEEPSEEK_REASONING_EFFORT=low`
4. Railway 会使用 `railway.json` 启动 `node server.mjs`。

## Docker / 云服务器

```bash
docker build -t codegrowth .
docker run -p 10000:10000 -e DEEPSEEK_API_KEY=你的密钥 codegrowth
```

## 说明

- API Key 必须在云平台环境变量中设置，不要写入前端或提交到仓库。
- 服务会监听平台提供的 `PORT`，本地默认 `4173`。
- 健康检查：`/api/health`
- 公开部署没有登录鉴权；任何访问者都可以调用模型，请自行控制链接和额度。
