
describe('index', () => {
	let page
	beforeAll(async () => {
		page = await program.currentPage()
		await page.waitFor('view')
		await page.waitFor(1000)
		console.log('\x1b[31m%s\x1b[0m', '红色文本')
	})

	it('logo', async () => {
		const logo = await page.$('.logo')
		expect(logo).not.toBeNull()
	})
})
