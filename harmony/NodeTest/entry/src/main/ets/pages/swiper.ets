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

    const swiper = typeNode.createNode(uiContext, 'Swiper');
    swiper.attribute.height(300).width(300).border({width: 2, color: Color.Blue})
    for(let i = 0;i<3;i++){
      const swiperItem = typeNode.createNode(uiContext, 'Stack');
      swiperItem.attribute.align(Alignment.Center).border({width: 2, color: Color.Red})
      const text = typeNode.createNode(uiContext, 'Text');
      text.initialize(`item-${i}`)
      swiperItem.appendChild(text)
      swiper.appendChild(swiperItem)
    }
    swiper.attribute.onAppear(() => {
      console.log('swiper appear')
    })

    box.appendChild(swiper)
    return box;
  }
}