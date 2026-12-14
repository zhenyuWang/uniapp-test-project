## 框架方面的问题

### 缺少的全局对象 @王振法
- [x] UniTouch

### API 问题
- showModal无法在切换页面时关闭
- 使用地理位置有授权弹框, 暂时通过屏蔽相关测试规避
- 保存图片视频有授权弹框, 暂时通过屏蔽相关测试规避
- dialogPage 测试会导致后面的测试超时
- [x] 设备休眠后 socket 会断开,暂时可通过 setInterval 调用命令主动保持设备常亮
- [x] fileSystemManager 无法支持 encoding base64, 导致截图结果无法获取 3.7 已支持
- [x] 截图不支持截 dialogPage、导航栏、tabbar
- [x] 截图不支持设置偏移量
- 截图不支持长图

## 项目方面的问题 @王振法

### 断言失败
- [x] pages/component/textarea/textarea.test.js 3.10 测试通过，但是 auto-height 应该不过才对 @王振法
- [x] pages/component/canvas/canvas.test.js 3.10 测试通过
- [x] pages/component/input/input.test.js 3.10 测试通过
- [x] pages/component/swiper/swiper.test.js 3.10 测试通过
- [x] pages/component/list-view/list-view-children-if-show.test.js 3.10 测试通过
- [x] pages/API/unicloud/unicloud/cloud-function.test.js 运行操作正常，自动化测试应该需要做一些额外处理，比如绑定服务空间之类
- [x] pages/API/get-battery-info/get-battery-info.test.js 3.10 测试通过
- pages/API/choose-location/choose-location.test.js 还不支持，已屏蔽
- [x] pages/component/list-view/list-view-refresh.test.js @王亚琪
- [x] pages/component/scroll-view/scroll-view-refresher.test.js @王亚琪
- [x] pages/component/list-view/list-view.test.js @王亚琪
- [x] pages/component/scroll-view/scroll-view.test.js @王亚琪
- pages/API/create-selector-query/create-selector-query.test.js 自行扩展的webcomponent并非UniElement的子类，待调整 @郭胜强
- [x] pages/API/get-image-info/get-image-info.test.js @王亚琪
- [x] pages/API/storage/storage.test.js @王亚琪
- [x] pages/API/upload-file/upload-file.test.js @王亚琪
- [x] pages/API/request/request.test.js @王亚琪
- [x] pages/API/get-system-info/get-system-info.test.js @王亚琪
- [x] pages/API/get-device-info/get-device-info.test.js @王亚琪
- [x] pages/API/event-bus/event-bus.test.js @王亚琪
- [x] pages/API/save-video-to-photos-album/save-video-to-photos-album.test.js @王亚琪 保存时弹出授权弹框，在无法自动点击允许保存前无法测试此用例，暂时屏蔽
- [x] pages/API/download-file/download-file.test.js uni_module内调用downloadFile测试例未支持鸿蒙平台，已修改提交 @王亚琪
- [x] pages/component/web-view/web-view/web-view-local.test.js @王亚琪
- [x] pages/API/get-current-pages/get-current-pages.test.js @王亚琪 getPageStyle
- pages/component/global-events/touch-events-case.test.js @王振法 program.swipe 不支持
- pages/component/swiper/swiper2.test.js @王振法 program.swipe 不支持
- pages/component/slider/slider-maxValue.test.js @王振法 program.swipe 不支持
- pages/component/scroll-view/scroll-view-custom-refresher-props.test.js @王振法 program.swipe 不支持
- pages/component/web-view/web-view.test.js @王振法 program.tap 不支持
- pages/component/form/form.test.js @王振法 input 需要实现 reset
- pages/component/rich-text/rich-text-complex.test.js @王振法 program.tap 不支持
- pages/component/rich-text/rich-text.test.js @王振法 program.tap 不支持
- pages/API/pull-down-refresh/pull-down-refresh.test.js @王振法 program.swipe 不支持
- [x] pages/API/element-get-attribute/element-get-attribute.test.js getSystemInfo返回的screenWidth少了1像素，已修复 @王亚琪
- [x] pages/API/show-modal/show-modal.test.js
- [x] pages/API/show-toast/show-toast.test.js
- pages/component/video/video.test.js @刘晓航
- [x] pages/API/compress-video/compress-video.test.js getVideoInfo Bug @王亚琪
- pages/API/get-file-system-manager/get-file-system-manager.test.js @刘晓航
- pages/API/compress-image/compress-image.test.js 测试例仅支持安卓端，待调整测试例 @刘晓航
- pages/component/radio/radio.test.js @韩东汛 手动测试通过
- pages/component/progress/progress.test.js @韩东汛 手动测试通过，不支持动画和动画事件
- pages/component/checkbox/checkbox.test.js @韩东汛 手动测试通过
- pages/component/picker-view/picker-view.test.js @韩东汛
- pages/API/element-get-bounding-client-rect-async/element-get-bounding-client-rect-async.test.js @韩东汛 测试通过
- pages/component/map/map.test.js @王伟琪
- pages/component/global-events/global-events.test.js 3.8 新增 @郭胜强
- pages/API/uni-push/uni-push.test.js @林举

### iconRect is undefined 调整条件编译后支持，但是断言失败 3.8
- [x] pages/component/global-events/touch-events.test.js
- [x] pages/component/global-events/touch-events-bubbles.test.js

### page not found
- [x] pages/component/waterflow/waterflow.test.js harmony 不支持
- [x] pages/component/list-view/issue-2199.test.js harmony 不支持
- [x] pages/component/unicloud-db/unicloud-db/mixin-datacom/mixin-datacom.test.js harmony 已放开，待测试
- [x] pages/API/get-current-pages/set-page-style-disable-pull-down-refresh.test.js harmony 不支持
- [x] pages/API/provider/provider.test.js harmony 不支持
- [x] pages/API/set-page-backgroundColorContent/set-page-backgroundColorContent.test.js harmony 不支持
- [x] pages/API/base64/base64.test.js harmony 不支持
- [x] pages/API/get-native-view/element-getnativeview.test.js harmony 不支持
- [x] pages/API/report/report.test.js harmony 不支持
- [x] pages/API/animation-frame/animation-frame.test.js harmony 已放开，待测试
- [x] pages/API/resize-observer/resize-observer.test.js harmony 不支持
- [x] pages/API/element-takesnapshot/element-takesnapshot.test.js 未放开 harmony，已放开
- [x] pages/template/issue-14765/issue-14765.test.js 测试例路径错误，已修正
- [x] pages/component/nested-scroll-header/nested-scroll-header.test.js 3.8 单独运行通过
- [x] pages/component/nested-scroll-body/nested-scroll-body.test.js 3.8 单独运行通过
- [x] pages/API/request-payment/request-payment.test.js 3.8 单独运行通过
