const automator = require('miniprogram-automator')

automator.launch({
  // cliPath: 'path/to/cli', // 工具 cli 位置，如果你没有更改过默认安装位置，可以忽略此项
  projectPath: '/Users/wangzhenyu/work/git/uniapp-test-project/mp/weixin/origin-textarea', // 项目文件地址
}).then(async miniProgram => {
  const page = await miniProgram.reLaunch('/pages/index/index')
  await page.waitFor('view')
	const input = await page.$('.my-input')
	await input.input('Hello')
	const inputValue = await input.value()
	console.log('inputValue', inputValue)
  await miniProgram.close()
})