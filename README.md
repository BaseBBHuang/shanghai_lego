# BRICK WORLD · 上海乐高乐园积木世界

一个使用 **Three.js + TypeScript + Vite** 构建的交互式三维积木乐园。以上海乐高乐园的布局和建筑为参考，用代码搭建园区、街道、水景和游乐设施，支持全景探索与第三人称小人游园。

**AGPL-3.0-only** · 纯前端 · 桌面与触屏操作

![乐园全景与探索界面](docs/screenshots/overview.jpg)

## 可以体验什么

- **探索园区**：大门、积木街道、酒店、创想世界、湖畔广场、海岸警卫学院、城堡、幻影忍者、悟空小侠等主题区域。
- **控制小人游园**：步行、跑步、环顾、缩放，沿道路和桥梁探索；提供基础地面检测与建筑碰撞。
- **观察动态场景**：行走的游客、车辆、游船和游乐设施动画。
- **切换地标视角**：点击景点列表或使用 `?view=` 参数定位，查看园区参考地图。
- **桌面与移动端适配**：鼠标、键盘和触屏方向键；静态网格合并、实例化、阴影缓存和分阶段加载。

这是一个持续迭代的非官方视觉复刻项目，不是测绘模型或园区官方导航。

## 截图展示

以下图片均由本项目实际运行界面截取，保留原有界面与操作控件。

| 乐园大门与积木街道 | 海岸警卫学院 |
| --- | --- |
| ![乐园大门](docs/screenshots/entrance.jpg) | ![海岸警卫学院的水湾、码头和训练设施](docs/screenshots/coast-guard.jpg) |
| 飞龙城堡 | 第三人称小人游园 |
| ![飞龙城堡与过山车](docs/screenshots/castle.jpg) | ![控制积木小人探索园区](docs/screenshots/character.jpg) |

<details>
<summary>查看手机端游园界面</summary>

<p align="center">
  <img src="docs/screenshots/mobile.jpg" alt="手机端方向键与跑步控制" width="300" />
</p>

</details>

## 本地运行

### 环境要求

- **Node.js 22.12 或更高版本**，推荐 **Node.js 24 LTS**（仓库提供 `.nvmrc`）。
- Node.js 自带的 **npm**。
- 支持 **WebGL 2** 的现代浏览器，建议启用硬件加速。

应用不需要后端、数据库、API Key 或 `.env` 配置。日常运行所需字体与地图已放在 `public/` 中；首次安装依赖需要联网。

### 安装与启动

```bash
git clone https://github.com/BaseBBHuang/shanghai_lego.git
cd shanghai_lego

# 如果使用 nvm，可先执行 nvm install && nvm use
npm ci
npm run dev -- --port 5175 --strictPort
```

