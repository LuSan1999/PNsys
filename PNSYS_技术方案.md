# PNSYS 网站技术方案

> **版本**：v4.0 &nbsp; | &nbsp; **更新日期**：2026-03-06 &nbsp; | &nbsp; **运行地址**：`http://localhost:3000/`

---

## 一、项目概述

PNSYS 是一个 CLI 信息录入管理网站，采用前后端一体化方案：前端使用 HTML + CSS + JS，后端使用 Python Flask 提供 REST API 与 SQLite 数据持久化。

### 1.1 技术栈

| 类别 | 技术 |
|------|------|
| 结构 | HTML5（语义化标签） |
| 样式 | 原生 CSS3（CSS 变量 + Flexbox + Grid） |
| 脚本 | 原生 JavaScript（ES6） |
| 字体 | Google Fonts — Inter（400/500/600/700/800） |
| 图标 | 内联 SVG（Feather Icons 风格） |
| 后端框架 | Flask 3.0.3（Python） |
| 数据库 | SQLite（`pnsys.db`，Python 内置 `sqlite3`） |
| 服务器 | `python server.py`（`d:\PNSYS` 目录，端口 3000） |

### 1.2 启动方式

```powershell
# 在项目根目录下启动 Flask 后端服务器
python server.py
# 访问 http://localhost:3000/
```

> **说明**：Flask 服务器同时承担静态文件托管（替代原 `python -m http.server`）和 REST API 服务。启动后自动初始化 SQLite 数据库 `pnsys.db`。

---

## 二、文件结构

```
d:\PNSYS\
├── server.py             # Flask 后端服务器（静态托管 + API + SQLite）
├── pnsys.db              # SQLite 数据库文件（自动创建）
├── index.html            # 第一层 — 首页（便捷入口）
├── cli.html              # 第二层 — CLI > 文件 标签页（含创建文档面板 + 弹窗）
├── cli-pndesign.html     # 第二层 — CLI > PN设计 标签页
├── cli-doc.html          # 第三层 — 文档详情页（创建文档后跳转）
├── loginfo.html          # 第二层 — LogInfo（占位）
├── files.html            # 第二层 — Files（占位）
├── style.css             # 全局样式（设计系统）
├── script.js             # 全局脚本（时钟）
├── api.js                # 前端 API 工具模块（封装 fetch 请求）
├── cli-data.js           # CLI 弹窗选项数据（每弹窗 100 个选项 + 小项）
├── cli.js                # CLI 页面专用脚本（动态渲染 + 面板 + 弹窗交互）
└── PNSYS_技术方案.md      # 本文档
```

---

## 三、设计系统（style.css）

### 3.1 CSS 变量（设计令牌）

```css
:root {
  --primary: #2563eb;            /* 主色（蓝） */
  --primary-hover: #1d4ed8;      /* 主色悬停态 */
  --primary-light: #eff6ff;      /* 主色浅底 */
  --text-dark: #1e293b;          /* 正文深色 */
  --text-muted: #64748b;         /* 次要文字色 */
  --bg-white: #ffffff;           /* 页面背景（白） */
  --bg-gray: #f8fafc;            /* 内容区背景（浅灰） */
  --border: #e2e8f0;             /* 边框色 */
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
  --shadow-md: 0 4px 14px rgba(37,99,235,0.10), 0 1px 6px rgba(0,0,0,0.06);
  --shadow-lg: 0 10px 30px rgba(37,99,235,0.15), 0 4px 12px rgba(0,0,0,0.06);
  --radius: 14px;                /* 大圆角 */
  --radius-sm: 10px;             /* 小圆角 */
  --transition: 0.25s cubic-bezier(0.4, 0, 0.2, 1);  /* 统一过渡 */
}
```

### 3.2 全局基础

- **字体**：`'Inter', -apple-system, BlinkMacSystemFont, sans-serif`
- **重置**：`* { margin:0; padding:0; box-sizing:border-box; }`
- **布局**：`body` 使用 `display: flex; flex-direction: column; min-height: 100vh;`

### 3.3 组件样式清单

