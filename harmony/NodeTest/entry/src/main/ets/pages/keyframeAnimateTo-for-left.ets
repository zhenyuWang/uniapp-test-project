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
    col.attribute.width('100%').border({color: 'red', width: 1})

    const text = typeNode.createNode(uiContext, 'Text');
    text.initialize('Hello World');
    text.attribute.position({x: -10})
    col.appendChild(text);

    const button = typeNode.createNode(uiContext, 'Button');
    button.initialize('Click');
    button.attribute.onClick(() => {
      console.log('Button clicked');
      uiContext?.keyframeAnimateTo({}, [
        {
          duration: 0,
          event: () => {
            text.attribute.position({x: '100%'})
          }
        },
        {
          duration: 1000,
          event: () => {
            text.attribute.position({x: '0'})
          }
        }
      ])
    });
    col.appendChild(button);

    scroller.appendChild(col);

    container.appendChild(scroller);

    box.appendChild(container);
    return box;
  }
}