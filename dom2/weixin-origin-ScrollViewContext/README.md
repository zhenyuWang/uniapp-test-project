# weixin-origin-ScrollViewContext

使用微信小程序原生 JavaScript、WXML、WXSS 和 JSON，演示 `triggerRefresh()`、`closeRefresh()`、`triggerTwoLevel()` 和 `closeTwoLevel()`。无 npm 依赖，无需构建，不请求网络。

## 运行

1. 在微信开发者工具中导入当前目录，项目类型选择“小程序”。
2. 使用 `project.config.json` 中配置的小程序 AppID；需要真机预览时，请确认当前微信账号具有该 AppID 的开发权限。
3. 本示例采用 Skyline 渲染，默认调试基础库为 `3.7.6`。在“详情 → 本地设置”中确认已开启 Skyline 渲染调试；如需切换基础库，请选择 `3.0.2` 及以上。
4. 点击编译，打开 `pages/index/index`。真机建议使用安卓 / iOS 微信 `8.0.40` 及以上版本。

## 操作

- 点击“触发刷新”：调用 `triggerRefresh({ duration })`，触发列表下拉刷新。
- 切换 `0 / 300 / 800 ms`：比较 API 下拉动画时长；它与模拟取数的 1.5 秒耗时相互独立。
- 默认在收到 `refresherrefresh` 后等待 1.5 秒，更新 12 条本地数据，并调用 `closeRefresh()`。
- 关闭“1.5 秒后自动完成”再触发刷新，可观察持续刷新状态；点击“结束刷新”更新数据并关闭刷新。
- 将列表滚动到顶部后手势下拉，也会走同一套刷新逻辑。
- 观察已完成次数、列表批次、更新时间和最近事件。刷新过程中禁止再次触发；页面卸载时清理定时器。

事件日志按最新事件在前排列。典型调用顺序为：`triggerRefresh` → `refresherrefresh` → 数据更新 → `closeRefresh` → `refresherrestore`。

## triggerTwoLevel / closeTwoLevel 示例

从首页点击“查看 triggerTwoLevel / closeTwoLevel 示例”，进入 `pages/two-level/index`。

- 点击“打开二级”，直接调用原生 `triggerTwoLevel({ duration, easingFunction: 'ease' })`。
- 点击“关闭二级”或面板内的“调用 closeTwoLevel”，直接调用 `closeTwoLevel({ duration, easingFunction: 'ease' })`。
- 可选择 `0 / 500 / 1000 ms`，比较打开、关闭动画。
- 滚动到顶部后下拉：刷新阈值为 `45px`，二级阈值为 `150px`；二级内允许滑动关闭，关闭阈值为 `80px`。
- 默认开启二级开关。关闭“开启下拉二级”后，可单独观察普通刷新区域在不同平台的露出表现。
- 普通手势刷新在 1 秒后调用 `closeRefresh()`，不与二级打开混为一谈。

该页绑定 `refresherstatuschange`，显示 `event.detail.status` 的原始数值与名称：

| 状态 | 含义 |
| --- | --- |
| `0 / Idle` | 空闲，已关闭二级 |
| `1 / CanRefresh` | 达到普通刷新阈值 |
| `2 / Refreshing` | 正在普通刷新 |
| `3 / Completed` | 普通刷新完成 |
| `4 / Failed` | 刷新失败 |
| `5 / CanTwoLevel` | 达到二级阈值，尚未打开 |
| `6 / TwoLevelOpening` | 正在打开二级 |
| `7 / TwoLeveling` | 二级已打开 |
| `8 / TwoLevelClosing` | 正在关闭二级 |

只有收到原生 `TwoLeveling (7)` 才显示“二级已打开”，收到 `Idle (0)` 才确认关闭；不会通过设置 `refresher-two-level-triggered` 来模拟调用成功。等待状态事件超时或缺少 API 时会显示错误提示。

下拉时即使完整露出绿色区域，也不等于进入二级，应结合原生状态判断。二级区域与容器均高 `160px`，可与 uni-app x 的 ScrollViewContext 示例对照。

## 核心代码

页面源码位于 `pages/index/`，包含 `index.js`、`index.wxml`、`index.wxss` 和 `index.json`。

```xml
<scroll-view
  id="demo-scroll-view"
  type="list"
  scroll-y="{{true}}"
  enhanced="{{true}}"
  refresher-enabled="{{true}}"
  bindrefresherrefresh="onRefresherRefresh"
  bindrefresherrestore="onRefresherRestore"
/>
```

`scroll-view` 需要明确的可用高度。本例页面是纵向 flex 布局，列表通过 `height: 0; flex: 1` 占据剩余高度。

```js
// onReady 后取得增强 scroll-view 的原生上下文。
wx.createSelectorQuery()
  .select('#demo-scroll-view')
  .node()
  .exec(result => {
    this.scrollViewContext = result[0].node
  })

// 按钮中触发。
this.scrollViewContext.triggerRefresh({ duration: 300 })

// 在 refresherrefresh 事件中开始异步取数，完成后关闭刷新。
this.scrollViewContext.closeRefresh()
```

`triggerRefresh` 从基础库 `3.0.0` 开始支持，可传入 `duration`（默认 300）和 `easingFunction`（默认 `ease`），无 `success` / `fail` 回调。本例通过 `refresherrefresh` 事件确认刷新开始，没有绑定 `refresher-triggered` 来代替 API 调用。若 Context 不支持接口或等待事件超时，页面会给出提示。

## 官方参考

- [ScrollViewContext.triggerRefresh](https://developers.weixin.qq.com/miniprogram/dev/api/ui/scroll/ScrollViewContext.triggerRefresh.html)
- [ScrollViewContext.closeRefresh](https://developers.weixin.qq.com/miniprogram/dev/api/ui/scroll/ScrollViewContext.closeRefresh.html)
- [ScrollViewContext.triggerTwoLevel](https://developers.weixin.qq.com/miniprogram/dev/api/ui/scroll/ScrollViewContext.triggerTwoLevel.html)
- [ScrollViewContext.closeTwoLevel](https://developers.weixin.qq.com/miniprogram/dev/api/ui/scroll/ScrollViewContext.closeTwoLevel.html)
- [scroll-view 组件](https://developers.weixin.qq.com/miniprogram/dev/component/scroll-view.html)
- [Skyline 环境准备](https://developers.weixin.qq.com/miniprogram/dev/framework/runtime/skyline/migration/)
- [微信官方下拉二级示例](https://github.com/wechat-miniprogram/awesome-skyline/tree/main/examples/refresher-two-level)
