jest.setTimeout(1000000)

describe('/pages/index/index', () => {
	it("test", async () => {
		const page = await program.currentPage()
		await page.waitFor('view')
		await page.waitFor(1000)
		
		const myScrollView = await page.$('scroll-view')
		myScrollView.scrollTo(0, 200)
		
		await page.waitFor(10000)
		expect(1).toBe(1)
		// await page.waitFor(1000000)
		// const btn = await page.$('.btn')
		// await btn.tap()
		// await page.waitFor(1500)
		
		// const image = await program.screenshot();
		// expect(image).toSaveImageSnapshot();
		
	})
});