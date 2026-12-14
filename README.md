# 实验二 · React 项目实战与 Zustand 状态管理

这个资料包包含两个 Vite 6 起始项目、实验步骤与报告底稿。应用功能按指导书手写，报告中的运行截图、个人观察、链接及评分自查由实际实验补齐。

| 路径 | 用途 |
| --- | --- |
| `lab2-tic/` | 任务 1 井字棋起始项目。可把任务 2、3 的练习作为独立页面或组件放在此项目中。 |
| `lab2-blog/` | 任务 4、5 博客起始项目，已配置 Zustand 5、TanStack Query 5 和 json-server。 |
| `实验步骤与验收.md` | 按任务组织的手写顺序、故障复现方法和截图清单。 |
| `实验报告.md` | 八节报告底稿，含项目规划与必答、选答的概念参考。 |
| `lab2-blog/ai-review.md` | 任务 6 的五项审查底稿。 |
| `任务6审查样例.jsx` | 单独用于审查的 AI 样例，包含故意保留的缺陷。 |

## 在 Windows 上运行

在解压目录打开 PowerShell，确认 `node --version` 和 `pnpm --version` 可用。此包已用 Node 24 和 pnpm 11 验证。两个项目分别安装依赖，交替运行时先用 Ctrl+C 结束 5173 端口上的进程。

```powershell
cd lab2-tic
pnpm install --frozen-lockfile
pnpm run dev
```

在另一个 PowerShell 窗口进入解压目录，运行博客。

```powershell
cd lab2-blog
pnpm install --frozen-lockfile
pnpm run dev
```

本地 mock 后台在单独的终端运行。从解压目录进入 `lab2-blog` 后执行 `pnpm run dev:api`，访问 [http://127.0.0.1:3000/posts](http://127.0.0.1:3000/posts)。命令锁定 json-server 0.17.4，以使用指导书的 `--delay 500` 参数。运行服务端实验时，新增等写操作会修改 `db.json`。可在测试前备份初始文件。

写完博客后，在 `lab2-blog` 执行 `pnpm run lint`、`pnpm run build` 和 `pnpm run preview`。确认预览后上传 `dist/`，把 HTTPS 部署链接和公开仓库链接写入报告。静态托管的在线验收以主页能打开为准，服务端部分用本地实际截图佐证。不要提交 `node_modules`、账号信息或令牌。 [Vite 6 构建与部署](https://v6.vite.dev/guide/static-deploy.html)