| CSS 类名 | 作用 | 所在页面 |
|----------|------|----------|
| `.navbar` | 顶部导航栏（粘性定位，毛玻璃背景） | 全部页面 |
| `.logo` | Logo 容器（flex，链接到首页） | 全部页面 |
| `.logo-icon` | PN 标识符（渐变蓝紫方块） | 全部页面 |
| `.logo-text` | "PNSYS" 标题文字 | 全部页面 |
| `.nav-right` | 导航右侧区域 | 全部页面 |
| `.nav-time` | 实时时钟显示 | 全部页面 |
| `.main-content` | 主内容区（flex 居中布局） | 全部页面 |
| `.section-title` | 分区标题（带装饰线） | 首页 |
| `.quick-access-grid` | 便捷入口卡片网格（3列） | 首页 |
| `.quick-card` | 便捷入口卡片（蓝底白字） | 首页 |
| `.card-icon` | 卡片图标容器 | 首页 |
| `.card-label` | 卡片文字标签 | 首页 |
| `.animate-in` | 入场淡入上移动画 | 首页 |
| `.subpage-header` | 子页面头部（返回按钮 + 标题） | 子页面 |
| `.back-btn` | 返回按钮 | 子页面 |
| `.subpage-title` | 子页面标题（h1） | 子页面 |
| `.subpage-body` | 子页面内容区域 | 子页面 |
| `.subpage-placeholder` | 占位提示（图标+文字） | 子页面 |
| `.cli-page` | CLI 页面专用样式覆盖（全宽布局） | CLI 子页面 |
| `.tab-bar` | 标签栏容器（底部边线） | CLI 子页面 |
| `.tab-item` | 标签项（底部高亮线） | CLI 子页面 |
| `.tab-item.active` | 激活态标签（蓝色底线） | CLI 子页面 |
| `.action-bar` | 操作按钮栏 | CLI > 文件 |
| `.action-btn` | 操作按钮（蓝底白字） | CLI > 文件 |
| `.content-area` | 内容区域容器（面板 + 主体 flex 布局） | CLI > 文件 |
| `.side-panel` | 左侧创建文档面板（默认隐藏，滑入动画） | CLI > 文件 |
| `.side-panel.open` | 面板展开态 | CLI > 文件 |
| `.panel-header` | 面板头部（标题 + 关闭按钮） | CLI > 文件 |
| `.panel-title` | 面板标题（图标 + 文字） | CLI > 文件 |
| `.panel-close-btn` | 面板关闭按钮 | CLI > 文件 |
| `.panel-body` | 面板内容区（表单列表） | CLI > 文件 |
| `.form-row` | 表单行容器 | CLI > 文件 |
| `.form-label` | 表单标签 | CLI > 文件 |
| `.form-input` | 文本输入框 | CLI > 文件 |
| `.form-selector` | 选择器容器（显示区 + 录入按钮） | CLI > 文件 |
| `.selector-display` | 选择器显示区域（只读） | CLI > 文件 |
| `.selector-display.has-value` | 有值时的显示区（深色文字） | CLI > 文件 |
| `.selector-btn` | 选择器录入按钮（蓝底白字） | CLI > 文件 |
| `.modal-overlay` | 弹窗遮罩层（毛玻璃背景） | CLI > 文件 |
| `.modal-overlay.open` | 弹窗展开态 | CLI > 文件 |
| `.modal-box` | 弹窗主体（白色卡片，缩放入场） | CLI > 文件 |
| `.modal-header` | 弹窗头部（标题 + 关闭按钮） | CLI > 文件 |
| `.modal-title` | 弹窗标题 | CLI > 文件 |
| `.modal-close` | 弹窗关闭按钮 | CLI > 文件 |
| `.modal-body` | 弹窗内容（勾选框列表） | CLI > 文件 |
| `.checkbox-item` | 勾选框行项（标签 + checkbox） | CLI > 文件 |
| `.modal-footer` | 弹窗底部（取消 + 确认按钮） | CLI > 文件 |
| `.modal-cancel` | 弹窗取消按钮 | CLI > 文件 |
| `.modal-confirm` | 弹窗确认按钮 | CLI > 文件 |
| `.modal-search` | 弹窗搜索输入框 | CLI > 文件 |
| `.modal-search-wrap` | 搜索框容器（含 SVG 图标） | CLI > 文件 |
| `.checkbox-group` | 可展开选项分组容器 | CLI > 文件 |
| `.checkbox-group-header` | 分组头部（☐ + 文本） | CLI > 文件 |
| `.group-checkbox` | 分组主选项圆形选择按钮 | CLI > 文件 |
| `.expand-toggle` | + / − 展开/收起标识符 | CLI > 文件 |
| `.group-label` | 分组主选项文本标签 | CLI > 文件 |
| `.checkbox-sub-items` | 小项容器（默认隐藏） | CLI > 文件 |
| `.checkbox-sub-items.open` | 小项展开态 | CLI > 文件 |
| `.side-panel-overlay` | 侧面板遮罩层（毛玻璃背景） | CLI > 文件 |
| `.panel-footer` | 面板底部（取消 + 确认按钮） | CLI > 文件 |
| `.panel-cancel-btn` | 面板取消按钮 | CLI > 文件 |
| `.panel-confirm-btn` | 面板确认按钮 | CLI > 文件 |
| `.footer` | 页脚（版权信息） | 全部页面 |

### 3.4 响应式断点

```css
@media (max-width: 640px) {
  /* 导航栏内边距缩小 */
  /* 主内容区内边距缩小 */
  /* 卡片网格变为单列 */
  /* 卡片布局变为横向 */
}
```

### 3.5 动画

```css
/* 卡片入场 */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
/* 三张卡片依次延时入场：0.05s / 0.12s / 0.19s */

/* 侧面板滑入（从右侧） */
@keyframes slideInRight {
  from { opacity: 0; transform: translateX(40px); }
  to   { opacity: 1; transform: translateX(0); }
}

/* 弹窗遮罩淡入 */
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

/* 弹窗卡片缩放入场 */
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.95); }
  to   { opacity: 1; transform: scale(1); }
}
```

---

## 四、页面详细说明

### 4.1 第一层：首页（index.html）

**路由**：`/index.html`（或 `/`）  
**标题**：`PNSYS - CLI 信息录入系统`

#### 页面结构

```
┌──────────────────────────────────────────┐
│ [Navbar]  PN标识  PNSYS          时钟    │
├──────────────────────────────────────────┤
│                                          │
│          ── 便捷入口 ──                  │
│                                          │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│  │  ▶_ CLI  │ │ 📄LogInfo│ │ 📁Files  │ │
│  └──────────┘ └──────────┘ └──────────┘ │
│                                          │
├──────────────────────────────────────────┤
│ [Footer]  © 2026 PNSYS                   │
└──────────────────────────────────────────┘
```

#### 元素清单

| 元素 | HTML 标签/类 | ID | 说明 |
|------|-------------|-----|------|
| 导航栏 | `<nav class="navbar">` | — | 粘性顶部导航 |
| Logo 标识 | `<div class="logo-icon">` | — | 蓝紫渐变方块，内容 "PN" |
| Logo 文字 | `<span class="logo-text">` | — | "PNSYS" |
| 时钟 | `<span class="nav-time">` | `navTime` | JS 实时更新 |
| 分区标题 | `<div class="section-title">` | — | "便捷入口"，带左右装饰线 |
| 卡片网格 | `<div class="quick-access-grid">` | — | 3 列 grid 布局 |
| CLI 卡片 | `<a class="quick-card animate-in">` | `entry-cli` | 链接到 `cli.html`，SVG 终端图标 |
| LogInfo 卡片 | `<a class="quick-card animate-in">` | `entry-loginfo` | 链接到 `loginfo.html`，SVG 文档图标 |
| Files 卡片 | `<a class="quick-card animate-in">` | `entry-files` | 链接到 `files.html`，SVG 文件夹图标 |
| 页脚 | `<footer class="footer">` | — | "© 2026 PNSYS — CLI 信息录入系统" |

