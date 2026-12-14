import { FrameNode, NodeController, typeNode, UIContext, window } from '@kit.ArkUI';
import { componentSnapshot } from '@kit.ArkUI';
import { image } from '@kit.ImageKit';
import { screenshot } from '@kit.ArkUI';
import { BusinessError } from '@kit.BasicServicesKit';
import { buffer } from '@kit.ArkTS';

@Entry
@Component
struct Index {
  rootNodeController: RootNodeController = new RootNodeController();

  build() {
    RelativeContainer() {
      NodeContainer(this.rootNodeController)
    }
    .height('100%')
    .width('100%')
  }
}

export class RootNodeController extends NodeController {
  makeNode(uiContext: UIContext): FrameNode | null {
    const box = new FrameNode(uiContext);

    const container = typeNode.createNode(uiContext, 'Column');

    const scroller = typeNode.createNode(uiContext, 'Scroll');
    scroller.attribute.height(300)
    scroller.attribute.id('my-scroller')

    const col = typeNode.createNode(uiContext, 'Column');

    for(let i = 0;i<4;i++) {
      const text = typeNode.createNode(uiContext, 'Text');
      text.initialize(`Hello ${i}`);
      col.appendChild(text);
    }


    const button = typeNode.createNode(uiContext, 'Button');
    button.initialize('Click me');
    button.attribute.id('my-button')
    button.attribute.onClick(() => {
      console.log('Button clicked');
      // 组件截图
      // componentSnapshot.get(scroller.getId(), (error: Error, pixmap: image.PixelMap) => {
      //   if (error) {
      //     console.log("error: " + JSON.stringify(error))
      //     return;
      //   }
      //   // 转换成base64
      //   const imagePackerApi: image.ImagePacker = image.createImagePacker();
      //   let packOpts: image.PackingOption = { format: 'image/png', quality: 100 };
      //   imagePackerApi.packing(pixmap, packOpts).then((data: ArrayBuffer) => {
      //     let buf: buffer.Buffer = buffer.from(data);
      //     let base64 = 'data:image/png;base64,' + buf.toString('base64', 0, buf.length);
      //     const img = typeNode.createNode(uiContext, 'Image');
      //     img.initialize(base64)
      //       .width(100).height('auto')
      //       .border({ width: 1, color: '#ff0000'})
      //     container.appendChild(img);
      //   })
      //   // const img = typeNode.createNode(uiContext, 'Image');
      //   // img.initialize(pixmap)
      //   //   .width(100).height('auto')
      //   //   .border({ width: 1, color: '#ff0000'})
      //   // container.appendChild(img);
      // });

      // 屏幕截图 801 该设备不支持
      // let promise = screenshot.pick();
      // promise.then((pickInfo: screenshot.PickInfo) => {
      //   console.log('pick Pixel bytes number: ' + pickInfo.pixelMap.getPixelBytesNumber());
      //   console.log('pick Rect: ' + pickInfo.pickRect);
      //   const img = typeNode.createNode(uiContext, 'Image');
      //   img.initialize(pickInfo.pixelMap)
      //     .width(100).height('auto')
      //     .border({ width: 1, color: '#ff0000'})
      //   container.appendChild(img);
      //
      //   pickInfo.pixelMap.release(); // PixelMap使用完后及时释放内存
      // }).catch((err: BusinessError) => {
      //   console.log('Failed to pick. Code: ' + JSON.stringify(err));
      // });

      // 窗口截图
      window.getLastWindow(getContext(this)).then(currentWidnow => {
        uiContext.showAlertDialog({title: 'test title', message: 'test message'})

        setTimeout(() => {
          currentWidnow.snapshot().then((pixelMap: image.PixelMap) => {
            console.info('wzf window.snapshot success')

            const img = typeNode.createNode(uiContext, 'Image');
            img.initialize(pixelMap)
              .width(100).height('auto')
              .border({ width: 1, color: '#ff0000'})
            container.appendChild(img);
          }).catch((err: BusinessError) => {
            console.error('wzf window.snapshot failed', err);
          });
        }, 1000)
      })

    });
    col.appendChild(button);

    scroller.appendChild(col);

    container.appendChild(scroller);

    box.appendChild(container);
    return box;
  }
}