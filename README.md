# 潮生 · 一竿江湖

一条手线，一叶小舟。看鱼试饵、咬钩，等它回身时借力收线。四处海域里有 72 种鱼，第一尾从栖霞湾的竹荚鱼开始。

**[玩手线海钓](https://rickvai.github.io/bitsoul-chaosheng/handline.html)** · [原版](https://rickvai.github.io/bitsoul-chaosheng/) · [BitSoul 入口](https://bitsoul.fun/chaosheng/?from=hub) · [下载单文件离线版](https://github.com/Rickvai/bitsoul-chaosheng/releases/latest/download/BitSoul-Chaosheng.html) · [发行说明与源码包](https://github.com/Rickvai/bitsoul-chaosheng/releases/latest)

![两手收紧钓线，等鱼回身，橙色圆圈提示提线](docs/turn.jpg)

## 听海 · 船上手线海钓

开局先选鱼饵。右侧会送来限时委托，也可以点「限时委托」主动查看。点「换一单」挑选，接单才开始倒数。水族馆收小丑鱼，日料店收蓝鳍金枪鱼，浅水委托则要在 4 米以内钓到当地的上层鱼。9 种委托可以反复挑战。点「自由钓」可关闭提醒，随时能重新打开。

接单会前往合适的海域，选好潮位和鱼饵。轻点放线会按天气选择推荐深度，长按仍能自己控制。每一投都要等起鱼才揭晓鱼种。规定时间内抄上目标鱼可获潮印，钓到别的鱼照常记入鱼谱。潮印、完成数和提醒偏好保存在本地。暂停、查图鉴和留鱼拓时倒计时暂停，刷新会结束当前委托。键盘用 J 展开，N 换单，K 接单。

72 种鱼使用 8 类基础发力节奏，其中 11 种有专属参数。看顶部的动作提示和下方的收放指令。小鱼常有短促的摆动，蓝鳍会长冲，深水鱼可能中途再挣一下，靠船还有最后一次发力。

以 75 厘米抄网作参照，按每种鱼的基准体长和重量估算全长。小鱼在网中保留原比例，旁边显示放大细节。超出取景范围的鱼标明缩小比例。体长和动作均为游戏模拟。

初次构建前运行 `npm ci`，再执行 `npm run build:handline`，用浏览器打开 `dist/handline.html`。海钓和原版有独立存档。下方「原版第一尾」及节奏判定说明适用于原版。

鱼出水后可以留拓、点睛、保存。打开鱼谱，点已经收录的鱼，再点「转动看鱼」并拖动。未收录的鱼仍然隐藏。支持 WebGL 2 的浏览器按需构建一条带骨骼的鱼。无法建立图形上下文时，游戏会用原有画稿继续游玩。

[七十二鱼立体图鉴](https://rickvai.github.io/bitsoul-chaosheng/shoal.html) 会直接展示全部鱼种，想保留惊喜可以先玩游戏。用左下角的编号切换鱼种，点「导出 GLB」下载带四秒循环动作的模型。图鉴的重量是示例值，鱼体采用统一展示比例。造型、动作、压墨均为程序模拟。

1. 轻点「放线」自动下饵。自己选深度时，按住放线，看到合适的米数就松手。等鱼时还可以按住再放深。
2. 线轻颤时先等，鱼可能只试一下饵就游走。入水处亮起金色水圈、手线绷直时，按住收线。
3. 鱼发力往外冲就松手，力道缓下来再收。横向拖动可以带鱼，上划提线，下拉长收。持续硬拉可能断线或拉脱鱼钩，松手太久也会脱钩。
4. 鱼第一次在船边现身。网沿亮起时点一下，错过第一趟还有一次机会。抄上船才记录鱼名、饵深、天气和体重。
5. 在「海域」中左右切换四个海域，选择涨落潮。点击「前往这里」后生效。放线前可选虾饵、鱼块、拟饵，指定鱼饵提高对应鱼种的相对机会。
6. 「鱼谱」按海域和涨落潮分页。波纹代表未钓到的鱼，点已解锁的鱼查看纪录。水层表示常见位置，实际钓获深度可与常见位置不同。

每个海域有 18 种鱼，每潮 9 种。阵雨时鱼群偏浅，起风时偏深。每结算三次更换天气，每六次换潮。鱼咬住时按实际饵深抽取一次，体重单独抽取。所有分布及受力数值均为游戏参数。

键盘用空格放线、收放和收鱼，方向键控线。Esc 暂停，H 切换提示，M 切换声音。G 开海域，B 开鱼谱，左右键换海域，T 换潮，F 换饵，Enter 确认。鱼谱内用数字 1 到 9 查看收录详情。

进度写入当前浏览器的 `chaosheng.surface.v1`，不会写入原版和早期黄鳍样板的存档。浏览器清除站点数据、更换设备或移动本地文件可能影响存档可见性。

从干净源码执行 `npm run check` 构建两个版本并跑自动测试。执行 `node tools/build.mjs --handline --bitsoul` 构建带返回大厅入口的文件。上述命令均为本地操作。

## 原版第一尾

点「轻松出海」。白圈显示「等」时看鱼，圈合上变橙再点。绿色的「中」表示这次动作成功。想多拿 90 分，就在鱼进网心时收网。

第一尾有自动接鱼保护。**从第二尾起，常规出海有三次机会，命中两次就能钓起。** 错过咬钩，还能靠回身和收网补回来。连点太快时，先停一下再跟提示。脱钩后点「再试一次」，留在原钓点重来。

| 时机 | 轻点模式 | 按住模式 |
| --- | --- | --- |
| 咬钩 | 圈合上时点一下 | 按住上划，或按住空格再按 ↑ |
| 回身 | 鱼转向时再点 | 再向上划一次，或再按 ↑ |
| 收网 | 鱼进网时点一下 | 松手或松开空格 |

在港口左上角切换「轻点 / 按住」，也可以按 **C**。轻点模式支持空格。**B** 打开海鱼谱，**Esc** 暂停或返回。手机横屏体验更好。

<p>
  <img src="docs/sailing.jpg" alt="栖霞湾清晨，乘船去钓竹荚鱼" width="49%">
  <img src="docs/bite.jpg" alt="竹荚鱼咬钩，橙色圆圈提示拉鱼" width="49%">
</p>

## 换潮找新鱼

每处海域有 **18 种**鱼。落潮时能钓到原来的九种，涨潮时会游来另外九种。你可以随时在港口换潮，无需等待。

1. 在港口左上角点「换到涨潮」，或在海鱼谱上方点潮水名称。键盘按 **Q**。
2. 打开海鱼谱，选一处海域。听潮礁有眼斑双锯鱼，逐日洋有蓝枪鱼和剑鱼，望月岬能遇到赤魟。
3. 点一尾鱼查看水层和饵料，再点「去钓这尾」直接出海。键盘用 **1–9** 选鱼，按 **Enter** 出海。

![听潮礁涨潮时的九种鱼](docs/flood.jpg)

两潮共用一本海鱼谱，远航进度分开留存。使用原来的浏览器和网址，旧版鱼获与鱼拓都能接着用。

### 逐日洋的两条长吻鱼

涨潮时，在上层用拟饵找蓝枪鱼，在深层用虾饵找剑鱼。剑鱼有月牙形的背鳍和更长的吻。看见吻尖靠船时再等一等，等橙圈合拢再收鱼。

<p>
  <img src="docs/billfish.jpg" alt="逐日洋涨潮，蓝枪鱼在右上，剑鱼在左下" width="49%">
  <img src="docs/swordfish.jpg" alt="剑鱼在深水咬钩，橙圈提示拉鱼" width="49%">
</p>

## 再出一趟海

- 看到撒饵提示时，点船头引来猎鱼。等换钓提示亮起再点，或让它游过去，继续钓原来的鱼。
- 跟着银浪找到鱼群，两尾都咬住再提线，试试一线双鱼。
- 同一潮里钓到三种不同的鱼后，回港找海龟。海鱼谱会记下你的发现和重量纪录。

存档保存在当前浏览器里。GitHub Pages、BitSoul 和本地文件的存档相互独立。离线游玩请先下载完整 HTML，再用浏览器打开。

## 从源码运行

需要 Node.js 20 或更高版本和 npm。构建三维版本时使用 Three.js 和 esbuild，下载完成的 HTML 可离线打开。

```sh
git clone https://github.com/Rickvai/bitsoul-chaosheng.git
cd bitsoul-chaosheng
npm ci
npm run check
```

用浏览器打开生成的 `dist/index.html`。画面、声音和字体已经内嵌。

| 命令 | 用途 |
| --- | --- |
| `npm run build` | 输出独立版 `dist/index.html` |
| `npm run check` | 重新构建并运行自动测试 |
| `npm run build:handline` | 输出海钓版 `dist/handline.html` |
| `npm run build:shoal` | 输出三维展示和模型导出页 `dist/shoal.html` |
| `npm run pages` | 同步原版、海钓和立体图鉴到 GitHub Pages 的 `docs/` |
| `npm run build:bitsoul` | 输出带 BitSoul 大厅返回入口的 `dist/bitsoul.html` |

## 代码导览

- [换潮和新鱼名录](src/tides.js) 保留原有鱼种编号。[换潮测试](tests/tides.test.cjs) 从鱼谱选鱼，逐种检查出海、收鱼和存档。
- 修改 [涨潮鱼的绘制参数](tools/illustrate.js) 后，在支持 WebP 导出的 Chromium 浏览器里打开 [绘图工具](tools/illustrate.html)，把图片和几何数据分别保存到 `assets/flood.webp` 和 `src/plates.js`。运行游戏无需打开绘图工具。

- [鱼与手线的运动](src/model.js) 和 [主循环](src/game.js) 按固定步长更新。海面由 WebGL 绘制，手、鱼、渔具和交互提示使用 Canvas。
- [时机提示](src/pullcue.js)、[输入](src/tapline.js)、[咬钩](src/strike.js)、[回身](src/turnback.js) 和 [收网](src/landing.js) 读取同一次出海的状态。收网前脱钩不会记入鱼谱。
- [构建脚本](tools/build.mjs) 按顺序组合源码并嵌入资源。提交玩法改动时，请运行 `npm run pages` 和 `npm run check`。
- [难度回归](tests/difficulty.test.cjs) 在涨潮、落潮下分别对 36 种鱼模拟三档重量，覆盖放置、连续点击、漏一次、延迟反应等情况。[首次出海测试](tests/rhythm.test.cjs) 单独验证教学保护。

## English

**Chaosheng** is a watercolor handline fishing game for the browser. Switch tides at port to catch 72 species across four fishing grounds. Choose a fish in the field guide to start a trip. Tap when the ring closes. After the guided first catch, land two of three actions on regular trips — hook, pull on the turn, and net. The game UI is in Chinese. [Play online](https://rickvai.github.io/bitsoul-chaosheng/) or download the standalone HTML. Build and test with `npm run check` using Node.js 20+.

## 许可

游戏源码及项目原创素材按 [MIT](LICENSE) 发布。内嵌字体子集遵循 SIL Open Font License 1.1，详见 [素材与字体说明](NOTICE.md)。
