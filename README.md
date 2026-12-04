# 游戏拆解 · 可玩版 / Game Breakdown, Playable

[中文](#中文) · [English](#english)

<p align="center">
  <img src="screenshots/basketball.jpg" width="250" alt="60 秒投篮机">
  <img src="screenshots/shooter.jpg" width="250" alt="60 秒靶场">
  <img src="screenshots/soccer.jpg" width="250" alt="任意球挑战">
</p>

---

## 中文

“游戏拆解”短视频系列里拆过的三个游戏，做成了真的能玩的网页小游戏。
每个游戏只有一个 `index.html`，用 [Three.js](https://threejs.org/) r160 渲染。物理、碰撞、手感反馈、音效全部是手写的，没有用物理引擎，也没有构建步骤。

| 游戏 | 玩法 | 里面拆到的零件 |
| --- | --- | --- |
| [🏀 60 秒投篮机](basketball/) | 向上滑动投篮，手指滑进绿色“松手区”就松手。2 分，空心 +1，连进 3 球变火球、得分翻倍。每 10 秒左右变难：篮筐移动、起风、篮筐变小。没进会提示是力度还是方向的问题。 | 抛物线、篮筐 = 一圈碰撞点、篮板、只认“从上往下”的得分感应区、网摆动、慢动作 |
| [🎯 60 秒靶场](shooter/) | 第一人称打靶。身体 4 枪、爆头 1 枪，连杀翻倍。靶人会越来越远、开始横移。 | 射线判定、固定弹道后坐力（可以压枪）、连射散布、分部位碰撞盒、命中提示、击杀停顿 |
| [⚽ 任意球挑战](soccer/) | 从球往球门滑动，松手位置就是落点；划弧线踢香蕉球。3 条命，每进 2 球升一级。 | 马格努斯效应、空气阻力、门柱 / 人墙 / 门将都是胶囊体、门将反应时间和预判、整体过线才算进球 |

### 怎么玩

- **手机**：竖屏打开，直接触摸操作。
- **电脑**：
  - 投篮机和任意球：按住鼠标拖动。
  - 靶场：点开始后会锁定鼠标，移动鼠标瞄准、左键开火、右键开镜、`R` 换弹、`Esc` 暂停。如果浏览器不让锁定鼠标，就改成拖动画面瞄准，`空格` / `F` 开火，`A` 开镜。
- 最高分保存在浏览器本地（localStorage）。

### 本地运行

用到了 ES Module 和 import map，所以要通过 HTTP 打开，直接双击 HTML 文件不行。任选一个：

```bash
python3 -m http.server 8000
```

```bash
npx serve .
```

然后打开 <http://localhost:8000/>。Three.js 从 jsDelivr CDN 加载，第一次打开需要联网。

URL 加 `?q=1` 可以强制满分辨率渲染（默认会按屏幕大小自动降分辨率，手机上更流畅）。

### 目录

```
index.html          入口首页
basketball/         60 秒投篮机
shooter/            60 秒靶场
soccer/             任意球挑战
shared/ui.css       三个游戏共用的竖屏舞台和菜单样式
shared/shell.js     画质、最高分、暂停 / 静音按钮
screenshots/        截图
```

投篮机对手感做了几处“偷偷帮忙”，都在 `LEVELS` 里按关卡调：绿色松手区里的力度误差会被压到 7%（`sweet` / `SQUASH`）；离正确方向不远时会往正确方向吸一点（`assist`）；预测线前期长、后期短（`predict`）。

每个游戏的 `index.html` 从上到下分别是：常量 → 物理（不依赖渲染，可以无头模拟）→ WebAudio 合成音效 → 程序化贴图 → 粒子 → 场景 → 游戏规则和难度表（`LEVELS`）→ 输入 → 主循环。想调难度，改 `LEVELS` 就行。

### 部署

纯静态文件，放到 GitHub Pages、Netlify、Vercel 或任何静态托管都可以，不需要构建。

### 许可证

[MIT](LICENSE)

---

## English

Three small browser games rebuilt from the scenes of a Chinese short-video series that breaks down how games are made.
Each game is a single `index.html` rendered with [Three.js](https://threejs.org/) r160. Physics, collision, game feel and sound are all hand-written: no physics engine, no build step.

| Game | How to play | What's inside |
| --- | --- | --- |
| [🏀 Hoop Rush](basketball/) | Swipe up and let go when your finger is inside the green release zone. 2 points, +1 for a swish, 3 in a row turns on fireball (double points). Every 10 s it gets harder: moving hoop, wind, smaller rim. Misses tell you whether power or direction was off. | Projectile motion, rim as a ring of colliders, backboard, top-down-only score sensor, net sway, slow-mo |
| [🎯 Range Rush](shooter/) | First-person target range. 4 body shots or 1 headshot; chained kills multiply. Targets move farther away and start strafing. | Hitscan rays, fixed recoil pattern you can control, spray bloom, per-part hitboxes, hit markers, kill hit-stop |
| [⚽ Free Kick](soccer/) | Swipe from the ball toward the goal; where you lift your finger is where it goes. Curve the swipe for a banana shot. 3 lives, level up every 2 goals. | Magnus effect, air drag, capsule colliders for posts / wall / keeper, keeper reaction time and prediction, whole-ball-over-the-line goal check |

### Controls

- **Phone**: open in portrait and use touch.
- **Desktop**:
  - Hoop Rush and Free Kick: click and drag.
  - Range Rush: after Start the mouse is locked. Move to aim, left click to fire, right click to aim down sights, `R` to reload, `Esc` to pause. If pointer lock isn't available, drag to aim and use `Space` / `F` to fire, `A` to aim down sights.
- Best scores are stored in your browser (localStorage).

### Run locally

The games use ES modules and an import map, so they need to be served over HTTP (opening the file directly won't work):

```bash
python3 -m http.server 8000
```

```bash
npx serve .
```

Then open <http://localhost:8000/>. Three.js is loaded from the jsDelivr CDN, so the first load needs a network connection.

Add `?q=1` to the URL to force full-resolution rendering (by default the render resolution scales with the screen, which keeps phones smooth).

### Layout

```
index.html          landing page
basketball/         Hoop Rush
shooter/            Range Rush
soccer/             Free Kick
shared/ui.css       portrait stage and menu styles shared by all games
shared/shell.js     render quality, best score, pause / mute buttons
screenshots/        screenshots
```

Hoop Rush quietly helps the player, tuned per level in `LEVELS`: inside the green release zone the power error is squashed to 7% (`sweet` / `SQUASH`), near-miss directions are pulled toward the right one (`assist`), and the prediction line is long early and short later (`predict`).

Each game's `index.html` reads top to bottom: constants → physics (render-independent, can be simulated headless) → WebAudio synthesized sounds → procedural textures → particles → scene → game rules and difficulty table (`LEVELS`) → input → main loop. To tune difficulty, edit `LEVELS`.

### Deploy

Static files only. Works on GitHub Pages, Netlify, Vercel or any static host with no build.

### License

[MIT](LICENSE)
