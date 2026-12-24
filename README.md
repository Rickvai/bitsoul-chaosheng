# 潮生 · 一竿江湖

一条手线，一叶小舟。看鱼试饵、咬钩，等它回身时借力收线。四处海域里有 72 种鱼，第一尾从栖霞湾的竹荚鱼开始。

**[直接玩](https://rickvai.github.io/bitsoul-chaosheng/)** · [BitSoul 入口](https://bitsoul.fun/chaosheng/?from=hub) · [下载单文件离线版](https://github.com/Rickvai/bitsoul-chaosheng/releases/latest/download/BitSoul-Chaosheng.html) · [发行说明与源码包](https://github.com/Rickvai/bitsoul-chaosheng/releases/latest)

![两手收紧钓线，等鱼回身，橙色圆圈提示提线](docs/turn.jpg)

## 第一尾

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

需要 Node.js 20 或更高版本和 npm，无需安装第三方包。

```sh
git clone https://github.com/Rickvai/bitsoul-chaosheng.git
cd bitsoul-chaosheng
npm run check
```

用浏览器打开生成的 `dist/index.html`。画面、声音和字体已经内嵌。

| 命令 | 用途 |
| --- | --- |
| `npm run build` | 输出独立版 `dist/index.html` |
| `npm run check` | 重新构建并运行自动测试 |
| `npm run pages` | 同步独立版到 GitHub Pages 的 `docs/index.html` |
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