#### 卡片视觉规范

- **底色**：`var(--primary)` = `#2563eb`（蓝色）
- **字色**：`#ffffff`（白色）
- **圆角**：`14px`
- **悬停**：上移 4px + 放大 1.02 + 深蓝底色 + 大阴影
- **图标**：48×48 容器，半透明白底，内含 24×24 SVG

---

### 4.2 第二层：CLI > 文件（cli.html）

**路由**：`/cli.html`  
**标题**：`CLI - PNSYS`  
**引用脚本**：`script.js`（时钟）+ `api.js`（API 通信）+ `cli-data.js`（弹窗数据）+ `cli.js`（动态渲染 + 面板/弹窗交互）  
**特殊类**：`<main>` 添加 `cli-page` 类（全宽布局）

#### 页面结构

```
┌──────────────────────────────────────────────────┐
│ [Navbar]  PN标识  PNSYS                   时钟    │
├──────────────────────────────────────────────────┤
│  < 返回    CLI                                    │
│                                                   │
│  📁文件 | ⓘ PN设计                   ← 标签栏     │
│  ──────────────────────────────                   │
│  [+新添] [🗑删除] [↓导入] [↑导出]       ← 操作栏  │
│                                                   │
│  ┌──── 内容区域 (.content-area) ──────────────┐   │
│  │ ┌─ 侧面板 ──────┐ ┌─ 主内容 ──────────┐  │   │
│  │ │ [创建文档]     │ │                    │  │   │
│  │ │ 文件名: [    ] │ │   📁 文件管理区域   │  │   │
│  │ │ 函数名: [录入] │ │                    │  │   │
│  │ │ 视图:   [录入] │ │                    │  │   │
│  │ │ 模组:   [录入] │ │                    │  │   │
│  │ │ [取消] [确认]  │ │                    │  │   │
│  │ └────────────────┘ └────────────────────┘  │   │
│  └────────────────────────────────────────────┘   │
├──────────────────────────────────────────────────┤
│ [Footer]  © 2026 PNSYS                            │
└──────────────────────────────────────────────────┘

弹窗（函数列表 / 视图列表 / 选择模组）：
┌───────────────────────────────┐
│  弹窗标题         🔍 搜索  ✕   │  ← modal-header
├───────────────────────────────┤
│  ☐ + 选项1                       │
│      ☐ 小项1-1                   │  ← 展开后显示小项
│      ☐ 小项1-2                   │
│      ☐ 小项1-3                   │
│  ☐ + 选项2                       │  ← modal-body
│  ☐ + 选项3                       │     (checkbox-group)
│  ...                             │     共 100 个选项
├───────────────────────────────┤
│            [取消] [确认]          │  ← modal-footer
└───────────────────────────────┘
```

#### 元素清单

| 元素 | HTML 标签/类 | ID | 说明 |
|------|-------------|-----|------|
| 返回按钮 | `<a class="back-btn">` | — | SVG 箭头 + "返回"，链接到 `index.html` |
| 页面标题 | `<h1 class="subpage-title">` | — | "CLI" |
| 标签栏 | `<div class="tab-bar">` | — | flex 容器，底部 2px 边线 |
| 文件标签 | `<a class="tab-item active">` | `tab-files` | **激活态**，SVG 文件夹图标，链接到 `cli.html` |
| PN设计标签 | `<a class="tab-item">` | `tab-pndesign` | 非激活态，SVG 信息图标，链接到 `cli-pndesign.html` |
| 操作按钮栏 | `<div class="action-bar">` | — | flex 容器，gap 12px |
| 新添按钮 | `<button class="action-btn">` | `btn-add` | SVG 加号图标 + "新添"，点击切换侧面板 |
| 删除按钮 | `<button class="action-btn">` | `btn-delete` | SVG 垃圾桶图标 + "删除" |
| 导入按钮 | `<button class="action-btn">` | `btn-import` | SVG 下载图标 + "导入" |
| 导出按钮 | `<button class="action-btn">` | `btn-export` | SVG 上传图标 + "导出" |
| 内容区域 | `<div class="content-area">` | — | flex 容器，包含侧面板 + 主内容 |
| **侧面板** | `<aside class="side-panel">` | `createDocPanel` | 默认隐藏，宽 50%，`slideInRight` 动画 |
| 面板标题 | `<h2 class="panel-title">` | — | SVG 文档+图标 + "创建文档" |
| 面板关闭 | `<button class="panel-close-btn">` | `panelCloseBtn` | SVG ✕ 图标，关闭面板 |
| 文件名输入 | `<input class="form-input">` | `input-filename` | 文本输入框，placeholder "请输入文件名..." |
| 函数名显示 | `<span class="selector-display">` | `display-functions` | 只读显示，默认 "未选择" |
| 函数名录入 | `<button class="selector-btn">` | `btn-select-functions` | `data-modal="modal-functions"`，打开函数弹窗 |
| 视图显示 | `<span class="selector-display">` | `display-views` | 只读显示，默认 "未选择" |
| 视图录入 | `<button class="selector-btn">` | `btn-select-views` | `data-modal="modal-views"`，打开视图弹窗 |
| 模组显示 | `<span class="selector-display">` | `display-modules` | 只读显示，默认 "未选择" |
| 模组录入 | `<button class="selector-btn">` | `btn-select-modules` | `data-modal="modal-modules"`，打开模组弹窗 |
| **面板取消** | `<button class="panel-cancel-btn">` | `panelCancelBtn` | 关闭侧面板 |
| **面板确认** | `<button class="panel-confirm-btn">` | `panelConfirmBtn` | 保存到后端 + 跳转 `cli-doc.html` |
| 主内容 | `<div class="subpage-body">` | — | 占位："文件管理区域" |
| **函数弹窗** | `<div class="modal-overlay">` | `modal-functions` | 标题 "函数列表"，内容由 JS 动态渲染 |
| 函数勾选区 | `<div class="modal-body">` | `checklist-functions` | 100 个可展开选项（cli-data.js 数据） |
| **视图弹窗** | `<div class="modal-overlay">` | `modal-views` | 标题 "视图列表"，内容由 JS 动态渲染 |
| 视图勾选区 | `<div class="modal-body">` | `checklist-views` | 100 个可展开选项（cli-data.js 数据） |
| **模组弹窗** | `<div class="modal-overlay">` | `modal-modules` | 标题 "选择模组"，内容由 JS 动态渲染 |
| 模组勾选区 | `<div class="modal-body">` | `checklist-modules` | 100 个可展开选项（cli-data.js 数据） |

