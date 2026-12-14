## 框架方面的问题

### 缺少的全局对象 @郭胜强
- [x] UniInputEvent pages/directive/v-model/v-model-options.test.js

### 造成崩溃的页面 @郭胜强
- pages/built-in/component/keep-alive/keep-alive 需要进入页面点下面的 show Counter 或者 show Message 切换组件
- pages/built-in/component/teleport/teleport 进入页面退出
- pages/reactivity/core/watch-effect/watch-effect 进入页面
- pages/reactivity/core/watch-post-effect/watch-post-effect 进入页面 3.7 新增

### 缺少的 API @王振法
- [x] page.viewToTempFilePath（截图所需）
- fileSystemManager 不支持 encoding base64,已把相关逻辑给到晓航，需要其进行集成支持

## 项目方面的问题 @王振法
- [x] pages/component-instance/methods/call-method-easycom-uni-modules page.$("#isNumListValid") is null
- [x] pages/lifecycle/page/page.test.js 使用到的 pullDownRefresh pageScrollTo 不支持
- pages/lifecycle/component/component-options.test.js 断言失败 生命周期支持还不完整
- pages/lifecycle/component/component-composition.test.js 断言失败 生命周期支持还不完整
- [x] pages/directive/v-show/v-show.test.js 断言失败 harmony 中 el.style 不能通过索引访问 key value, 只能 getPropertyValue, 应该框架拉齐，强哥已修复
- [x] pages/directive/v-model/v-model-options.test.js 断言失败 harmony 不支持 number 修饰符，已规避
- pages/directive/v-bind/v-bind.test.js 断言失败 3.5 测试好了
- [x] pages/directive/v-on/v-on.test.js 断言失败 对 ios 平台有条件编译，补充 harmony 测试通过
- [x] pages/examples/multiple-style-script/multiple-style-script.test.js 断言失败 3.5 测试好了
- [x] pages/built-in/special-elements/component/component.test.js 获取 .component-bar 失败, 自动化测试框架期望的 querySelectorAll 返回值是个数组，harmony 找不到返回 null, 已调整 harmony 框架逻辑
- [x] pages/render-function/cloneVNode/cloneVNode.test.js 断言失败 3.5 测试好了

## 3.5 数组 push 不触发响应式了，导致新增断言失败，已反馈亚琪 3.7 回归测试已修复
- pages/render-function/mergeProps/mergeProps.test.js
- pages/render-function/render/render.test.js
- pages/reactivity/core/watch-sync-effect/watch-sync-effect.test.js
- pages/reactivity/core/watch/watch-composition.test.js
- pages/reactivity/core/watch/watch-options.test.js
- pages/reactivity/core/ref/ref.test.js
- pages/reactivity/core/computed/computed.test.js
- pages/reactivity/core/reactive/reactive.test.js
- pages/reactivity/core/watch-post-effect/watch-post-effect.test.js