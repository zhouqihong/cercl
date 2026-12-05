# 中文教育研究中心官网

静态站点，纯 HTML / CSS / JavaScript，**无需构建工具、无需服务器端**，直接上传 GitHub Pages 即可上线。

**线上地址**：<https://zhouqihong.github.io/cercl/>

---

## 〇、如何更新内容（最常用）

仓库根目录的 `index.html` 就是主页，改完直接提交即可生效。

| 想改什么 | 改哪个文件 | 生效方式 |
|---|---|---|
| 加一条新闻 | `news/news-list.js` 加一条记录 + `news/` 下新建详情页 | 提交后约 1 分钟生效 |
| 改全站配色 / 字号 / 布局 | `styles.css` | 同上 |
| 改交互（导航、选项卡、弹层） | `script.js` | 同上 |
| 改首页文字 / 结构 | `index.html` | 同上 |
| 换人物照片 | `assets/team-*.jpg`（保持 480×720、2:3） | 同上 |

**本地预览**（改完先看效果）：

```bash
python -m http.server 8000
# 浏览器打开 http://localhost:8000
```

**发布**：

```bash
git add .
git commit -m "更新：XX 内容"
git push
```

> ⚠️ 直接双击 `index.html`（file:// 协议）打开时，新闻模块依赖 `<script src="news/news-list.js">`，
> 部分浏览器会拦截跨文件脚本加载，**看不到新闻列表**。本地预览请用上面的本地服务器命令；
> 线上 GitHub Pages 无此问题。

---

## 一、目录结构

```
cercl_official_site/
├── index.html              ← ★ 网站主页（多文件版，GitHub Pages 入口）
├── indexupdate.html        ← 单文件整合版（CSS/JS/照片全内联，可离线演示或单文件分发）
├── styles.css              ← 全站样式
├── script.js               ← 交互脚本（导航、选项卡、滚动显现、大图弹层、新闻渲染）
├── README.md               ← 本文件
├── assets/                 ← 图片资源
│   ├── team-tandailong.jpg ← 谭代龙（480×720，2:3，已压缩）
│   ├── team-zhouqihong.jpg ← 周启红
│   ├── team-wangyuan.jpg   ← 王渊
│   ├── team-baijing.jpg    ← 白静
│   ├── portrait-tandailong.png / zhouqihong.jpeg / baijing.jpg / wangyuan.jpg  ← 原始照片（备份）
│   ├── award-certificate.png
│   └── book-nanhai.png
└── news/                   ← 新闻模块
    ├── news-list.js        ← ★ 新闻数据源（加新闻改这里）
    ├── news.css            ← 新闻页样式
    ├── index.html          ← 新闻归档页
    ├── _template.html      ← 新闻详情页模板（复制改名即用）
    └── news-YYYY-MM-DD-*.html  ← 各条新闻详情页
```

> `news/_template.html` 以 `_` 开头，GitHub Pages 的 Jekyll 构建会忽略它——
> 这是**预期行为**：它只是本地复制用的模板，线上无需访问。

---

## 二、如何新增一条新闻（只需两步）

### 第 1 步：新建详情页

复制 `news/_template.html`，改名为 `news/news-2026-12-01-标题关键词.html`，填写正文。
模板里已包含面包屑、标签、标题、日期、上/下一篇导航等结构，直接替换文字即可。

### 第 2 步：在数据源加一条记录

打开 `news/news-list.js`，在 `window.CERCL_NEWS` 数组**最前面**插入：

```js
{
  date:  '2026-12-01',                    // 发布日期 YYYY-MM-DD
  cat:   '学术活动',                      // 分类（见下方分类表）
  title: '新闻标题',                       // 完整标题
  brief: '列表页显示的一两句话摘要',        // 建议 40–80 字
  url:   'news/news-2026-12-01-xxx.html'  // 相对网站根目录的路径
}
```

保存后刷新页面即可看到新新闻。**不需要任何构建或编译步骤。**

