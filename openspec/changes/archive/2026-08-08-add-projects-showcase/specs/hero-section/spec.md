## ADDED Requirements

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