打开 [http://localhost:5175/](http://localhost:5175/)。默认进入城市火车站广场；想从整个乐园开始，可打开 [全景视角](http://localhost:5175/?view=overview)。

如果本机的 `localhost` 解析异常，可将地址换成 `http://127.0.0.1:5175/`。端口被占用时，停止占用它的开发服务或换用其他端口，并同步调整后续命令的 `TEST_URL`。

| 场景 | 本地地址 |
| --- | --- |
| 整体鸟瞰 | [/?view=overview](http://localhost:5175/?view=overview) |
| 乐园大门 | [/?view=entrance](http://localhost:5175/?view=entrance) |
| 乐高乐园酒店 | [/?view=hotel](http://localhost:5175/?view=hotel) |
| 创想世界 | [/?view=creative](http://localhost:5175/?view=creative) |
| 海岸警卫学院 | [/?view=coast](http://localhost:5175/?view=coast) |
| 飞龙城堡 | [/?view=kingdom-castle](http://localhost:5175/?view=kingdom-castle) |
| 幻影忍者 | [/?view=ninjago](http://localhost:5175/?view=ninjago) |
| 悟空小侠 | [/?view=monkie-kid](http://localhost:5175/?view=monkie-kid) |

`dev` 和 `preview` 脚本默认监听 `0.0.0.0`，方便同一局域网的手机访问 `http://<电脑局域网 IP>:5175/`。如仅需本机访问，在命令末尾加上 `--host 127.0.0.1`。

### 构建与预览

```bash
npm run build
npm run preview -- --port 4175 --strictPort
```

打开 [http://localhost:4175/](http://localhost:4175/)。`build` 会检查游客路线缓存、执行 TypeScript 类型检查，再将静态站点输出到 `dist/`。

部署时将 `dist/` 作为站点根目录交给静态托管服务即可。`preview` 只用于本地检查构建结果。当前字体、地图使用根路径，建议部署到域名根目录；如部署到 GitHub Pages 等子路径，需要同时调整 Vite `base` 和这些资源路径。

## 操作方式

| 模式 | 桌面端 | 手机 / 平板 |
| --- | --- | --- |
| 全景探索 | 左键拖动旋转，右键拖动平移，滚轮缩放 | 单指旋转，双指平移 / 缩放 |
| 小人游园 | `WASD` / 方向键移动，按住 `Shift` 跑步 | 按住屏幕方向键移动，同时按住跑步键加速 |
| 游园镜头 | 拖动环顾，滚轮调整距离 | 拖动环顾，双指缩放 |
| 返回 / 重置 | `Esc` 返回全景；点击「回到大门」重置小人 | 点击模式切换或「回到大门」 |

点击「乐高小人」或「小人游园」进入游园模式。切换回全景后，小人的位置会保留；打开地图时暂停移动。

## 开发与验证

```bash
# 单元测试
npm test

# 类型检查与生产构建
npm run build
```

浏览器检查需保持开发服务器运行在 `http://localhost:5175/`：

```bash
# 首次运行时安装 Playwright Chromium
npx playwright install chromium

npm run test:browser
npm run test:character
npm run test:loading
npm run test:visitors
```

已有 Chrome 时也可使用 `BROWSER_CHANNEL=chrome npm run test:browser`。`test:map`、`test:mobile-loading` 和 `test:production-loading` 默认使用系统 Chrome；没有 Chrome 时，使用 `BROWSER_CHANNEL=chromium` 指定上面安装的浏览器。生产加载检查需要先构建并在 `4175` 端口启动预览服务。

浏览器脚本支持 `TEST_URL` 覆盖服务地址。上述环境变量写法适用于 macOS / Linux；Windows PowerShell 可先执行 `$env:BROWSER_CHANNEL="chromium"` 或 `$env:TEST_URL="http://localhost:5175"`，再运行对应 npm 命令。

### 更新 README 截图

开发服务器运行时，在另一个终端执行：

```bash
npx playwright install chromium
npm run screenshots

# 或使用本机 Chrome
# BROWSER_CHANNEL=chrome npm run screenshots
```

脚本默认访问 `http://127.0.0.1:5175/`，也支持 `TEST_URL`。它会等待场景与字体加载完成，截取六张真实界面图片并覆盖 `docs/screenshots/` 中的展示图。桌面图片为 `1600 × 1000`，手机图片为 `430 × 932`。场景含实时动画，不同运行的游客与设施位置可能略有差异。

### 修改园区模型

- 建筑和园区模型位于 `src/` 的对应主题模块；公共积木构件见 `src/bricks.ts`。
- 修改影响导航的静态布局后，执行 `npm run prepare:visitors` 更新游客路线缓存，再运行测试和构建。缓存文件 `src/generated/visitor-routes.json` 需要提交。
- 修改界面中文并需更新字体子集时，执行 `npm run prepare:fonts`。此维护命令需要 Python 3 和网络连接；普通安装与构建不需要执行。

### 目录结构

```text
src/
  main.ts                 场景初始化、交互、镜头与地标
  park.ts                 园区模块组装
  bricks.ts               基础积木构件
  entrance.ts             乐园大门
  lego-city.ts            乐高城市与海岸警卫学院
  kingdom*.ts             城堡与游乐设施
  character-*.ts          小人输入、移动与镜头
  park-navigation.ts      地面与碰撞检测
  park-visitors.ts        游客动画
  generated/              游客路线缓存
public/                   字体、地图与图标
scripts/                  路线 / 字体维护、截图工具
tests/                    单元测试与浏览器检查
docs/                     技术说明与截图
```

更多实现说明：[小人游园](docs/character-mode.md) · [游客系统](docs/visitors.md) · [渲染性能](docs/rendering-performance.md) · [移动端加载](docs/mobile-loading.md)。

欢迎通过 Issue 提交问题，或通过 Pull Request 改进模型与交互。提交视觉改动时，请附上修改前后的截图，并运行 `npm test` 和 `npm run build`。

## 许可与声明

Copyright © 2026 BaseHuang。

本版本的项目原创代码以 **GNU Affero General Public License v3.0 only**（SPDX：`AGPL-3.0-only`）发布，完整条款见 [LICENSE](LICENSE)。你可以依照协议使用、修改和分发本项目，包括商业使用；分发修改版本时需遵守相应源码和许可要求。如果修改后的程序通过网络供用户交互使用，须按照 AGPL 第 13 条向这些用户提供该版本的对应源码获取方式。部署时建议显著链接到与运行版本一致的源码。

历史上已按其他协议发布的版本保留其原有授权。`package.json` 的 `private: true` 只防止意外发布到 npm，不影响 GitHub 仓库开源或本项目的 AGPL 授权。

第三方依赖保留各自的许可证；本地字体采用 SIL Open Font License 1.1，见 [Manrope](public/fonts/manrope-OFL.txt)、[DM Mono](public/fonts/dmmono-OFL.txt) 和 [Noto Sans SC](public/fonts/notosanssc-OFL.txt) 的许可文件。

本项目与 LEGO Group、LEGOLAND 及园区运营方没有官方关联。相关名称、商标及参考地图的权利归各自权利人所有，不因本项目代码开源而获得授权。
