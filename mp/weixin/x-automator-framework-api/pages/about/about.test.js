describe('Page API', () => {
  const ABOUT_PATH = 'pages/about/about'
  const defaultTitle = 'about page'
  let page
  beforeAll(async () => {
    page = await program.reLaunch(`/${ABOUT_PATH}?a=aaa&b=bbb`)
    await page.waitFor('view')
  })
  // it('path & query', async () => {
  //   expect(page.path).toBe(ABOUT_PATH)
  //   expect(page.query).toEqual({
  //     "a": "aaa",
  //     "b": "bbb"
  //   })
  // });
  it('$', async () => {
    const view = await page.$('view')
    console.log('view', view)
    const title = await page.$('.title')
    expect(await title.text()).toEqual(defaultTitle)
    const myButton = await page.$('#my-button')
    expect(await myButton.text()).toBe('my-button')
    await myButton.tap()
    await page.waitFor(500)
    expect(await title.text()).toBe('button clicked')
  });
  it('$$', async () => {
    const viewList = await page.$$('view')
    console.log('viewList', viewList)
    const listItemTexts = await page.$$('.list-item-text')
    const listData = await page.data('list')
    expect(listItemTexts.length).toBe(listData.length)
    for (let i = 0; i < listData.length; i++) {
      expect(await listItemTexts[i].text()).toBe(listData[i])
    }
  });
  // it('data', async () => {
  //   const title = await page.data('title')
  //   expect(title).toBe(defaultTitle)
  //   const data = await page.data()
  //   expect(data.list).toEqual(['0', '1', '2'])
  // });
  // it('setData', async () => {
  //   const title = 'new title'
  //   await page.setData({
  //     title,
  //   })
  //   expect(await page.data('title')).toBe(title)
  // });
  // it('setData', async () => {
  //   const {width, height} = await page.size()
  //   expect(width).toBeGreaterThan(100)
  //   expect(height).toBeGreaterThan(100)
  // });
  // it('callMethod', async () => {
  //   const newTitle = 'title for callMethod'
  //   await page.callMethod('setTitle', newTitle)
  //   expect(await page.data('title')).toBe(newTitle)
  //   await page.callMethod('resetTitle')
  //   expect(await page.data('title')).toBe(defaultTitle)
  // });
});