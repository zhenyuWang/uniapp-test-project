#!/usr/bin/env node
// 启动项目的 Web 服务后：node scripts/test-web.cjs --url http://localhost:5173
const path = require('node:path')
const fs = require('node:fs')
const assert = require('node:assert/strict')

const options = {
  url: 'http://127.0.0.1:5173',
  hbuilderx: process.env.HBUILDERX_APP || '/Applications/HBuilderX-Dev.app',
}
const args = process.argv.slice(2)
if (args.includes('--help')) {
  console.log(
    'node scripts/test-web.cjs [--url http://localhost:5173] [--hbuilderx /Applications/HBuilderX-Dev.app]'
  )
  process.exit(0)
}
for (let index = 0; index < args.length; index += 2) {
  const key = args[index].replace(/^--/, '')
  if (!Object.hasOwn(options, key) || !args[index + 1])
    throw new Error('未知或缺少参数：' + args[index])
  options[key] = args[index + 1]
}
let playwright
try {
  playwright = require('playwright')
} catch {
  const modulePath = path.join(
    options.hbuilderx,
    'Contents/HBuilderX/plugins/hbuilderx-for-uniapp-test-lib/node_modules/playwright'
  )
  if (!fs.existsSync(modulePath))
    throw new Error(
      '找不到 Playwright，请安装 playwright 或通过 --hbuilderx 指定含自动化测试插件的 HBuilderX'
    )
  playwright = require(modulePath)
}
const cases = [
  {
    page: 'pages/index/index',
    summary: '#check-summary',
    result: '.check-result',
    count: 39,
  },
  {
    page: 'pages/auto-focus/auto-focus',
    summary: '#auto-focus-summary',
    result: '.result',
    count: 8,
  },
  {
    page: 'pages/batch/batch',
    summary: '#batch-summary',
    result: '.check-result',
    count: 8,
  },
]
;(async () => {
  const browser = await playwright.chromium.launch({ headless: true })
  try {
    let total = 0
    let passed = 0
    const failures = []
    for (const item of cases) {
      const page = await browser.newPage({
        viewport: { width: 1280, height: 900 },
      })
      const errors = []
      page.on('pageerror', (error) => errors.push(error.message))
      const url = new URL(options.url)
      url.searchParams.set('auto', '1')
      url.hash = '/' + item.page
      await page.goto(url.href)
      await page.waitForSelector(item.summary)
      if (item.page === 'pages/index/index') {
        const tag = await page
          .locator('#auto-textarea')
          .evaluate((node) => node.tagName)
        assert.equal(
          tag,
          'TEXTAREA',
          '当前运行时仍使用旧 textarea 包装结构，请使用本次单节点组件对应的 Web Vapor 产物'
        )
      }
      await page.waitForFunction(
        (selector) => {
          const node = document.querySelector(selector)
          if (!node) return false
          const data = node.dataset
          const status =
            typeof data.get === 'function' ? data.get('status') : data.status
          return status === 'passed' || status === 'failed'
        },
        item.summary,
        { timeout: 180000 }
      )
      const results = await page
        .locator(item.result)
        .evaluateAll((nodes) =>
          nodes.map((node) => ({
            passed: node.classList.contains('passed'),
            text: node.textContent,
          }))
        )
      console.log(JSON.stringify({ page: item.page, results, errors }, null, 2))
      if (results.length !== item.count)
        failures.push({
          page: item.page,
          message: '自动检查项目不完整',
          expected: item.count,
          actual: results.length,
        })
      failures.push(
        ...results
          .filter((result) => !result.passed)
          .map((result) => ({ page: item.page, message: result.text }))
      )
      total += results.length
      passed += results.filter((result) => result.passed).length
      if (item.page === 'pages/index/index') {
        try {
          const field = page.locator('#event-textarea')
          await field.fill('第一行')
          await field.press('Enter')
          await field.type('第二行')
          await page.waitForTimeout(180)
          assert.equal(
            await field.inputValue(),
            '第一行\n第二行',
            '真实 Enter 应在 return 模式下换行'
          )
          await page.locator('#confirm-type-done').click()
          await field.focus()
          const value = await field.inputValue()
          await field.press('Enter')
          await page.waitForTimeout(180)
          assert.equal(
            await field.inputValue(),
            value,
            'done 模式下不应插入换行'
          )
          assert.equal(
            await field.evaluate((node) => document.activeElement === node),
            false,
            'done 且 confirm-hold=false 应失焦'
          )
        } catch (error) {
          failures.push({
            page: item.page,
            message: '真实键盘检查失败：' + error.message,
          })
        }
      }
      failures.push(...errors.map((message) => ({ page: item.page, message })))
      await page.close()
    }
    console.log('页面检查：' + passed + '/' + total + ' 通过')
    assert.deepEqual(failures, [], '页面自动检查存在失败项')
    console.log('PASS: ' + total + ' 项页面自动检查及真实键盘换行/确认检查')
  } finally {
    await browser.close()
  }
})().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
