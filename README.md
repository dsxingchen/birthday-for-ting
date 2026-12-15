# 致婷 · 生日快乐

一个用纯 HTML / CSS / JavaScript 做的生日祝福网页：星空开场、今年走过的每一站配一张卡通标志物和一句逐字出现的祝福、压轴时先打出最后一段话，再浮现照片，最后是更多星星、蛋糕和烟花，点一下蜡烛就能吹灭许愿。

没有任何外部依赖和 CDN，字体用系统字体，离线也能打开。

## 目录结构

```
birthday-for-ting/
├─ index.html         页面结构
├─ css/style.css      全部样式（夜空、卡片、拍立得、蛋糕、动画）
├─ js/content.js      ★ 只改这一个文件就能换全部文案、地点、照片和音乐
├─ js/landmarks.js    13 张卡通标志物（内联 SVG）
├─ js/app.js          交互逻辑（星空、打字机、音乐、照片、烟花、蛋糕）
└─ assets/            放你的照片和音乐
   ├─ photo.jpg
   └─ music.mp3
```

## 本地预览

双击 `index.html` 就能看；也可以起一个本地服务（手机上同 Wi-Fi 访问时用这个）：

```powershell
cd birthday-for-ting
python -m http.server 8765
# 电脑打开 http://127.0.0.1:8765
```

## 把内容换成你们自己的

打开 `js/content.js`：

- `name`：她的名字（`婷`）。
- `togetherSince`：在一起的日子，`"2022-01-01"`，首页会自动算“第 N 天”。
- `heroLine`：首页那一句。
- `finalWish`：压轴那段话，`\n` 是换行；打完字后照片才会浮现。
- `photoCaption` / `finaleTitle` / `signature`：照片下方、结尾标题和落款。
- `places`：今年去过的地方，每一项：

```js
{
  name: "第三站 · 杭州西湖",
  date: "2026 · 春",
  icon: "sea",           // 卡通标志物，见下表
  wish: "在湖边坐了一下午，风很轻，你笑起来也是。"
}
```

`icon` 可选：`mountain` 山野、`sea` 海边、`lighthouse` 灯塔、`pagoda` 古塔/古镇、`bridge` 大桥/水乡、`ferris` 摩天轮、`castle` 城堡、`city` 城市夜景、`cablecar` 缆车、`panda` 熊猫、`sakura` 樱花、`train` 海岸小火车/胶囊列车、`star` 通用兜底。

## 照片和音乐

- 把照片放到 `assets/photo.jpg`，把音乐放到 `assets/music.mp3`（路径可以在 `content.js` 里改）。
- 照片建议宽度 1000px 左右、压缩到 2MB 以内（横图竖图都行，相框会按照片比例自适应）；音乐建议 1–3 分钟、2MB 左右（会循环播放）。
- 现在的 `assets/photo.jpg` 已按 1200px 宽压缩（竖图 3:4，约 160KB）；`assets/music.mp3` 是从 `assets/` 里的 mp4 中提取的音频（约 33 秒，192kbps，约 800KB）。
- 文件没放时也不会报错：照片位置会显示粉色爱心占位，音乐按钮会自动隐藏。
- 音乐只在点击“开始这趟回忆之旅”或右上角音乐按钮后播放，不会自动响。

## 发布上线

计划用 GitHub Pages（账号已登录 `gh`）：

```powershell
cd birthday-for-ting
git init -b main
git add .
git commit -m "birthday page for ting"
gh repo create birthday-for-ting --public --source=. --remote=origin --push

# 打开 Pages（main 分支根目录）
gh api repos/{owner}/birthday-for-ting/pages -X POST -f "source[branch]=main" -f "source[path]=/"
```

地址是 `https://<你的 GitHub 用户名>.github.io/birthday-for-ting/`，首次生效要等一两分钟。

注意：

- GitHub Free 的 Pages 需要公开仓库，链接虽然不会被搜索引擎收录（页面里已有 `noindex`），但知道地址的人都能打开，别放太私密的内容（如住址、证件、聊天记录）。
- 不想要了就直接删仓库：`gh repo delete birthday-for-ting`。
