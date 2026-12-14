function formatTime(date) {
  return [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map(value => String(value).padStart(2, '0'))
    .join(':')
}

function createItems(batch, time) {
  return Array.from({ length: 12 }, (_, index) => ({
    id: index + 1,
    number: String(index + 1).padStart(2, '0'),
    title: `原生 scroll-view 示例 ${index + 1}`,
    description: batch === 0 ? '等待第一次刷新' : `${time} 已更新本地模拟数据`,
    batch
  }))
}

Page({
  data: {
    statusBarHeight: 20,
    sdkVersion: '读取中',
    contextReady: false,
    busy: false,
    refreshing: false,
    autoComplete: true,
    duration: 300,
    durationOptions: [0, 300, 800],
    statusText: '正在获取 ScrollViewContext',
    errorMessage: '',
    refreshCount: 0,
    lastUpdated: '尚未刷新',
    items: createItems(0, ''),
    logs: []
  },

  onLoad() {
    const windowInfo = wx.getWindowInfo()
    const appInfo = wx.getAppBaseInfo()
    this.setData({
      statusBarHeight: windowInfo.statusBarHeight,
      sdkVersion: appInfo.SDKVersion
    })
    this._logId = 0
  },

  onReady() {
    this.initScrollViewContext()
  },

  onUnload() {
    this._unloaded = true
    this.clearTimers()
    this.scrollViewContext = null
  },

  initScrollViewContext() {
    // 必须在视图 ready 后，通过 node() 取得增强 scroll-view 实例。
    wx.createSelectorQuery()
      .in(this)
      .select('#demo-scroll-view')
      .node()
      .exec(result => {
        if (this._unloaded) return
        const context = result && result[0] && result[0].node
        if (!context || typeof context.triggerRefresh !== 'function' ||
          typeof context.closeRefresh !== 'function') {
          this.setData({
            contextReady: false,
            statusText: '当前环境不支持此接口',
            errorMessage: '本示例使用 Skyline，请选择基础库 3.0.2 及以上，并确认开发者工具已启用 Skyline 渲染调试。'
          })
          this.addLog('未获取到支持 triggerRefresh 的 Context')
          return
        }
        this.scrollViewContext = context
        this.setData({ contextReady: true, errorMessage: '', statusText: '就绪，点击按钮或下拉列表' })
        this.addLog('ScrollViewContext 已就绪')
      })
  },

  onDurationChange(event) {
    if (this.data.busy) return
    this.setData({ duration: Number(event.currentTarget.dataset.duration) })
  },

  onAutoCompleteChange(event) {
    if (this.data.busy) return
    this.setData({ autoComplete: event.detail.value })
  },

  onTriggerRefresh() {
    if (!this.data.contextReady || this.data.busy) return
    this._pendingApi = true
    this.setData({ busy: true, errorMessage: '', statusText: '正在通过 API 触发刷新' })
    this.addLog(`调用 triggerRefresh({ duration: ${this.data.duration} })`)
    try {
      // 核心调用：不通过 refresher-triggered 属性模拟触发。
      // this.scrollViewContext.triggerRefresh({ duration: this.data.duration })
      this.scrollViewContext.triggerRefresh({})
      // API 没有 success/fail 回调，以 refresherrefresh 事件确认进入刷新。
      this._triggerTimer = setTimeout(() => {
        this._triggerTimer = null
        if (!this._pendingApi) return
        this._pendingApi = false
        this.setData({
          busy: false,
          statusText: '未收到刷新事件，可重试',
          errorMessage: '未收到 refresherrefresh，请检查 Skyline 配置，并在支持的微信真机上验证。'
        })
        this.addLog('等待 refresherrefresh 超时')
      }, this.data.duration + 3000)
    } catch (error) {
      this._pendingApi = false
      this.setData({ busy: false, statusText: '触发失败', errorMessage: error.message || String(error) })
      this.addLog('triggerRefresh 调用失败')
    }
  },

  onRefresherRefresh() {
    if (this.data.refreshing || !this.data.contextReady) return
    clearTimeout(this._triggerTimer)
    this._triggerTimer = null
    const source = this._pendingApi ? 'API' : '手势'
    this._pendingApi = false
    this.setData({ busy: true, refreshing: true, errorMessage: '', statusText: `${source} 刷新中…` })
    this.addLog(`refresherrefresh（${source}）`)
    // 用定时器模拟异步取数；只有真实收到刷新事件后才开始业务逻辑。
    if (this.data.autoComplete) {
      this._loadTimer = setTimeout(() => this.finishRefresh(), 1500)
    }
  },

  onFinishRefresh() {
    this.finishRefresh()
  },

  finishRefresh() {
    if (!this.data.refreshing) return
    clearTimeout(this._loadTimer)
    this._loadTimer = null
    const count = this.data.refreshCount + 1
    const time = formatTime(new Date())
    const items = createItems(count, time)
    try {
      // 数据加载结束后关闭刷新，由 refresherrestore 事件恢复按钮。
      this.scrollViewContext.closeRefresh()
      this.setData({
        refreshing: false,
        refreshCount: count,
        lastUpdated: time,
        items,
        errorMessage: '',
        statusText: '数据已更新，正在收起刷新'
      })
      this.addLog(`本地数据更新完成（第 ${count} 批）`)
      this.addLog('调用 closeRefresh()')
      this._restoreTimer = setTimeout(() => {
        this._restoreTimer = null
        if (!this.data.busy) return
        this.setData({ busy: false, statusText: '数据已更新，未收到复位事件' })
        this.addLog('未收到 refresherrestore，可再次操作')
      }, 2000)
    } catch (error) {
      this.setData({ statusText: '关闭刷新失败，请点击结束刷新重试', errorMessage: error.message || String(error) })
      this.addLog('closeRefresh 调用失败')
    }
  },

  onRefresherRestore() {
    this.clearTimers()
    this._pendingApi = false
    this.setData({ busy: false, refreshing: false, statusText: '刷新已复位，可以再次触发' })
    this.addLog('refresherrestore（刷新复位）')
  },

  onRefresherAbort() {
    this.clearTimers()
    this._pendingApi = false
    this.setData({ busy: false, refreshing: false, statusText: '下拉已中止，可以再次触发' })
    this.addLog('refresherabort（下拉中止）')
  },

  clearTimers() {
    clearTimeout(this._triggerTimer)
    clearTimeout(this._loadTimer)
    clearTimeout(this._restoreTimer)
    this._triggerTimer = null
    this._loadTimer = null
    this._restoreTimer = null
  },

  addLog(message) {
    const entry = { id: ++this._logId, time: formatTime(new Date()), message }
    this.setData({ logs: [entry].concat(this.data.logs).slice(0, 4) })
    console.info('[ScrollViewContext]', message)
  }
})
