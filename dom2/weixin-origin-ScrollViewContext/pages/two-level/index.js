const STATUS_NAMES = [
  'Idle', 'CanRefresh', 'Refreshing', 'Completed', 'Failed',
  'CanTwoLevel', 'TwoLevelOpening', 'TwoLeveling', 'TwoLevelClosing'
]
const STATUS_TEXT = [
  '空闲，可点击按钮或下拉', '松手刷新，继续下拉进入二级', '普通下拉刷新中',
  '普通刷新已完成', '刷新失败，可重试', '松手进入二级',
  '正在打开二级', '二级面板已打开', '正在关闭二级'
]

function formatTime() {
  const date = new Date()
  return [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map(value => String(value).padStart(2, '0')).join(':')
}

Page({
  data: {
    statusBarHeight: 20,
    sdkVersion: '读取中',
    contextReady: false,
    busy: false,
    twoLevelEnabled: true,
    twoLevelOpen: false,
    twoLevelStage: false,
    duration: 500,
    durationOptions: [0, 500, 1000],
    nativeStatus: -1,
    nativeStatusName: '等待状态事件',
    statusText: '正在获取 ScrollViewContext',
    panelText: '继续下拉进入二级',
    errorMessage: '',
    openCount: 0,
    items: Array.from({ length: 8 }, (_, index) => ({ id: index + 1 })),
    logs: []
  },

  onLoad() {
    this._logId = 0
    this.setData({
      statusBarHeight: wx.getWindowInfo().statusBarHeight,
      sdkVersion: wx.getAppBaseInfo().SDKVersion
    })
  },

  onReady() {
    this.initScrollViewContext()
  },

  onUnload() {
    this._unloaded = true
    this.clearActionTimer()
    clearTimeout(this._refreshTimer)
    this.scrollViewContext = null
  },

  initScrollViewContext() {
    wx.createSelectorQuery().in(this).select('#two-level-scroll').node().exec(result => {
      if (this._unloaded) return
      const context = result && result[0] && result[0].node
      const supported = context && typeof context.triggerTwoLevel === 'function' &&
        typeof context.closeTwoLevel === 'function'
      this.scrollViewContext = supported ? context : null
      this.setData({
        contextReady: Boolean(supported),
        statusText: supported ? '就绪，可点击按钮或下拉' : '当前环境不支持下拉二级 API',
        errorMessage: supported ? '' : '请使用 Skyline 渲染，并确认当前基础库和微信客户端支持 triggerTwoLevel / closeTwoLevel。'
      })
      this.addLog(supported ? '二级面板 Context 已就绪' : '未取得支持二级 API 的 Context')
    })
  },

  onDurationChange(event) {
    if (this.data.busy) return
    this.setData({ duration: Number(event.currentTarget.dataset.duration) })
  },

  onTwoLevelEnabledChange(event) {
    if (this.data.busy || this.data.twoLevelOpen) return
    this.setData({ twoLevelEnabled: event.detail.value })
    this.addLog(`refresher-two-level-enabled = ${event.detail.value}`)
  },

  onTriggerTwoLevel() {
    if (!this.data.contextReady || this.data.busy || this.data.twoLevelOpen || !this.data.twoLevelEnabled) return
    this.callTwoLevelApi('open')
  },

  onCloseTwoLevel() {
    if (!this.data.contextReady || this.data.busy) return
    if (!this.data.twoLevelOpen && !this.data.errorMessage) return
    this.callTwoLevelApi('close')
  },

  callTwoLevelApi(action) {
    const method = action === 'open' ? 'triggerTwoLevel' : 'closeTwoLevel'
    const expectedStatus = action === 'open' ? 'TwoLeveling (7)' : 'Idle (0)'
    clearTimeout(this._refreshTimer)
    this._refreshTimer = null
    this.clearActionTimer()
    this._pendingAction = action
    this.setData({ busy: true, errorMessage: '', statusText: action === 'open' ? '正在通过 API 打开二级' : '正在通过 API 关闭二级' })
    this.addLog(`调用 ${method}({ duration: ${this.data.duration} })`)
    // 先启动超时检查，兼容 duration=0 时同步收到状态事件。
    this._actionTimer = setTimeout(() => {
      if (this._unloaded || this._pendingAction !== action) return
      this.clearActionTimer()
      this.setData({
        busy: false,
        errorMessage: `未收到 ${expectedStatus} 状态，不能确认${action === 'open' ? '打开' : '关闭'}成功。`,
        statusText: '等待原生状态事件超时'
      })
      this.addLog(`${method} 等待状态超时`)
    }, this.data.duration + 3000)
    try {
      // 直接调用原生方法，不绑定 refresher-two-level-triggered 模拟结果。
      const options = { duration: this.data.duration, easingFunction: 'ease' }
      if (action === 'open') {
        this.scrollViewContext.triggerTwoLevel(options)
      } else {
        this.scrollViewContext.closeTwoLevel(options)
      }
    } catch (error) {
      this.clearActionTimer()
      this.setData({ busy: false, errorMessage: error.message || String(error), statusText: `${method} 调用失败` })
      this.addLog(`${method} 调用失败`)
    }
  },

  onRefresherStatusChange(event) {
    if (this._unloaded) return
    const status = Number(event.detail.status)
    if (!Number.isInteger(status) || status < 0 || status >= STATUS_NAMES.length) {
      this.addLog(`未知状态：${JSON.stringify(event.detail)}`)
      return
    }
    const previousStatus = this.data.nativeStatus
    const update = {
      nativeStatus: status,
      nativeStatusName: STATUS_NAMES[status],
      statusText: STATUS_TEXT[status],
      twoLevelStage: status >= 6,
      panelText: status >= 6 ? STATUS_TEXT[status] : status === 2 ? '普通下拉刷新中' : status === 5 ? '松手进入二级' : '继续下拉进入二级'
    }
    if (status === 7) {
      this.clearActionTimer()
      clearTimeout(this._refreshTimer)
      update.busy = false
      update.twoLevelOpen = true
      update.errorMessage = ''
      if (previousStatus !== 7) update.openCount = this.data.openCount + 1
    } else if (status === 0) {
      clearTimeout(this._refreshTimer)
      update.twoLevelOpen = false
      if (this._pendingAction !== 'open') {
        this.clearActionTimer()
        update.busy = false
        if (this.data.contextReady) update.errorMessage = ''
      }
    } else if (status === 6 || status === 8 || status === 2) {
      update.busy = true
    } else if (!this._pendingAction) {
      update.busy = false
    }
    // 仅原生 TwoLeveling / Idle 事件确认打开、关闭，不根据 API 调用猜测。
    this.setData(update)
    if (previousStatus !== status) this.addLog(`refresherstatuschange：${status} (${STATUS_NAMES[status]})`)
  },

  onRefresherRefresh() {
    if (this._unloaded || this._pendingAction || this.data.twoLevelStage) return
    this.addLog('refresherrefresh：普通下拉刷新，1 秒后结束')
    clearTimeout(this._refreshTimer)
    this._refreshTimer = setTimeout(() => {
      this._refreshTimer = null
      if (this._unloaded || this.data.twoLevelStage) return
      try {
        this.scrollViewContext.closeRefresh()
        this.addLog('调用 closeRefresh() 结束普通刷新')
      } catch (error) {
        this.setData({ busy: false, errorMessage: error.message || String(error) })
      }
    }, 1000)
  },

  onRefresherRestore() {
    if (this._unloaded) return
    clearTimeout(this._refreshTimer)
    this._refreshTimer = null
    if (!this._pendingAction && !this.data.twoLevelStage) this.setData({ busy: false })
    this.addLog('refresherrestore')
  },

  onRefresherAbort() {
    if (this._unloaded) return
    clearTimeout(this._refreshTimer)
    this._refreshTimer = null
    if (!this._pendingAction && !this.data.twoLevelStage) this.setData({ busy: false })
    this.addLog('refresherabort')
  },

  clearActionTimer() {
    clearTimeout(this._actionTimer)
    this._actionTimer = null
    this._pendingAction = null
  },

  addLog(message) {
    if (this._unloaded) return
    const entry = { id: ++this._logId, time: formatTime(), message }
    this.setData({ logs: [entry].concat(this.data.logs).slice(0, 6) })
    console.info('[ScrollViewContext TwoLevel]', message)
  }
})