#### 弹窗选项数据（cli-data.js）

每个弹窗的选项由 `cli-data.js` 提供，通过 `MODAL_DATA` 全局对象暴露。每个弹窗 **100 个主选项**（10 组 × 10 项），每个主选项带 **3 个小项**。

| 弹窗 | 数据源 | 分组前缀（10 组） | 小项后缀 |
|------|--------|----------------|----------|
| 函数列表 | `MODAL_DATA.functions` | `cli`, `cmd`, `sys`, `net`, `sec`, `io`, `cfg`, `log`, `db`, `task` | `_param`, `_return`, `_handler` |
| 视图列表 | `MODAL_DATA.views` | `list`, `table`, `form`, `card`, `chart`, `panel`, `grid`, `tree`, `dialog`, `nav` | `_render`, `_update`, `_destroy` |
| 选择模组 | `MODAL_DATA.modules` | `core`, `network`, `security`, `storage`, `interface`, `protocol`, `service`, `driver`, `plugin`, `util` | `_init`, `_load`, `_unload` |

示例：`cli_parse` 展开后显示小项 `cli_parse_param`、`cli_parse_return`、`cli_parse_handler`。

#### 操作按钮视觉规范

- **底色**：`var(--primary)` = `#2563eb`（蓝色）
- **字色**：`#ffffff`（白色）
- **圆角**：`10px`
- **内边距**：`10px 22px`
- **悬停**：深蓝底色 + 上移 1px + 中阴影

#### 标签栏视觉规范

- **激活态**：蓝色文字 + 底部 2px 蓝色线
- **非激活态**：灰色文字 + 透明底线
- **悬停**：文字变蓝

#### 侧面板视觉规范

- **宽度**：50%屏幕宽度（固定右侧）
- **背景**：`var(--bg-white)` 白色
- **边框**：左侧 1px solid `var(--border)`
- **阴影**：`-8px 0 30px rgba(0,0,0,0.12)`
- **入场动画**：`slideInRight` 0.3s ease
- **默认状态**：`display: none`，添加 `.open` 类后变为 `display: flex`
- **底部按钮**：`.panel-footer` 含取消/确认按钮，`margin-top: auto` 固定在底部
- **遮罩层**：`.side-panel-overlay` `rgba(15,23,42,0.3)` + `backdrop-filter: blur(2px)`

#### 弹窗视觉规范

- **遮罩层**：固定全屏，`rgba(15,23,42,0.5)` 半透明背景，`backdrop-filter: blur(4px)`
- **弹窗卡片**：520px 宽，最大高度 80vh，白色背景，`var(--radius)` 圆角
- **入场动画**：遮罩 `fadeIn` 0.2s + 卡片 `scaleIn` 0.25s
- **可展开选项组** (`.checkbox-group`)：底部 1px 分割线
  - **分组头部**：圆形选择按钮（20×20）+ `+` 标识符（22×22）+ 文本标签
  - **小项容器**：左缩进 28px，小字号 13px，灰色文本
- **搜索框**：全宽，左侧 SVG 图标，聚焦时蓝色边框 + 光晕
- **确认按钮**：蓝底白字，悬停深蓝
- **取消按钮**：白底灰边框，悬停浅灰底

#### 表单视觉规范

- **标签** (`.form-label`)：13px，font-weight 600
- **输入框** (`.form-input`)：8px 圆角，聚焦时蓝色边框 + 蓝色光晕
- **选择器显示** (`.selector-display`)：浅灰底 `var(--bg-gray)`，只读展示
- **录入按钮** (`.selector-btn`)：蓝底白字，8px 圆角，悬停上移 1px

---

### 4.3 第二层：CLI > PN设计（cli-pndesign.html）

**路由**：`/cli-pndesign.html`  
**标题**：`CLI · PN设计 - PNSYS`

#### 页面结构

与 `cli.html` 相同的导航栏 + 子页面头部 + 标签栏，但：
- **标签栏**："PN设计" 为激活态，"文件" 为非激活态
- **无操作按钮栏**（无 `.action-bar`）
- **无侧面板**（无 `.content-area` / `.side-panel`）
- **无弹窗**
- **内容区域**：占位文字为 "PN设计功能即将上线"
- **引用脚本**：仅 `script.js`（无 `cli.js`）

---

### 4.4 第二层：LogInfo（loginfo.html）

**路由**：`/loginfo.html`  
**标题**：`LogInfo - PNSYS`

#### 页面结构

- 标准子页面布局（返回按钮 + 标题 + 内容区）
- **无标签栏、无操作按钮栏**
- 内容区占位：SVG 文档图标 + "日志信息管理功能即将上线"

---

### 4.5 第二层：Files（files.html）

**路由**：`/files.html`  
**标题**：`Files - PNSYS`

#### 页面结构

- 标准子页面布局（返回按钮 + 标题 + 内容区）
- **无标签栏、无操作按钮栏**
- 内容区占位：SVG 文件夹图标 + "文件管理功能即将上线"

---

### 4.6 第三层：文档详情（cli-doc.html）

**路由**：`/cli-doc.html?id=<文档ID>`  
**标题**：`<文件名> - PNSYS`（动态加载）  
**引用脚本**：`script.js`（时钟）+ `api.js`（API 通信）+ 内联 `<script>`（页面逻辑）  
**入口**：从 CLI 页面侧面板点击"确认"按钮后跳转

#### 页面结构

