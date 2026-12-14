describe('test checkbox', () => {
  let page, checkbox
  beforeAll(async () => {
    page = await program.currentPage();
    await page.waitFor('view');
    checkbox = await page.$('#checkbox')
    console.log('checkbox', checkbox);
  });

  // it('check disabled', async () => {
  //   // web true true false false
  //   // ios true true false false
  //   // android true true false false
  //   // weixin undefined true null false
  //   let disabled1 = await checkbox.attribute('disabled')
  //   console.log('disabled1', disabled1);
  //   let disabled2 = await checkbox.property('disabled')
  //   console.log('disabled2', disabled2);
    
  //   const toggleDisabledBtn = await page.$('#toggle-disabled')
  //   await toggleDisabledBtn.tap()
  //   let disabled3 = await checkbox.attribute('disabled')
  //   console.log('disabled3', disabled3);
  //   let disabled4 = await checkbox.property('disabled')
  //   console.log('disabled4', disabled4);
  // });
  // it('check checked', async () => {
  //   // web true true false false
  //   // ios true true false false
  //   // android true true false false
  //   // weixin undefined true null false
  //   let checked1 = await checkbox.attribute('checked')
  //   console.log('checked1', checked1);
  //   let checked2 = await checkbox.property('checked')
  //   console.log('checked2', checked2);
    
  //   const toggleCheckedBtn = await page.$('#toggle-checked')
  //   await toggleCheckedBtn.tap()
  //   let checked3 = await checkbox.attribute('checked')
  //   console.log('checked3', checked3);
  //   let checked4 = await checkbox.property('checked')
  //   console.log('checked4', checked4);
  // });
  
  it('check checkbox tap', async () => {
    // web false false false false
    // ios false false false false
    // android false false false false
    // weixin null false undefined true
    let checked1 = await checkbox.attribute('checked')
    console.log('checked1', checked1);
    let checked2 = await checkbox.property('checked')
    console.log('checked2', checked2);
    
    await checkbox.tap()
    let checked3 = await checkbox.attribute('checked')
    console.log('checked3', checked3);
    let checked4 = await checkbox.property('checked')
    console.log('checked4', checked4);
  });
});