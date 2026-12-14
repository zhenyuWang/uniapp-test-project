describe('test page component props', () => {
	let page;
	beforeAll(async () => {
		page = await program.reLaunch('/pages/index/index');
		// await page.waitFor('view');
		await page.waitFor(1000);
	});

	it('check page as component', async () => {
		const aboutTitle =  await page.$('.about-title');
		expect(await aboutTitle.text()).toBe('about')
		
		const aboutFrom =  await page.$('.about-from');
		expect(await aboutFrom.text()).toBe('index-props')
		
		const aboutNumber =  await page.$('.about-number');
		expect(await aboutNumber.text()).toBe('1')
		
		const aboutBoolean =  await page.$('.about-boolean');
		expect(await aboutBoolean.text()).toBe('false')
		
		const aboutObject =  await page.$('.about-object');
		expect(await aboutObject.text()).toBe('{"a":1,"b":2}')
		
		const aboutArray =  await page.$('.about-array');
		expect(await aboutArray.text()).toBe('[1,2,3]')
		
		const settingTitle =  await page.$('.setting-title');
		expect(await settingTitle.text()).toBe('setting')
		
		const settingFrom =  await page.$('.setting-from');
		expect(await settingFrom.text()).toBe('index-props')
		
		const settingNumber =  await page.$('.setting-number');
		expect(await settingNumber.text()).toBe('1')
		
		const settingBoolean =  await page.$('.setting-boolean');
		expect(await settingBoolean.text()).toBe('false')
		
		const settingObject =  await page.$('.setting-object');
		expect(await settingObject.text()).toBe('{"a":"a","b":"b"}')
		
		const settingArray =  await page.$('.setting-array');
		expect(await settingArray.text()).toBe('["a","b","c"]')
	});
});