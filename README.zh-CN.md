# Hermes 通往奥林匹亚 — 全成就解锁指南

Hermes Agent 全成就解锁指南：从铜牌到奥林匹亚的速通攻略。

🔗 **线上地址:** [hermes.any-ape.com](https://hermes.any-ape.com)

## 功能特性

- **成就总览** — 全部 57+ 成就一览，按等级（铜→银→金→钻→奥林匹亚）分类
- **我的进度** — 连接本地 Hermes Dashboard，实时查看解锁状态和进度
- **速通指南** — 高效刷成就的推荐路线
- **多语言** — 支持中文、English、日本語、한국어、繁體中文
- **多主题** — 8 种配色方案切换
- **3D 奖杯** — Three.js 渲染的金属奖杯模型（支持拖拽旋转）

## 页面导航

| 页面 | 说明 |
|------|------|
| `/` | 首页总览，8 大分类入口 |
| `/my-progress` | 连接 Dashboard 查看个人进度 |
| `/speedrun` | 速通攻略 |
| `/agent-autonomy` | Agent 自治成就详情 |
| `/debugging` | 调试混沌成就详情 |
| `/vibe-coding` | 氛围编程成就详情 |
| `/hermes-native` | Hermes 原生成就详情 |
| `/research` | 研究/Web 成就详情 |
| `/tool-mastery` | 工具精通成就详情 |
| `/model-lore` | 模型传说成就详情 |
| `/lifestyle` | 生活方式成就详情 |

## 快速开始

```bash
git clone https://github.com/anyone-developer/hermes-to-olympian.git
cd hermes-to-olympian
npm install
npm run dev
```

打开 http://localhost:3010

## 连接 Dashboard

"我的进度"页面支持两种连接方式：

### 方式一：同服务器部署

将本项目与 Hermes Dashboard 部署在同一台服务器。服务端 API Route 代理请求到本地 Dashboard，无需暴露到公网。

```bash
# 启动 Dashboard
hermes dashboard

# 启动网站（同一台机器）
npm run dev
```

### 方式二：公网隧道

通过 ngrok / Cloudflare Tunnel 将 Dashboard 暴露到公网，浏览器直接连接。

```bash
# 启动 Dashboard（绑定 0.0.0.0）
hermes dashboard --insecure --host 0.0.0.0

# 创建隧道
ngrok http 9119
# 或
cloudflared tunnel --url http://localhost:9119
```

在页面输入框填入隧道 URL 即可。

> ⚠ 暴露 Dashboard 到公网存在安全风险，建议配合 ngrok Basic Auth 使用。

## 技术栈

- **Next.js 16** — App Router + 静态导出
- **React 19** + **TypeScript**
- **Three.js** + **@react-three/fiber** — 3D 奖杯模型
- **Tailwind CSS 4** — 样式
- **Vercel** — 托管 + Analytics

## 部署

```bash
vercel deploy --prod --yes
```

项目使用 `output: "export"` 静态导出，支持部署到任何静态托管平台。

## 许可

MIT
