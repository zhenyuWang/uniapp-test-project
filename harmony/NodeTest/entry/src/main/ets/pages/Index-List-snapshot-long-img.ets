import { image } from '@kit.ImageKit';
import { componentSnapshot } from '@kit.ArkUI';
import { photoAccessHelper } from '@kit.MediaLibraryKit';
import { fileIo } from '@kit.CoreFileKit';
import { BusinessError } from '@kit.BasicServicesKit';

const LIST_ID = 'LIST_ID';

@Entry
@Component
export struct ListSnapshot {
  @StorageLink('screenWidth') screenWidth: number = 0;
  @StorageLink('screenHeight') screenHeight: number = 0;
  @State title: string = 'test list snapshot';
  private listComponentWidth: number = 0;
  private listComponentHeight: number = 0;
  // The current offset of the List component
  private curYOffset: number = 0;
  // The location of the component before backing up the screenshot
  private yOffsetBefore: number = 0;
  // Scroll controller
  private scroller: Scroller = new Scroller();
  // One-click screenshot scrolling process caching
  private areaArray: image.PositionArea[] = [];
  // The y-direction offset of the List component on each page during the screenshot scrolling process, in the unit of vp
  private scrollYOffsets: number[] = [];

  async onceSnapshot() {
    // 记录截图前滚动位置
    this.yOffsetBefore = this.curYOffset;
    // 滚动到顶部
    this.scroller.scrollTo({
      xOffset: 0,
      yOffset: 0,
      animation:
      {
        duration: 0
      }
    });
    await sleep(100);


    await this.snapAndMerge();

    // 截图后恢复滚动位置
    this.scroller.scrollTo({
      xOffset: 0,
      yOffset: this.yOffsetBefore,
      animation: {
        duration: 0
      }
    });
    await sleep(100);

    // 清空缓存数据
    this.scrollYOffsets.length = 0;
    this.areaArray.length = 0;
  }

  async snapAndMerge() {
    // 滚动截图前记录每次滚动位置
    this.scrollYOffsets.push(this.curYOffset);
    // 获取当前屏截图
    const pixelMap = await componentSnapshot.get(LIST_ID);
    // 获取当前这一屏中需要的像素数据
    let area: image.PositionArea = await getSnapshotArea(pixelMap, this.scrollYOffsets, this.listComponentWidth, this.listComponentHeight);
    // 将当前屏截图数据保存到数组中
    this.areaArray.push(area);
    if (!this.scroller.isAtEnd()) {
    // 如果没有到底，继续滚动并截图
      scroll(this.scroller,this.listComponentHeight);
      await sleep(100)
      await this.snapAndMerge();
    } else {
      // 合并每次滚动后截图的数据，生成长截图
      const mergedImage = await mergeImage(this.areaArray, this.scrollYOffsets[this.scrollYOffsets.length - 1], this.listComponentWidth, this.listComponentHeight);
      try{
        const helper = photoAccessHelper.getPhotoAccessHelper(getContext(this));
        const urls = await helper.showAssetsCreationDialog(['screenshot'], [{
          fileNameExtension: 'png',
          photoType: photoAccessHelper.PhotoType.IMAGE
        }]);
        const file = await fileIo.open(urls[0], fileIo.OpenMode.READ_WRITE | fileIo.OpenMode.CREATE);
        const imagePackerApi: image.ImagePacker = image.createImagePacker();
        const packOpts: image.PackingOption = {
          format: 'image/png',
          quality: 100,
        };
        imagePackerApi.packToData(mergedImage, packOpts).then((data) => {
          fileIo.writeSync(file.fd, data);
          fileIo.closeSync(file.fd);
          console.log('wzf ---- Save successfully')
        }).catch((error: BusinessError) => {
          console.error(`wzf --------- Failed to packToFile. Error code is ${error.code}, message is ${error.message}`);
        });
      }catch (error) {
        console.error(`wzf --------- Failed to packToFile. Error code is ${error.code}, message is ${error.message}`);
      }
    }
  }

