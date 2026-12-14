# ScrollViewContext 蒸汽模式验收

验收日期：2026-10-20。工程配置为 App Vapor / bytecode，HBuilderX 为 `5.33.2026102003-dev`。验收对象包含 `scroll-view`、`list-view`、`waterflow`，所有结论均以实际安装的基座为准。设备、基座和测试源码 SHA-256 见 [environment.json](environment.json)。

## 预期与覆盖

预期依据是本地 `uvue-jsframework/types/@dcloudio/uni-app-x/types/native/ScrollViewContext.d.ts`。新增选项的源码声明与标准基座可能处于不同版本，本报告分别记录实际行为，不将源码存在视为设备通过。

| 接口 | 自动化验收 |
| --- | --- |
| node().exec / node(callback).exec | 方法存在；获取后可调用；写入属性后两种方式重新获取并读回 |
| bounces / showScrollbar / scrollEnabled / pagingEnabled | 未显式设置的默认值；true/false 立即读回；重新获取后读回 |
| scrollTo | 单轴、双轴、保留省略坐标、空对象、负值、越界、事件坐标、禁用手势时程序化滚动 |
| animated / duration / velocity | 默认动画、显式动画、零/负时长、覆盖优先级、初速度、动画中间坐标和结束坐标、中断旧动画 |
| scrollIntoView | 旧调用；已渲染条目的 start/center/end/nearest；正/负 offset；容器外与未命中选择器 |
| triggerRefresh / closeRefresh | 默认参数、零时长、五种 easingFunction、none/black/white、事件去重、关闭后位置保留、取消动画 |
| triggerTwoLevel / closeTwoLevel | 默认参数、五种 easingFunction、样式切换、重复调用、取消动画、与普通刷新隔离 |
| 使用前提 | 禁用手势仍可程序化刷新；未开启 refresher-enabled 时不触发；二级功能通过原生属性开启 |
| 原生输入 | 禁用/恢复手势；分页停靠；控制区滚动隔离；禁用/恢复下拉刷新；二级面板实际偏移、开关截图 |

每项保存 `id`、`passed`、`expected`（API 检查）及 `actual`。坐标来自原生元素和 scroll 事件；定位预期依据目标与视口的实际矩形计算。虚拟列表先滚动到目标附近，只定位已渲染条目。失败保留，继续后续检查。

原生输入将页面坐标加上 `uni.getWindowInfo().screenTop` 后转换为屏幕坐标；下拉刷新手势组开启 bounces，并提供足够的拖动距离。二级面板按刷新插槽与视口的实际相交面积验收，要求可见面积覆盖视口高度的 80% 以上；不要求 Harmony 的 scrollTop 变成负值。缺少前置接口的手势检查标为 blocked，避免误记为已经执行。

旧 Android 基座的 screenTop 返回 0，本工程无 tabBar，此时按 screenHeight - windowHeight - windowBottom 补齐顶部距离；本次设备实际为 96px。输入与截图采样使用相同转换，避免把工具栏当作滚动区域，或采样到面板外的背景。

刷新插槽由各容器的原生子节点承载：scroll-view 用 view、list-view 用 list-item、waterflow 用 flow-item（放在内容条目之后），其内部复用 ContextRefresher。二级面板还校验实际截图：视口内 25 个采样点至少 20 个显示绿色刷新面板，容差允许抗锯齿。已有空白截图为 0/25，正常截图为 24/25；节点矩形存在但未绘制内容不会据此通过。

本轮将 scroll-view 的刷新插槽从直接挂载自定义组件改为原生 view 承载，修复了示例在手势刷新结束后打开二级面板出现空白的问题；[修复前截图](regressions/harmony-scroll-view-two-level-before.png)与[修复后截图](harmony/scroll-view-two-level.png)分别为 0/25、24/25。三个容器均保留组件复用，新增结构保障插槽的原生节点归属。

## 执行结果

结论：当前安装基座下，Harmony 在本轮覆盖范围内符合预期；Android、iOS 尚未全部符合预期。

| 平台 | 设备 | 通过 | 失败 | 前置条件阻塞 | 合计 |
| --- | --- | ---: | ---: | ---: | ---: |
| Android | emulator-5554 模拟器 | 147 | 42 | 0 | 189 |
| iOS | iPhone 15 Pro / iOS 17.0 模拟器 | 50 | 118 | 21 | 189 |
| Harmony | FMR0224122000546 真机 | 189 | 0 | 0 | 189 |

| 平台 | 容器 | API 通过/总数 | 原生手势通过/总数 | 阻塞 |
| --- | --- | ---: | ---: | ---: |
| Android | scroll-view | 43/58 | 7/7 | 0 |
| Android | list-view | 43/55 | 7/7 | 0 |
| Android | waterflow | 40/55 | 7/7 | 0 |
| iOS | scroll-view | 20/58 | 0/7 | 7 |
| iOS | list-view | 15/55 | 0/7 | 7 |
| iOS | waterflow | 15/55 | 0/7 | 7 |
| Harmony | scroll-view | 58/58 | 7/7 | 0 |
| Harmony | list-view | 55/55 | 7/7 | 0 |
| Harmony | waterflow | 55/55 | 7/7 | 0 |

