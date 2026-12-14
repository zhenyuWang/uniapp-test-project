describe('test title', () => {
    let page;
    
    beforeAll(async () => {
      page = await program.reLaunch('/pages/index/index');
      await page.waitFor('list-view')
          await page.waitFor(4000)
			await page.setData({ isTesting: true })
    });

    // it('check page title', async () => {
    //     const title = await page.$('.title');
    //     const titleText = await title.text();
    //     expect(titleText).toBe('Hello');
    // });
    // it('check desc', async () => {
    //     const desc = await page.$('#desc');
    //     const descText = await desc.text();
    //     expect(descText).toBe('this is desc');
    // });
    it('check screenshot', async () => {
      // const img = await program.screenshot({
      //   offsetX: 20,
      //   offsetY: 20
      // });
      // const img = await program.screenshot({
        // deviceShot: true,
        // area: {
        //   x: 10,
        //   y: 100,
        //   // height: 200
        // }
      // });
      const image = await program.screenshot({
      	fullPage: true
      });
      expect(image).toSaveImageSnapshot()
    });
    // it('swipe', async () => {
    //   await program.tap({
    //     x: 0,
    //     y: 45
    //   })
    // })
    // it('swipe', async () => {
    //   await program.swipe({
    //     startPoint: {x: 100,y: 400},
    //     endPoint: {x: 100,y: 500},
    //     duration: 100
    //   })
    // })
		// it('weixin textarea input', async () => {
		// 	const textarea = await page.$('.my-textarea');
		// 	await textarea.input('hello');
		// 	const value = await page.data('textareaValue');
		// 	console.log('value------------------------', value)
		// })
});