```
┌──────────────────────────────────────────────────┐
│ [Navbar]  PN标识  PNSYS                   时钟    │
├──────────────────────────────────────────────────┤
│  < 返回 CLI    文档详情                             │
│                                                   │
│  ┌─────── 文档卡片 (.doc-card) ──────────────┐   │
│  │ ┌─ 渐变色标题区 ────────────────────────┐ │   │
│  │ │ 文件名                               │ │   │
│  │ │ 创建于 / 更新于                      │ │   │
│  │ └──────────────────────────────────────┘ │   │
│  │ 函数名:  [tag1] [tag2] [tag3] ...        │   │
│  │ 视图:    [tag1] [tag2] ...               │   │
│  │ 模组:    [tag1] [tag2] ...               │   │
│  └──────────────────────────────────────────────┘   │
├──────────────────────────────────────────────────┤
│ [Footer]  © 2026 PNSYS                            │
└──────────────────────────────────────────────────┘
```

#### 数据加载流程

1. 从 URL 参数中获取 `id`
2. 调用 `API.getDocument(id)` 获取文档数据
3. 渲染文档卡片：标题区（渐变色背景）+ 数据区（函数/视图/模组标签）
4. 各字段为逗号分隔字符串，前端拆分为 `.doc-tag` 标签展示

#### 页面内联样式

- `.doc-card`：白底、圆角、阴影
- `.doc-card-header`：`linear-gradient(135deg, var(--primary), #6366f1)` 渐变色背景
- `.doc-tag`：`var(--primary-light)` 背景 + 蓝色文字、20px 圆角胶囊标签

---

## 五、脚本逻辑

### 5.1 全局脚本（script.js）

#### 实时时钟

```javascript
function updateTime() {
  const now = new Date();
  const timeStr = now.toLocaleString('zh-CN', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: false
  });
  const el = document.getElementById('navTime');
  if (el) el.textContent = timeStr;
}
updateTime();
setInterval(updateTime, 1000);  // 每秒刷新
```

- **绑定元素**：`#navTime`
- **格式**：`2026/03/05 15:24:09`
- **刷新频率**：1 秒

---

### 5.2 CLI 弹窗数据（cli-data.js）

> 此脚本在 `cli.html` 中于 `cli.js` 之前引入，提供 `MODAL_DATA` 全局对象。

#### 数据结构

```javascript
var MODAL_DATA = {
  functions: [{ value: 'cli_parse', label: 'cli_parse', subs: [
    { value: 'cli_parse_param', label: 'cli_parse_param' },
    { value: 'cli_parse_return', label: 'cli_parse_return' },
    { value: 'cli_parse_handler', label: 'cli_parse_handler' }
  ]}, /* ... 共 100 项 */],
  views: [/* ... 100 项 */],
  modules: [/* ... 100 项 */]
};
```

- **生成方式**：通过 `build(groups, subSuffixes)` 辅助函数，从 10 个分组 × 10 个项名 × 3 个小项后缀 自动组合
- **每项结构**：`{ value, label, subs: [{ value, label }] }`

---

### 5.3 CLI 页面脚本（cli.js）

> 此脚本仅在 `cli.html` 中引入（在 `cli-data.js` 之后），使用 `DOMContentLoaded` 事件包裹。

#### 5.3.1 动态渲染弹窗选项

```javascript
function renderModalItems(containerId, items) {
  // 为每个 item 创建:
  //   .checkbox-group > .checkbox-group-header > [☐ group-checkbox] [+ expand-toggle] [group-label]
  //                   > .checkbox-sub-items > [☐ checkbox-item] × 3
}
renderModalItems('checklist-functions', MODAL_DATA.functions);
renderModalItems('checklist-views', MODAL_DATA.views);
renderModalItems('checklist-modules', MODAL_DATA.modules);
```

- **元素顺序**（每行）：`☐ 圆形选择按钮` → `+ 展开标识符` → `文本标签`
- **展开/收起**：点击 `+` 切换小项容器的 `.open` 类，`+` ↔ `−`

#### 5.3.2 侧面板切换

- **触发元素**：`#btn-add`（新添按钮）→ 添加 `.open` 类
- **关闭方式**：`#panelCloseBtn` / `#panelCancelBtn` / 遮罩层点击 → 移除 `.open` 类

#### 5.3.3 面板底部按钮

```javascript
// 取消 → 关闭面板
panelCancelBtn.addEventListener('click', closePanel);

// 确认 → 调用 API 创建文档 → 跳转三层页
panelConfirmBtn.addEventListener('click', function () {
  API.createDocument({ filename, functions, views, modules })
    .then(function (doc) {
      window.location.href = 'cli-doc.html?id=' + doc.id;
    });
});
```

- **取消**：关闭侧面板
- **确认**：收集表单数据 → POST `/api/documents` → 跳转 `cli-doc.html?id=<新ID>`
- **校验**：文件名为空时弹出 `alert` 提示

#### 5.3.4 弹窗打开/关闭

与之前逻辑一致：
- **打开**：`.selector-btn[data-modal]` 点击 → 目标弹窗添加 `.open`
- **关闭**：✕ 按钮 / 取消按钮（`[data-close-modal]`）/ 遮罩层点击

#### 5.3.5 勾选确认

```javascript
// 收集所有已勾选项（主选项 + 小项）
checklist.querySelectorAll('input[type="checkbox"]:checked').forEach(cb => {
  checked.push(cb.value);
});
display.textContent = checked.join(', ');
```

- **收集范围**：所有已勾选的 checkbox（包括主选项和展开后的小项）
- **显示格式**：逗号分隔（如 `cli_parse_param, cli_execute`）
- **无选中时**：显示 "未选择"，移除 `.has-value` 类

#### 5.3.6 搜索过滤

- **搜索范围**：主选项文本 + 小项文本
- **匹配小项时**：自动展开对应分组（添加 `.open` + `−`）
- **清空搜索时**：重置所有分组为收起状态

---

## 六、后端服务器（server.py）

### 6.1 架构概述

`server.py` 是基于 Flask 的后端服务器，承担两大职责：

