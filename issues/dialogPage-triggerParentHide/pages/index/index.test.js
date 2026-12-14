describe('test title', () => {
  let page;
  beforeAll(async () => {
    page = await program.currentPage();
    await page.waitFor(3000);
  });

  it('deviceShot', async () => {
    const adbScreenShotArea = {
      x: 900,
      y: 50,
      width: 100,
      height: 70
    };

    if (process.env.uniTestPlatformInfo.startsWith('android 6')) {
      adbScreenShotArea.x = 535
      adbScreenShotArea.width = 90
      adbScreenShotArea.height = 50
    } else if (process.env.uniTestPlatformInfo.startsWith('android 12')) {
      adbScreenShotArea.x = 1160
      adbScreenShotArea.width = 70
      adbScreenShotArea.height = 80
    }

    const image = await program.screenshot({
      deviceShot: true,
      area: adbScreenShotArea,
    });
    expect(image).toSaveImageSnapshot();
  });
});