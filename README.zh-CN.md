# Mostafa Abdelaal | 个人作品集

[English](README.md) | [简体中文](README.zh-CN.md)

使用 Astro 和 Tailwind CSS 构建的个人作品集。

## 技术栈

- Astro（静态输出）
- TypeScript
- Tailwind CSS
- Geist 和 Geist Mono 字体

## 本地开发

使用 Node.js 22.12 或更高版本。

```bash
git clone https://github.com/mostafabdelaal/apple-style-portfolio.git
cd apple-style-portfolio
npm ci
npm run dev
```

开发服务器地址：`http://localhost:4321`。

## 生产构建

```bash
npm run check
npm run build
npm run preview
```

Astro 会将静态网站生成到 `dist/` 目录。

## 部署到 Vercel

1. 将仓库推送到 GitHub。
2. 在 Vercel 中选择 **Add New Project**，然后导入 `mostafabdelaal/apple-style-portfolio`。
3. 保留 Astro 自动识别的配置。构建命令为 `npm run build`，输出目录为 `dist`。
4. 部署后，Vercel 会提供网站地址。之后推送到生产分支时会自动重新构建；其他分支和拉取请求会生成预览部署。

项目不需要环境变量或服务端适配器。

## 自定义域名

在 Vercel 项目的 **Settings > Domains** 中添加域名，然后按照页面显示的记录，在域名服务商处配置 DNS。

## 说明

- **项目**数据位于 `src/data/project.ts`。每个项目都有一张卡片和一个页面：`/projects/<slug>`。
- **分享图片**位于 `public/og/`（1200 × 630），每个项目一张，另有 `home.png`。新增或重命名项目时，需要添加以其 slug 命名的新图片。
- **安全设置**分为两部分：Astro 为每个页面写入内容安全策略（`astro.config.mjs`），`vercel.json` 设置响应头。来自其他网站的脚本、字体或嵌入内容，在加入策略之前都会被阻止。预览部署上的 Vercel 工具栏也会因此被阻止。
