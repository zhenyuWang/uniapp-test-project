describe('test title', () => {
    let page;
    beforeAll(async () => {
        page = await program.currentPage();
        await page.waitFor(3000);
    });
		
		it('weixin textarea input', async () => {
			// 基础库 2.18.1 3.5.8 可以 3.7.12 变成 [object HTMLElement]
			const textarea = await page.$('.my-textarea');
			await textarea.input('hello');
			const value = await page.data('textareaValue');
			console.log('value------------------------', value)
		})
	
    // it('check screenshot', async () => {
    //   const image = await program.screenshot({
    //   	fullPage: true
    //   });
    //   expect(image).toSaveImageSnapshot()
    // });
});
