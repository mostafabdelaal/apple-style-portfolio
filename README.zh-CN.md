# Mostafa Abdelaal | 个人作品集

[English](README.md) | [简体中文](README.zh-CN.md)

使用 Astro 和 Tailwind CSS 构建的个人作品集。

## 技术栈

- Astro（静态输出）
- TypeScript
- Tailwind CSS
- Geist 和 Geist Mono 字体

## 本地开发

Astro 5.18 支持 Node.js 18.20.8、20.3.0 至 20.x，或 22 及更高版本。建议使用 Node.js 22 或更高版本。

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