1. **静态文件托管** — 将 `d:\PNSYS` 目录下的 HTML/CSS/JS 文件作为静态资源提供（替代原 `python -m http.server`）
2. **REST API** — 提供 CRUD 接口供前端 `api.js` 调用，数据存入 SQLite

### 6.2 核心配置

```python
BASE_DIR = os.path.dirname(os.path.abspath(__file__))  # d:\PNSYS
DB_PATH = os.path.join(BASE_DIR, 'pnsys.db')           # 数据库文件路径
app = Flask(__name__, static_folder=None)               # 禁用默认 static，手动托管
```

- **端口**：`3000`（`app.run(host='0.0.0.0', port=3000, debug=True)`）
- **数据库**：启动时自动调用 `init_db()` 创建表

### 6.3 静态文件路由

```python
@app.route('/')
def serve_index():
    return send_from_directory(BASE_DIR, 'index.html')

@app.route('/<path:filepath>')
def serve_static(filepath):
    if filepath.startswith('api/'):
        return jsonify({'error': 'Not Found'}), 404
    return send_from_directory(BASE_DIR, filepath)
```

- `/` → `index.html`
- `/<path>` → 对应文件（排除 `api/` 前缀）

### 6.4 数据库

#### 数据库连接

```python
def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row   # 返回字典风格的行
    conn.execute('PRAGMA journal_mode=WAL')
    return conn
```

#### documents 表结构

```sql
CREATE TABLE IF NOT EXISTS documents (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    filename    TEXT    NOT NULL,
    functions   TEXT    DEFAULT '',      -- 逗号分隔值
    views       TEXT    DEFAULT '',      -- 逗号分隔值
    modules     TEXT    DEFAULT '',      -- 逗号分隔值
    created_at  TEXT    DEFAULT (datetime('now', 'localtime')),
    updated_at  TEXT    DEFAULT (datetime('now', 'localtime'))
);
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | INTEGER | 主键，自增 |
| `filename` | TEXT | 文件名（必填） |
| `functions` | TEXT | 已选函数名，逗号分隔 |
| `views` | TEXT | 已选视图，逗号分隔 |
| `modules` | TEXT | 已选模组，逗号分隔 |
| `created_at` | TEXT | 创建时间（本地时间） |
| `updated_at` | TEXT | 最后更新时间（本地时间） |

### 6.5 REST API 端点

| 端点 | 方法 | 函数 | 功能 | 成功状态码 |
|------|------|------|------|-----------|
| `/api/documents` | GET | `get_documents()` | 获取所有文档列表（按 `updated_at` 降序） | 200 |
| `/api/documents` | POST | `create_document()` | 创建新文档 | 201 |
| `/api/documents/<id>` | GET | `get_document(doc_id)` | 获取单个文档详情 | 200 |
| `/api/documents/<id>` | PUT | `update_document(doc_id)` | 更新文档（部分更新） | 200 |
| `/api/documents/<id>` | DELETE | `delete_document(doc_id)` | 删除文档 | 200 |

#### POST 请求体示例

```json
{
    "filename": "my_document",
    "functions": "func_init, func_process",
    "views": "view_list",
    "modules": "module_core"
}
```

#### 错误响应

| 场景 | 状态码 | 响应 |
|------|--------|------|
| 文件名为空 | 400 | `{"error": "文件名不能为空"}` |
| 文档不存在 | 404 | `{"error": "文档不存在"}` |

---

## 七、前端 API 模块（api.js）

### 7.1 概述

`api.js` 封装了前端与 Flask 后端通信的工具方法，使用 `fetch` API。在 `index.html` 和 `cli.html` 中通过 `<script src="api.js">` 引入。

### 7.2 API 对象

```javascript
const API = {
    BASE: '/api',
    async _request(endpoint, options = {}) { ... },  // 通用请求方法
    async getDocuments() { ... },                     // GET /api/documents
    async createDocument(data) { ... },               // POST /api/documents
    async getDocument(id) { ... },                    // GET /api/documents/:id
    async updateDocument(id, data) { ... },           // PUT /api/documents/:id
    async deleteDocument(id) { ... }                  // DELETE /api/documents/:id
};
```

### 7.3 使用示例

```javascript
// 创建文档
const doc = await API.createDocument({
    filename: 'my_doc',
    functions: 'func_init, func_process',
    views: 'view_list',
    modules: 'module_core'
});

// 获取所有文档
const docs = await API.getDocuments();

// 更新文档
await API.updateDocument(doc.id, { filename: 'renamed_doc' });

// 删除文档
await API.deleteDocument(doc.id);
```

### 7.4 错误处理

`_request` 方法内部捕获异常并在控制台输出：

```javascript
catch (error) {
    console.error(`[API] ${options.method || 'GET'} ${url} 失败:`, error);
    throw error;
}
```

调用方应使用 `try/catch` 或 `.catch()` 处理错误。

### 7.5 脚本引用顺序

各页面的脚本引入顺序：

| 页面 | 脚本引用顺序 |
|------|-------------|
| `index.html` | `api.js` → `script.js` |
| `cli.html` | `script.js` → `api.js` → `cli.js` |
| `cli-pndesign.html` | `script.js` |
| `loginfo.html` | `script.js` |
| `files.html` | `script.js` |

---

## 八、页面导航关系

```mermaid
graph TD
    A["index.html<br/>首页（便捷入口）"] -->|“CLI 卡片”| B["cli.html<br/>CLI > 文件"]
    A -->|“LogInfo 卡片”| D["loginfo.html<br/>LogInfo"]
    A -->|“Files 卡片”| E["files.html<br/>Files"]
    B -->|“PN设计 标签”| C["cli-pndesign.html<br/>CLI > PN设计"]
    C -->|“文件 标签”| B
    B -->|“确认创建文档”| F["cli-doc.html?id=N<br/>文档详情（第三层）"]
    F -->|“返回 CLI”| B
    B -->|“返回”| A
    C -->|“返回”| A
    D -->|“返回”| A
    E -->|“返回”| A
