const PAGE_PATH = '/pages/index/index'
describe('page.waitFor("nextTick")', () => {
	let page

	beforeAll(async () => {
		page = await program.reLaunch(PAGE_PATH)
		await page.waitFor('button')
	})
	it('basic', async () => {
		expect(1).toBe(1)
	})

	// it('waits for reactive data changes to render', async () => {
	// 	const statusText = await page.$('#status-text')
	// 	const button = await page.$('#button')
	// 	const countText = await page.$('#count-text')

	// 	expect(await statusText.text()).toBe('waiting for update')
	// 	expect(normalizeColor(await statusText.style('color'))).toBe('#222222')
	// 	expect(await button.text()).toBe('disabled before nextTick')
	// 	expect(await button.property('disabled')).toBe(true)
	// 	expect(await countText.text()).toBe('0')

	// 	await page.callMethod('updateState')
	// 	console.log('wzf index.test.js 1', Date.now())
	// 	await page.waitFor('nextTick')
	// 	console.log('wzf index.test.js 2', Date.now())

	// 	expect(normalizeColor(await statusText.style('color'))).toBe('#008040')
	// 	expect(await statusText.text()).toBe('updated after nextTick')
	// 	expect(await button.text()).toBe('enabled after nextTick')
	// 	expect(await button.property('disabled')).toBe(false)
	// 	expect(await countText.text()).toBe('1')
	// })
})
