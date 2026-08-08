# hero-section Specification

## Purpose

定义个人品牌站首屏 Hero Section 的可观察行为：全屏居中展示个人身份信息，叠加科技感渐变与粒子背景，并保证响应式、无障碍与性能预算下的正确表现。

## Requirements

### Requirement: 全屏布局与内容居中

Hero Section SHALL 占据不小于完整视口的高度，并在其中垂直、水平居中展示内容。页面 MUST 有且仅有一个 `h1`，即 Hero 中的名字。

#### Scenario: 桌面端首屏展示

- **GIVEN** 用户在桌面浏览器访问站点
- **WHEN** 页面加载完成
- **THEN** Hero 占满首屏视口高度，名字、职业、一句话介绍在视口中垂直水平居中

#### Scenario: 窄屏移动端展示

- **GIVEN** 用户在宽度 375px 的移动设备访问站点
- **WHEN** 页面加载完成
- **THEN** 三项内容仍保持居中，文字自动换行且不溢出屏幕

#### Scenario: 边界——超矮视口（横屏手机）

- **GIVEN** 视口高度不足 400px（如手机横屏）
- **WHEN** 内容自然高度超过视口高度
- **THEN** Hero 高度随内容撑开，页面可正常滚动，内容不被裁剪或遮挡

### Requirement: 个人信息展示

Hero Section SHALL 从集中式站点配置读取并展示名字、职业、一句话介绍三项内容。

#### Scenario: 首访展示配置内容

- **GIVEN** 站点配置中已配置名字、职业与一句话介绍
- **WHEN** 用户访问页面
- **THEN** 页面依次展示配置中的名字（`h1`）、职业与一句话介绍

### Requirement: 渐变背景

Hero Section SHALL 以 CSS 渐变作为背景底层，亮色与暗色主题各有一套配色方案，主题切换时渐变随之变化。

#### Scenario: 亮色主题渐变

- **GIVEN** 当前为亮色主题
- **WHEN** 用户查看 Hero
- **THEN** 背景呈现亮色主题的渐变色

#### Scenario: 暗色主题渐变

- **GIVEN** 当前为暗色主题
- **WHEN** 用户查看 Hero
- **THEN** 背景呈现暗色主题的渐变色

### Requirement: 粒子背景叠加

Hero Section SHALL 在渐变底层之上叠加 Canvas 粒子效果；粒子 MUST 仅做缓慢运动，MUST NOT 包含入场、滚动触发、hover 等任何交互动效。粒子层 MUST 为纯装饰性：不响应指针事件、对辅助技术隐藏，且不干扰上层内容的任何交互与选中。

#### Scenario: 粒子缓慢运动

- **GIVEN** 用户在正常环境下查看 Hero
- **WHEN** 页面处于可见状态
- **THEN** 粒子在渐变背景之上缓慢移动，不响应鼠标移动、点击或滚动

#### Scenario: 粒子层不阻挡交互

- **GIVEN** 粒子层覆盖整个 Hero
- **WHEN** 用户选中或点击 Hero 内的文字内容
- **THEN** 交互与文字选中行为与无粒子层时一致

#### Scenario: 边界——用户偏好减少动态效果

- **GIVEN** 系统开启了 `prefers-reduced-motion`
- **WHEN** 页面加载
- **THEN** 不渲染粒子动画，背景仅保留静态渐变，页面其余内容正常展示

#### Scenario: 边界——窗口尺寸变化

- **GIVEN** 页面正在展示粒子背景
- **WHEN** 用户调整窗口大小或旋转设备屏幕
- **THEN** 粒子画布适配新的可视尺寸，无拉伸变形或空白区域

### Requirement: 性能与耗电控制

粒子动画 SHALL 在无需展示时停止运行，以守住首屏加载 < 2 秒的性能预算并避免后台耗电。粒子的渲染 MUST NOT 阻塞首屏文字内容的呈现。

#### Scenario: 边界——标签页切换到后台

- **GIVEN** 粒子动画正在运行
- **WHEN** 用户切换到其他标签页
- **THEN** 粒子动画暂停；切回标签页后恢复

#### Scenario: 边界——Hero 滚出视口

- **GIVEN** 页面高度超过一屏且粒子动画正在运行
- **WHEN** 用户滚动页面使 Hero 完全离开视口
- **THEN** 粒子动画暂停；滚回后恢复

#### Scenario: 首屏文字优先呈现

- **GIVEN** 用户首次访问站点
- **WHEN** 页面加载
- **THEN** 名字、职业、一句话介绍的呈现不依赖粒子画布是否初始化完成

### Requirement: 文字可读性

Hero 内容文字与背景之间 SHALL 在亮、暗两套主题下均保持满足 WCAG AA 的对比度（正文不低于 4.5:1，大号文字不低于 3:1）。

#### Scenario: 两套主题下的对比度

- **GIVEN** 粒子在文字后方移动
- **WHEN** 分别在亮色与暗色主题下查看 Hero
- **THEN** 名字、职业、一句话介绍均清晰可读，对比度满足 WCAG AA

### Requirement: CTA 按钮锚点跳转

Hero Section 内容层 SHALL 在个人信息之下展示一个 CTA 按钮，点击后 SHALL 锚点滚动至项目展示区（`#projects`）。按钮 MUST 为语义化按钮元素、可通过键盘聚焦与激活，且页面 MUST 仍保持有且仅有一个 `h1`。

#### Scenario: 点击 CTA 滚动至项目展示区

- **GIVEN** 用户在首屏查看 Hero Section
- **WHEN** 用户点击 CTA 按钮
- **THEN** 页面滚动至项目展示区，且项目展示区标题不被固定导航栏遮挡

#### Scenario: 键盘激活 CTA

- **GIVEN** 用户使用键盘浏览首屏
- **WHEN** 焦点位于 CTA 按钮且按下 Enter 或 Space
- **THEN** 触发与鼠标点击一致的锚点滚动行为，按钮呈现清晰可见的焦点样式

#### Scenario: 边界——用户偏好减少动态效果

- **GIVEN** 系统开启了 `prefers-reduced-motion`
- **WHEN** 用户点击 CTA 按钮
- **THEN** 页面立即定位至项目展示区，不执行平滑滚动动画

#### Scenario: 边界——超矮视口下的布局

- **GIVEN** 视口高度不足 400px（如手机横屏）
- **WHEN** Hero 内容（含 CTA 按钮）自然高度超过视口高度
- **THEN** Hero 高度随内容撑开，CTA 按钮不被裁剪或遮挡，页面可正常滚动