### 可用分类

| 分类 | 配色 | 适用 |
|---|---|---|
| `学术活动` | 红 | 沙龙、读书会、讲座 |
| `会议动态` | 墨蓝 | 参会、研讨会 |
| `科研成果` | 金 | 著作、论文、获奖 |
| `媒体报道` | 绿 | 公众号、媒体报道 |
| `招生培训` | 紫 | 培训班、招生 |
| `中心公告` | 灰 | 通知、公示 |

分类表定义在 `news/news-list.js` 的 `window.CERCL_NEWS_CATS`。新增分类只需在该对象里加一行。

### 顺带一提：上/下一篇

6 条新闻的「上/下一篇」是手动串好的（环形闭环）。新增第 7 条时，记得在相邻两个详情页的
`<nav class="n-nav">` 里补上链接，否则新页面只能从列表进入。

---

## 三、部署与更新（已上线）

**线上地址**：<https://zhouqihong.github.io/cercl/>

仓库地址：<https://github.com/zhouqihong/cercl>

### 已完成的部署配置

- 远程仓库：`https://github.com/zhouqihong/cercl.git`（PUBLIC）
- 默认分支：`main`
- GitHub Pages：已启用，Source = `main` 分支 / 根目录（`/`）
- 主页入口：仓库根目录的 **`index.html`** —— GitHub Pages 自动以它作为 `/` 的入口

### 日常更新

```bash
cd cercl_official_site
git add .
git commit -m "更新：XX 内容"
git push
```

推送后 GitHub Pages 通常在 **1–2 分钟**内完成重新构建，刷新 `https://zhouqihong.github.io/cercl/` 即可看到更新。

### 若需重新部署（例如换了分支或 Pages 配置被改）

```bash
# 1. 重新推送
git push origin main

# 2. 检查 Pages 状态
gh api repos/zhouqihong/cercl/pages

# 3. 若 Pages 被关闭，用 API 重新开启（Source: main 分支 / 根目录）
gh api -X POST repos/zhouqihong/cercl/pages \
  -f source[branch]=main -f source[path]=/

# 4. 查看构建日志
gh run list --repo zhouqihong/cercl
```

### 方式 B：单文件分发

若需要把整个站点打包成**一个文件**（离线演示、发邮件附件等），用 **`indexupdate.html`** ——
CSS、JavaScript、4 张人物照片已全部内联为 Base64，双击就能打开。

但它的新闻详情链接指向 `news/` 目录，要让读者点进详情页，仍需一并分发 `news/` 目录。

---

## 四、本地预览

```bash
# 任选其一，在项目根目录启动静态服务器
python -m http.server 8000
npx serve .
```

然后访问 `http://localhost:8000`。

> ⚠️ 直接双击 `index.html`（file:// 协议）时，新闻模块依赖
> `<script src="news/news-list.js">`，浏览器可能拦截跨文件脚本加载，导致新闻列表不显示。
> **请用本地服务器预览；线上 GitHub Pages 完全无此问题。**

---

## 五、备份

`.bak/` 目录（**不上传 GitHub**，已写入 `.gitignore`）保存了各阶段的历史版本：

- `.bak/20261205-pre-beautify/` — 紧凑化 + 人物照片改造前
- `.bak/20261205-pre-news/` — 加新闻模块前
- `.bak/20261205-pre-deploy/` — 部署 GitHub 前

---

## 六、待办

- **大图未压缩**：`assets/baijing.jpg` 原始文件 8.3MB、`award-certificate.png` 1.7MB。
  页面用的是压缩版（`team-*.jpg` 各约 30KB），但原图仍在目录里。
  如需瘦身仓库，可删除 4 个原图（`baijing.jpg` / `wangyuan.jpg` / `zhouqihong.jpeg` /
  `portrait-tandailong.png`），页面不受影响。
- **王渊照片**：已补入（`assets/wangyuan.jpg` → `assets/team-wangyuan.jpg`），四人照片已到齐。
