const automator = require('miniprogram-automator')

automator.launch({
  projectPath: '/Users/wangzhenyu/work/git/uniapp-test-project/mp/weixin/origin-textarea', // 项目文件地址
}).then(async miniProgram => {
  const page = await miniProgram.reLaunch('/pages/index/index')
  await page.waitFor(500)
  // const input = await page.$('.my-input')
  // await input.input('hello world')
  // console.log(await input.property('value'))
  
  const textarea = await page.$('.my-textarea')
  await textarea.input('hello world')
	console.log(await textarea.property('value'))
  await miniProgram.close()
})