```

### CLI 页面内部交互流程

```mermaid
graph LR
    A["点击 新添 按钮"] -->|"add .open"| B["侧面板展开"]
    B --> C["填写文件名"]
    B --> D["点击 录入 按钮"]
    D -->|"add .open"| E["弹窗显示（100 个可展开选项）"]
    E --> E1["点击 + 展开小项"]
    E --> F["勾选选项 / 小项"]
    E --> E2["搜索过滤（自动展开匹配组）"]
    F --> G["点击 确认"]
    G -->|"更新 display"| H["显示已选值"]
    G -->|"remove .open"| I["弹窗关闭"]
    B --> J["点击 确认 按钮"]
    J -->|"API.createDocument"| K["保存到后端"]
    K -->|"redirect"| L["cli-doc.html（文档详情）"]
    B --> M["点击 取消 按钮"]
    M -->|"remove .open"| N["侧面板收起"]
```

---

## 九、公共模板

### 9.1 所有页面共享的 Navbar

```html
<nav class="navbar">
  <a href="index.html" class="logo">
    <div class="logo-icon">PN</div>
    <span class="logo-text">PNSYS</span>
  </a>
  <div class="nav-right">
    <span class="nav-time" id="navTime"></span>
  </div>
</nav>
```

### 9.2 所有页面共享的 Footer

```html
<footer class="footer">&copy; 2026 PNSYS &mdash; CLI 信息录入系统</footer>
```

### 9.3 所有页面共享的 Script 引用

```html
<script src="script.js"></script>
<!-- CLI 页面额外引入 -->
<script src="api.js"></script>
<script src="cli-data.js"></script>
<script src="cli.js"></script>
```

### 9.4 子页面标准头部

```html
<div class="subpage-header">
  <a href="index.html" class="back-btn">
    <svg><!-- 左箭头 --></svg>
    返回
  </a>
  <h1 class="subpage-title">页面标题</h1>
</div>
```

### 9.5 标签栏模板（CLI 子页面专用）

```html
<div class="tab-bar">
  <a href="目标页面.html" class="tab-item [active]" id="tab-xxx">
    <svg><!-- 图标 --></svg>
    标签名
  </a>
  <!-- 更多标签... -->
</div>
```

> **注意**：当前页面的标签需添加 `active` 类。

### 9.6 操作按钮栏模板

```html
<div class="action-bar">
  <button class="action-btn" id="btn-xxx">
    <svg><!-- 图标 --></svg>
    按钮文字
  </button>
  <!-- 更多按钮... -->
</div>
```

### 9.7 侧面板模板

```html
<aside class="side-panel" id="面板ID">
  <div class="panel-header">
    <h2 class="panel-title">
      <svg><!-- 图标 --></svg>
      面板标题
    </h2>
    <button class="panel-close-btn" id="关闭按钮ID" title="关闭面板">
      <svg><!-- ✕ 图标 --></svg>
    </button>
  </div>
  <div class="panel-body">
    <!-- 表单行 -->
    <div class="form-row">
      <label class="form-label" for="input-xxx">标签</label>
      <input type="text" class="form-input" id="input-xxx" placeholder="提示文字..." />
    </div>
    <!-- 选择器行 -->
    <div class="form-row">
      <label class="form-label">标签</label>
      <div class="form-selector">
        <span class="selector-display" id="display-xxx">未选择</span>
        <button class="selector-btn" id="btn-select-xxx" data-modal="modal-xxx">
          <svg><!-- + 图标 --></svg>
          录入
        </button>
      </div>
    </div>
  </div>
</aside>
```

### 9.8 勾选框弹窗模板

```html
<div class="modal-overlay" id="modal-xxx">
  <div class="modal-box">
    <div class="modal-header">
      <h3 class="modal-title">弹窗标题</h3>
      <button class="modal-close" data-close-modal="modal-xxx">
        <svg><!-- ✕ 图标 --></svg>
      </button>
    </div>
    <div class="modal-body" id="checklist-xxx">
      <label class="checkbox-item"><input type="checkbox" value="value1" /> 选项1</label>
      <label class="checkbox-item"><input type="checkbox" value="value2" /> 选项2</label>
      <!-- 更多选项... -->
    </div>
    <div class="modal-footer">
      <button class="modal-cancel" data-close-modal="modal-xxx">取消</button>
      <button class="modal-confirm" data-confirm="xxx">确认</button>
    </div>
  </div>
</div>
```

> **约定**：弹窗的 `data-confirm` 值 `xxx` 需与 `checklist-xxx`、`display-xxx`、`modal-xxx` 保持一致，以便 `cli.js` 自动关联。

---

## 十、ID 与命名规范

### 10.1 已使用的 ID

| ID | 所在页面 | 元素 |
|----|---------|------|
| `navTime` | 全部 | 导航栏时钟 |
| `entry-cli` | index.html | CLI 卡片 |
| `entry-loginfo` | index.html | LogInfo 卡片 |
| `entry-files` | index.html | Files 卡片 |
| `tab-files` | cli.html / cli-pndesign.html | 文件标签 |
| `tab-pndesign` | cli.html / cli-pndesign.html | PN设计标签 |
| `btn-add` | cli.html | 新添按钮 |
| `btn-delete` | cli.html | 删除按钮 |
| `btn-import` | cli.html | 导入按钮 |
| `btn-export` | cli.html | 导出按钮 |
| `createDocPanel` | cli.html | 创建文档侧面板 |
| `panelCloseBtn` | cli.html | 面板关闭按钮 |
| `input-filename` | cli.html | 文件名输入框 |
| `display-functions` | cli.html | 函数名显示区 |
| `btn-select-functions` | cli.html | 函数名录入按钮 |
| `display-views` | cli.html | 视图显示区 |
| `btn-select-views` | cli.html | 视图录入按钮 |
| `display-modules` | cli.html | 模组显示区 |
| `btn-select-modules` | cli.html | 模组录入按钮 |
| `modal-functions` | cli.html | 函数列表弹窗 |
| `checklist-functions` | cli.html | 函数勾选区 |
| `modal-views` | cli.html | 视图列表弹窗 |
| `checklist-views` | cli.html | 视图勾选区 |
| `modal-modules` | cli.html | 模组选择弹窗 |
| `checklist-modules` | cli.html | 模组勾选区 |
| `panelOverlay` | cli.html | 侧面板遮罩层 |
| `panelCancelBtn` | cli.html | 面板取消按钮 |
| `panelConfirmBtn` | cli.html | 面板确认按钮 |
| `docTitle` | cli-doc.html | 文档页面标题 |
| `docContent` | cli-doc.html | 文档内容容器 |
| `docLoading` | cli-doc.html | 加载提示 |

### 10.2 命名规则

- **页面文件**：`功能名.html`（如 `cli.html`），子标签页用 `功能名-标签名.html`（如 `cli-pndesign.html`）
- **CSS 类名**：短横线命名（如 `quick-card`、`action-btn`、`side-panel`、`modal-overlay`）
- **ID 命名**：`用途-名称` 格式（如 `entry-cli`、`btn-add`、`tab-files`、`modal-functions`、`display-views`、`checklist-modules`）
- **data 属性**：
  - `data-modal`：关联的弹窗 ID
  - `data-close-modal`：需关闭的弹窗 ID
  - `data-confirm`：确认提交的类型名（与 ID 后缀一致）

---

## 十一、新增内容指南

### 11.1 在首页添加新的便捷入口卡片

在 `index.html` 的 `.quick-access-grid` 中添加：

```html
<a href="新页面.html" class="quick-card animate-in" id="entry-新名称">
  <div class="card-icon">
    <svg><!-- 图标 SVG --></svg>
  </div>
  <span class="card-label">显示名称</span>
