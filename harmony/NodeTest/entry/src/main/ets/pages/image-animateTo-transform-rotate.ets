import { FrameNode, matrix4, NodeController, typeNode, UIContext, window } from '@kit.ArkUI';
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

    const img = typeNode.createNode(uiContext, 'Image');
    img.initialize('https://web-ext-storage.dcloud.net.cn/uni-app-x/dark-uni-uts-01.png')
    let isRotated = false
    img.attribute.height(300).width(300)
      .border({width: 2, color: Color.Blue})
      .onClick(() => {
      uiContext.animateTo({
        duration: 1000,
        onFinish: () => {
          console.log('wzf finish')
        },
      }, () => {
        // img.attribute.transform(matrix4.identity().rotate({z: 1, angle: isRotated ? 0 : 99}))
        img.attribute.transform(matrix4.identity().rotate({z: 1, angle: 100}))
        // img.attribute.transform(matrix4.identity().rotate({z: 1, angle: 300}))
        isRotated = !isRotated
      })
      setTimeout(() => {
        img.attribute.transform(matrix4.identity().rotate({z: 1, angle: 0}))
      },1100)
    })

    box.appendChild(img)

    return box;
  }
}