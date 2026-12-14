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

    const input = typeNode.createNode(uiContext, 'TextInput');
    const key = '123'
    input.attribute.key(key).border({width: 2, color: Color.Red})
    input.attribute.defaultFocus(true)

    box.appendChild(input)

    return box;
  }
}