# top-navbar Specification

## Purpose

定义个人品牌站顶部固定导航栏的行为契约：品牌标识与导航链接的布局、点击后的平滑滚动定位、毛玻璃背景效果，以及在响应式、主题切换、减少动态效果偏好与锚点遮挡等边界条件下的正确表现。

## Requirements

### Requirement: 顶部固定与整体布局

导航栏 SHALL 固定在视口顶部并横跨整页宽度，页面滚动时 MUST 始终悬浮可见。导航栏 MUST 呈现左右两栏布局：左侧为个人品牌标识，右侧为导航链接区。导航栏 MUST NOT 遮挡或阻断页面其他内容的正常交互。

#### Scenario: 滚动时保持固定

- **GIVEN** 用户在任意页面位置
- **WHEN** 用户向下或向上滚动页面
- **THEN** 导航栏始终固定在视口顶部，不随内容滚出视口

#### Scenario: 左右布局呈现

- **GIVEN** 用户在桌面浏览器访问站点
- **WHEN** 页面加载完成
- **THEN** 导航栏左侧显示品牌标识，右侧依次显示"首页""项目""联系我"三个链接

### Requirement: 品牌标识展示

导航栏左侧 SHALL 展示站点配置中的个人名字作为文字 Logo。点击品牌标识 SHALL 等同于点击"首页"，定位到页面顶部的 Hero Section。

#### Scenario: 展示配置的名字

- **GIVEN** 站点配置中已配置个人名字
- **WHEN** 页面加载完成
- **THEN** 导航栏左侧展示该名字

#### Scenario: 点击品牌标识回到首页

- **GIVEN** 用户已滚动到页面下方
- **WHEN** 用户点击导航栏左侧的品牌标识
- **THEN** 页面平滑滚动回到 Hero Section 顶部

### Requirement: 平滑滚动导航

点击导航链接 SHALL 平滑滚动到对应 section，MUST NOT 触发整页刷新或路由跳转。页面 MUST 存在与三个链接一一对应的滚动目标 section（"项目""联系我"可为占位 section）。

#### Scenario: 点击链接切换 section

- **GIVEN** 用户当前位于 Hero Section
- **WHEN** 用户点击"项目"链接
- **THEN** 页面平滑滚动到"项目" section，期间无页面刷新

#### Scenario: 依次切换各 section

- **GIVEN** 用户在任意位置
- **WHEN** 用户依次点击"首页""项目""联系我"
- **THEN** 每次点击均平滑滚动到对应 section，滚动过程连贯无跳变

#### Scenario: 边界——点击当前所在 section 的链接

- **GIVEN** 用户当前已位于"项目" section
- **WHEN** 用户再次点击"项目"链接
- **THEN** 页面滚动定位到该 section 的锚点顶部，不产生错误或页面异常

### Requirement: 锚点定位不被导航栏遮挡

滚动目标 section 的定位 MUST 预留固定导航栏的高度，目标 section 的顶部内容 MUST NOT 被导航栏遮挡。

#### Scenario: 定位后内容可见

- **GIVEN** 用户点击"联系我"链接
- **WHEN** 滚动定位完成
- **THEN** "联系我" section 的顶部内容完整可见，未被导航栏遮挡

#### Scenario: 边界——直接携带 hash 访问

- **GIVEN** 用户通过带 `#projects` 的 URL 直接访问站点
- **WHEN** 页面加载完成
- **THEN** 页面定位到"项目" section，且其顶部内容未被导航栏遮挡

### Requirement: 毛玻璃背景效果

导航栏 SHALL 采用半透明背景叠加背景模糊（frosted glass）效果：页面内容从导航栏下方滚过时，导航栏区域内的内容呈现模糊状态。导航栏 MUST 在亮、暗两套主题下各有一套适配的半透明配色。

#### Scenario: 滚动经过时的毛玻璃效果

- **GIVEN** 页面高度超过一屏
- **WHEN** 用户滚动页面使内容从导航栏下方经过
- **THEN** 导航栏背景保持半透明，其下方经过的内容在导航栏区域内呈现模糊效果，导航文字始终清晰可读

#### Scenario: 主题切换联动

- **GIVEN** 导航栏正在展示毛玻璃背景
- **WHEN** 用户切换亮/暗主题
- **THEN** 导航栏的半透明背景与文字颜色切换为对应主题的配色，毛玻璃效果保持

### Requirement: 响应式适配

导航栏 SHALL 在桌面与移动端均完整展示三个导航链接，MUST NOT 出现链接被截断、换行溢出或不可点击的情况。

#### Scenario: 边界——窄屏移动端展示

- **GIVEN** 用户在宽度 375px 的移动设备访问站点
- **WHEN** 页面加载完成
- **THEN** 左侧品牌标识与右侧三个链接均在导航栏内完整可见、可点击，不溢出屏幕

#### Scenario: 边界——窗口尺寸变化

- **GIVEN** 导航栏正在展示
- **WHEN** 用户调整浏览器窗口宽度
- **THEN** 导航栏保持横跨视口顶部的完整布局，链接始终可点击

### Requirement: 减少动态效果偏好

当系统开启 `prefers-reduced-motion` 时，导航定位 SHALL 降级为直接跳转，MUST NOT 执行平滑滚动动画。

#### Scenario: 边界——减少动态效果下的导航

- **GIVEN** 系统开启了 `prefers-reduced-motion`
- **WHEN** 用户点击任意导航链接
- **THEN** 页面直接定位到目标 section，无滚动动画，定位结果与平滑滚动一致

### Requirement: 键盘可访问性与对比度

导航栏 MUST 作为语义化的导航区域呈现，所有链接 MUST 可通过键盘聚焦且具备可见的焦点样式。导航文字与背景的对比度 SHALL 在亮、暗主题下均满足 WCAG AA（不低于 4.5:1）。

#### Scenario: 键盘用户操作导航

- **GIVEN** 用户仅使用键盘
- **WHEN** 用户通过 Tab 依次聚焦导航链接并按下 Enter
- **THEN** 焦点样式可见，页面平滑滚动到对应 section

#### Scenario: 两套主题下的可读性

- **GIVEN** 导航栏覆盖在不同背景内容之上
- **WHEN** 分别在亮色与暗色主题下查看导航栏
- **THEN** 品牌标识与导航链接文字均清晰可读，对比度满足 WCAG AA