以上共 567 项场景：386 通过、160 失败、21 阻塞。最终结果及失败明细见 [summary.json](summary.json)；[Android](android/checks.json)、[iOS](ios/checks.json)、[Harmony](harmony/checks.json) 保存逐项记录，同目录 PNG 保存完成状态和二级面板截图。

每端 Jest 将 API 与原生手势分别组织为六个测试，再执行三个首页入口测试；因此 Jest 数量与上述场景数量不同。原始 Jest 结果为 [Android 6 通过 / 3 失败](android/jest-result.json)、[iOS 3 通过 / 6 失败](ios/jest-result.json)、[Harmony 9 通过 / 0 失败](harmony/jest-result.json)。首页三入口在三端均通过。

标准基座发现的版本差异：

- Android：三个容器的 `duration:600`、`velocity:0/1200/-100` 动画在约 150ms 采样时已直接到达 600；默认组件动画另有用例通过，排除了把所有动画一概关闭的测试环境影响。`scrollIntoView` 的 offset/alignment 未按新选项生效，例如 scroll-view 的 start+12 预期约 912，实际约 900。
- iOS：三个容器均缺少 `scrollEnabled`、`pagingEnabled`、`triggerRefresh`、`closeRefresh`、`triggerTwoLevel`、`closeTwoLevel`。list-view、waterflow 的 `bounces=false` 和 `showScrollbar=false` 写入后，立即读取及重新获取仍为 true。duration/velocity、定位选项也未生效。21 项手势检查因前置接口不完整标为 blocked。
- Harmony：本轮所覆盖的属性读写、滚动、定位、刷新、二级开关、原生输入及面板截图全部通过。

iOS 基座内置 JS 的静态检查也确认其滚动方法仍为旧签名。因此不能沿用历史记录给出全项通过；当前基座与本地新接口存在集成版本差异，不能据此断定本地原生源码也有同样问题。

后续应将 Android 的滚动选项实现、iOS 的完整上下文桥接与目标基座同步后，使用本工程相同用例复验。保留失败断言，不能将旧基座忽略选项的行为调整为新接口预期。

## 重跑

在 HBuilderX 中打开工程，选择对应测试文件“运行当前测试到 Android / iOS / Harmony”。CLI 示例（调整应用安装路径和设备 ID）：

```sh
HX=/Applications/HBuilderX-Dev.app/Contents/MacOS/cli
PROJECT="$PWD"
CASE=pages/scroll-view-context/scroll-view-context.test.js
"$HX" uniapp.test app-android --project "$PROJECT" --testcaseFile "$CASE" --device_id emulator-5554 --vapor true --vapor_render_target bytecode
"$HX" uniapp.test app-ios-simulator --project "$PROJECT" --testcaseFile "$CASE" --device_id 59344167-7A50-4235-9AED-BF35DB827461 --vapor true --vapor_render_target bytecode
"$HX" uniapp.test app-harmony --project "$PROJECT" --testcaseFile "$CASE" --device_id FMR0224122000546 --vapor true --vapor_render_target bytecode
node scripts/summarize-scroll-view-context.cjs
```

HBuilderX CLI 即使 Jest 断言失败也可能返回退出码 0；以 Jest 报告及最后的汇总脚本为准。汇总脚本遇到断言失败、阻塞或任一平台/容器/分组结果缺失时返回非零退出码。本轮脚本退出码为 1，三端全部分组记录完整，失败及阻塞数量如上。

手工验收从首页进入三个容器，点击“完整验收”即可查看失败项；默认值检查要求新打开页面。更多控制区提供各属性、动画时长/初速度和可见条目对齐的独立操作。

## 范围限制

- 本轮验收 bytecode；nativecode 编译目标未验收。
- iOS 使用 iOS 17.0 模拟器；Android 使用模拟器；Harmony 使用真机。模拟器结论不替代真机手感验收。
- 曲线检查覆盖参数可用、事件和最终状态；未做逐帧曲线拟合或初速度数值测量。
- bounces 的触觉体验、滚动条颜色/淡出、未渲染条目的定位不计为通过项。
- fastDeceleration、decelerationDisabled 未在当前本地接口声明中提供，未计入已支持项。
- 二级面板使用 `refresher` 插槽，`refresher-two-level-enabled` 暂通过 `setAnyAttribute` 开启；未声明支持组件层二级手势阈值与二级状态事件。
- `scroll-view` 的 API 检查使用二维方向；原生手势检查使用 `direction=vertical`，以覆盖 Harmony 下拉刷新的正向操作。

历史记录 `scroll-view-context-acceptance-20261019.md` 对应此前的本地构建宿主，所引用的临时目录在本轮开始时已不存在，不作为本轮的通过证据。
