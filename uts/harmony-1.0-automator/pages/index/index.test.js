describe('test title', () => {
	let page;
	beforeAll(async () => {
		page = await program.currentPage();
		await page.waitFor(3000);
	});

	it('check screenshot', async () => {
		const image = await program.screenshot({
			fullPage: true
		});
		expect(image).toSaveImageSnapshot()
	});
});