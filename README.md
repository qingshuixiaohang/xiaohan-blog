# Xiaohan Blog

这是一个基于 [Astro Theme Pure](https://github.com/cworld1/astro-theme-pure) 的中文个人博客首页示例，保留 Pure 的 Apache-2.0 许可证与页脚署名。内容是本地排版示例，项目链接指向公开的 `clip-agent` 和 `kuros` 仓库，站点没有写入个人账号凭据、私密笔记或自动化服务。

## 本地运行

需要 Node.js 20+、Bun 1.5+ 或等效的包管理器。

```sh
bun install --frozen-lockfile
bun run build
bun run dev -- --host 127.0.0.1 --port 4323
```

打开 <http://127.0.0.1:4323/>。也可以运行仓库外层的 `start-pure.cmd` 使用已经构建的 `dist` 目录。`dist/`、`.astro/` 和 `node_modules/` 均被 `.gitignore` 排除。

## 内容配置

- `src/site.config.ts` 控制站点语言、导航、页脚和 Pure 集成配置。
- `src/profile.ts` 控制首页名片、项目链接和笔记。
- `src/content/blog/` 保存文章 Markdown。
- `src/pages/index.astro` 是首页布局，`src/components/home/ProjectArt.astro` 是原创项目插画。

首页的站内终端只接受 `help`、`about`、`projects`、`posts`、`clear` 五个固定命令，输出来自公开首页配置。它不会执行系统命令、JavaScript 或网络请求。主题切换使用 Pure 原有的 localStorage 偏好，并在支持时增加点击位置扩散效果，`prefers-reduced-motion` 会禁用动效。

## 许可证与上游说明

本项目的上游主题来自 `cworld1/astro-theme-pure`，本地快照基于 Pure 4.1.6。上游许可证全文保存在 [`LICENSE`](./LICENSE)，为 Apache License 2.0。`astro-pure` 包同样是 Apache-2.0。首页新增和调整的个人示例内容、原创 SVG 头像及项目插画由本地项目维护。Astro、依赖包和其他上游组件继续遵循各自许可证。

本地验证记录包括 `astro build` 和 `astro check`。部署平台、云函数、评论服务和外部写入功能未启用。
