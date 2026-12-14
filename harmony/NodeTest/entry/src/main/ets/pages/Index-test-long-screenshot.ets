import { FrameNode, NodeController, typeNode, UIContext } from '@kit.ArkUI';
import { componentSnapshot } from '@kit.ArkUI';
import { image } from '@kit.ImageKit';
import { BusinessError } from '@kit.BasicServicesKit';
import { buffer } from '@kit.ArkTS';
import { fileIo } from '@kit.CoreFileKit';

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

    const scrollView = typeNode.createNode(uiContext, 'Scroll');
    scrollView.attribute.id('scroll')
      .height('100%').width('100%')
      .backgroundColor(Color.White)
      .border({width: 2, color: Color.Red})

    const container= typeNode.createNode(uiContext, 'Column');
    container.attribute.id('column')


    const button = typeNode.createNode(uiContext, 'Button');
    button.initialize('截图')
    button.attribute.width('100%')
      .onClick(() => {
      // 组件截图
      componentSnapshot.get('scroll', (error: BusinessError, pixmap: image.PixelMap) => {
        if(error){
          console.error('wzf error', error)
          return
        }
        const context = getContext(this);
        const fileDir = context.tempDir
        const format = 'png'
        const file = fileIo.openSync(`${fileDir}/snapshot.${format}`, fileIo.OpenMode.READ_WRITE | fileIo.OpenMode.CREATE);
        const imagePackerApi = image.createImagePacker();
        const packOpts: image.PackingOption = { format: `image/${format}`, quality: 100 };
        // 存储组件截图
        imagePackerApi.packToFile(pixmap, file.fd, packOpts, (err) => {
          if (err) {
            console.error('wzf err', err)
            return
          }

          const filePath = file.path;
          console.log('wzf filePath', filePath)

          // 从这里开始，是通过图片路径，将图片转为base64的逻辑
          let newFile = fileIo.openSync(filePath, fileIo.OpenMode.READ_ONLY);
          const imageSource: image.ImageSource = image.createImageSource(newFile.fd);
          let decodingOptions: image.DecodingOptions = {
            desiredPixelFormat: 3,
          };
          imageSource.createPixelMap(decodingOptions, (err: BusinessError, pixelMap: image.PixelMap) => {
            if (err !== undefined) {
              console.error(`wzf createPixelMap Failed`, err);
            } else {
              imagePackerApi.packing(pixelMap, packOpts).then((data: ArrayBuffer) => {
                let buf: buffer.Buffer = buffer.from(data);
                const base64 = 'data:image/jpeg;base64,' + buf.toString('base64', 0, buf.length);
                console.info('wzf base64: ' + base64);
                const base64Img = typeNode.createNode(uiContext, 'Image');
                base64Img.initialize(base64)
                base64Img.attribute
                  .height(300).width(300)
                  .objectFit(ImageFit.Contain)
                  .border({width: 2, color: Color.Yellow})

                container.appendChild(base64Img);
              });
            }
          })
        })
      })
    })

    container.appendChild(button)

    for(let i = 0;i<60;i++){
      const text = typeNode.createNode(uiContext, 'Text');
      text.initialize(`测试文本${i}`)
      text.attribute
        .height(50).width('100%')
        .border({width: 2, color: Color.Green})
      container.appendChild(text)
    }

    scrollView.appendChild(container)
    box.appendChild(scrollView)
    return box;
  }
}