</a>
```

> 如果超过 3 个卡片，可修改 `style.css` 中 `.quick-access-grid` 的 `grid-template-columns`。

### 11.2 为 CLI 添加新的标签页

1. 创建新 HTML 文件，如 `cli-newtab.html`
2. 复制 `cli.html` 结构，修改标签栏中的 `active` 类
3. 在所有 CLI 相关页面的 `.tab-bar` 中添加新标签链接

### 11.3 在操作按钮栏添加新按钮

在 `.action-bar` 中添加：

```html
<button class="action-btn" id="btn-新操作">
  <svg><!-- 图标 --></svg>
  按钮文字
</button>
```

### 11.4 创建新的二层子页面

1. 创建新 HTML 文件
2. 复制 Navbar + Footer + Script 公共模板
3. 添加 `.subpage-header`（返回按钮 + 标题）
4. 根据需要添加标签栏 / 操作按钮栏 / 内容区
5. 在 `index.html` 中添加对应的入口卡片

### 11.5 添加新的 CSS 变量/组件

在 `style.css` 的 `:root` 中添加新变量，在对应注释分区中添加新组件样式。

### 11.6 添加新的 JS 功能

在 `script.js` 中追加全局函数，或创建新的 JS 文件（如 `xxx.js`）并在对应 HTML 中引入。

### 11.7 在侧面板中添加新的表单行

参考 9.7 侧面板模板，在 `.panel-body` 中添加新的 `.form-row`：
- 纯文本输入：使用 `.form-input`
- 选择器输入：使用 `.form-selector`（需同时添加对应的弹窗 HTML + 在 `cli.js` 注册 `data-confirm` 映射）

### 11.8 在弹窗中添加新的勾选选项

在对应弹窗的 `.modal-body` 中添加：

```html
<label class="checkbox-item"><input type="checkbox" value="新值" /> 显示文字</label>
```

> `cli.js` 会自动收集所有已勾选的 checkbox，无需修改 JS 代码。

### 11.9 添加新的 API 端点

1. 在 `server.py` 中添加新的路由函数：

```python
@app.route('/api/新资源', methods=['GET'])
def get_新资源():
    conn = get_db()
    rows = conn.execute('SELECT * FROM 新表').fetchall()
    conn.close()
    return jsonify([row_to_dict(r) for r in rows])
```

2. 在 `api.js` 中添加对应的前端方法：

```javascript
async get新资源() {
    return this._request('/新资源');
}
```

### 11.10 添加新的数据库表

在 `server.py` 的 `init_db()` 函数中追加新的 `CREATE TABLE IF NOT EXISTS` 语句。服务器重启后自动创建新表。

---

## 十二、SVG 图标参考

本项目使用的 SVG 图标均为 Feather Icons 风格（`stroke` 线条风格，24×24 viewBox）。

| 图标用途 | SVG 路径关键元素 |
|---------|-----------------|
| 终端（CLI） | `<polyline points="4 17 10 11 4 5">` + `<line x1="12" y1="19" x2="20" y2="19">` |
| 文档（LogInfo） | `<path d="M14 2H6a2...">` + `<polyline points="14 2 14 8 20 8">` |
| 文件夹（Files） | `<path d="M22 19a2...h5l2 3h9a2...">` |
| 信息（PN设计） | `<circle cx="12" cy="12" r="10">` + `<path d="M12 16v-4">` + `<path d="M12 8h.01">` |
| 加号（新添/录入） | `<line x1="12" y1="5" x2="12" y2="19">` + `<line x1="5" y1="12" x2="19" y2="12">` |
| 垃圾桶（删除） | `<polyline points="3 6 5 6 21 6">` + `<path d="M19 6v14...">` |
| 下载（导入） | `<path d="M21 15v4...">` + `<polyline points="7 10 12 15 17 10">` |
| 上传（导出） | `<path d="M21 15v4...">` + `<polyline points="17 8 12 3 7 8">` |
| 左箭头（返回） | `<polyline points="15 18 9 12 15 6">` |
| 关闭（✕） | `<line x1="18" y1="6" x2="6" y2="18">` + `<line x1="6" y1="6" x2="18" y2="18">` |
| 新建文档（面板标题） | `<path d="M14 2H6a2...">` + `<polyline points="14 2 14 8 20 8">` + `<line x1="12" y1="18" x2="12" y2="12">` + `<line x1="9" y1="15" x2="15" y2="15">` |