  build() {
    NavDestination() {
      Column() {
        Stack() {
          List({
              space: 12,
              scroller: this.scroller
            }) {
            ListItem(){Text('item 1').height(100).width('100%').backgroundColor('#B3E54C').borderRadius(6).margin({ bottom: 12 }).textAlign(TextAlign.Center)}
            ListItem(){Text('item 2').height(100).width('100%').backgroundColor('#B3E54C').borderRadius(6).margin({ bottom: 12 }).textAlign(TextAlign.Center)}
            ListItem(){Text('item 3').height(100).width('100%').backgroundColor('#B3E54C').borderRadius(6).margin({ bottom: 12 }).textAlign(TextAlign.Center)}
            ListItem(){Text('item 4').height(100).width('100%').backgroundColor('#B3E54C').borderRadius(6).margin({ bottom: 12 }).textAlign(TextAlign.Center)}
            ListItem(){Text('item 5').height(100).width('100%').backgroundColor('#B3E54C').borderRadius(6).margin({ bottom: 12 }).textAlign(TextAlign.Center)}
            ListItem(){Text('item 6').height(100).width('100%').backgroundColor('#B3E54C').borderRadius(6).margin({ bottom: 12 }).textAlign(TextAlign.Center)}
            ListItem(){Text('item 7').height(100).width('100%').backgroundColor('#B3E54C').borderRadius(6).margin({ bottom: 12 }).textAlign(TextAlign.Center)}
            ListItem(){Text('item 8').height(100).width('100%').backgroundColor('#B3E54C').borderRadius(6).margin({ bottom: 12 }).textAlign(TextAlign.Center)}
            ListItem(){Text('item 9').height(100).width('100%').backgroundColor('#B3E54C').borderRadius(6).margin({ bottom: 12 }).textAlign(TextAlign.Center)}
            ListItem(){Text('item 10').height(100).width('100%').backgroundColor('#B3E54C').borderRadius(6).margin({ bottom: 12 }).textAlign(TextAlign.Center)}
            ListItem(){Text('item 11').height(100).width('100%').backgroundColor('#B3E54C').borderRadius(6).margin({ bottom: 12 }).textAlign(TextAlign.Center)}
            ListItem(){Text('item 12').height(100).width('100%').backgroundColor('#B3E54C').borderRadius(6).margin({ bottom: 12 }).textAlign(TextAlign.Center)}
            ListItem(){Text('item 13').height(100).width('100%').backgroundColor('#B3E54C').borderRadius(6).margin({ bottom: 12 }).textAlign(TextAlign.Center)}
            ListItem(){Text('item 14').height(100).width('100%').backgroundColor('#B3E54C').borderRadius(6).margin({ bottom: 12 }).textAlign(TextAlign.Center)}
            ListItem(){Text('item 15').height(100).width('100%').backgroundColor('#B3E54C').borderRadius(6).margin({ bottom: 12 }).textAlign(TextAlign.Center)}
          }
          .id(LIST_ID)
          .scrollBar(BarState.Off)
          .width('100%')
          .height('100%')
          .backgroundColor('#F1F3F5')
          .onDidScroll(() => {
            this.curYOffset = this.scroller.currentOffset().yOffset;
          })
          .onAreaChange((oldValue, newValue) => {
            this.listComponentWidth = newValue.width as number;
            this.listComponentHeight = newValue.height as number;
          })
        }
        .width('100%')
        .layoutWeight(1)
        .padding({
          left: 16,
          right: 16,
          top: 16
        })

        Row({ space: 12 }) {
          Button('滚动截图')
            .onClick(() => {
              this.onceSnapshot();
            })
        }
        .width('100%')
        .padding({
          left: 16,
          right: 16,
          bottom: (AppStorage.get<number>('naviIndicatorHeight') ?? 0) + 16,
          top: 12
        })
      }
    }
    .title(this.title)
    .backgroundColor('#F1F3F5')
  }
}

async function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function scroll(scroller: Scroller, scrollHeight: number): void {
  scroller.scrollTo({
    xOffset: 0,
    yOffset: (scroller.currentOffset().yOffset + scrollHeight),
    animation: {
      duration: 0,
    }
  });
}

async function getSnapshotArea(pixelMap: PixelMap, scrollYOffsets: number[], listWidth: number,
listHeight: number): Promise<image.PositionArea> {
  // Gets the number of bytes per line of image pixels.
  let stride = pixelMap.getBytesNumberPerRow();
  // Get thle total number of bytes of image pixels.
  let bytesNumber = pixelMap.getPixelBytesNumber();
  let buffer: ArrayBuffer = new ArrayBuffer(bytesNumber);
  // 	Region size, read based on region.   PositionArea represents the data within the specified area of the image.
  let len = scrollYOffsets.length;

  // // Except for the first screenshot, you don't need to crop it, and you need to crop the new parts
  if (scrollYOffsets.length >= 2) {
    // Realistic roll distance
    let realScrollHeight = scrollYOffsets[len-1] - scrollYOffsets[len-2];
    if (listHeight - realScrollHeight > 0) {
      let cropRegion: image.Region = {
        x: 0,
        y: vp2px(listHeight - realScrollHeight),
        size: {
          height: vp2px(realScrollHeight),
          width: vp2px(listWidth)
        }
      };
      // Crop roll area
      await pixelMap.crop(cropRegion);
    }
  }

  let imgInfo = pixelMap.getImageInfoSync();
  // Region size, read based on region. PositionArea represents the data within the specified area of the image.
  let area: image.PositionArea = {
    pixels: buffer,
    offset: 0,
    stride: stride,
    region: {
      size: {
        width: imgInfo.size.width,
        height: imgInfo.size.height
      },
      x: 0,
      y: 0
    }
  }
  // Write data to a specified area
  pixelMap.readPixelsSync(area);
  return area;
}

async function mergeImage(areaArray: image.PositionArea[], lastOffsetY: number, listWidth: number,
listHeight: number): Promise<PixelMap> {
  // Create a long screenshot PixelMap
  let opts: image.InitializationOptions = {
    editable: true,
    pixelFormat: 4,
    size: {
      width: vp2px(listWidth),
      height: vp2px(lastOffsetY + listHeight)
    }
  };
  let longPixelMap = image.createPixelMapSync(opts);
  let imgPosition: number = 0;

  for (let i = 0; i < areaArray.length; i++) {
    let readArea = areaArray[i];
    let area: image.PositionArea = {
      pixels: readArea.pixels,
      offset: 0,
      stride: readArea.stride,
      region: {
        size: {
          width: readArea.region.size.width,
          height: readArea.region.size.height
        },
        x: 0,
        y: imgPosition
      }
    }
    imgPosition += readArea.region.size.height;
    longPixelMap.writePixelsSync(area);
  }
  return longPixelMap;
}