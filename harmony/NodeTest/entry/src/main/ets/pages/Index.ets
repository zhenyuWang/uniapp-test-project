import { ComponentContent, FrameNode, NodeController, typeNode, UIContext } from '@kit.ArkUI';

@Entry
@Component
struct Index {
  @State message: string = 'Hello World';
  rootNodeController: RootNodeController = new RootNodeController();

  build() {
    RelativeContainer() {
      NodeContainer(this.rootNodeController)
    }
    .height('100%')
    .width('100%')
  }
}

@Builder
function CustomKeyboardBuilder() {
  Column() {}.height(0)
}

export class RootNodeController extends NodeController {
  makeNode(uiContext: UIContext): FrameNode | null {
    let root = new FrameNode(uiContext);
    root.commonAttribute.width('100%').height('100%')

    let scroll = typeNode.createNode(uiContext, 'Scroll')
    scroll.attribute.width('100%').height('100%')

    let col = typeNode.createNode(uiContext, 'Column');
    col.initialize({ space: 5 })

    // const block = typeNode.createNode(uiContext, 'Stack');
    // block.attribute.height(1200).backgroundColor(Color.Red)
    // col.appendChild(block)

    const input1 = typeNode.createNode(uiContext, 'TextInput')
    input1.initialize({text: 'test'})
    input1.attribute.border({width: 1, color: Color.Red}).enabled(false)

    const input3 = typeNode.createNode(uiContext, 'TextInput')
    input3.initialize({text: 'test'})
    input3.attribute.border({width: 1, color: Color.Red})

    const input4 = typeNode.createNode(uiContext, 'TextInput')
    input4.initialize({text: 'test'})
    input4.attribute.border({width: 1, color: Color.Red})

    const input5 = typeNode.createNode(uiContext, 'TextInput')
    input5.initialize({text: 'test'})
    input5.attribute.border({width: 1, color: Color.Red})

    const input6 = typeNode.createNode(uiContext, 'TextInput')
    input6.initialize({text: 'test'})
    input6.attribute.border({width: 1, color: Color.Red})

    const input7 = typeNode.createNode(uiContext, 'TextInput')
    input7.initialize({text: 'test'})
    input7.attribute.border({width: 1, color: Color.Red})

    const input8 = typeNode.createNode(uiContext, 'TextInput')
    input8.initialize({text: 'test'})
    input8.attribute.border({width: 1, color: Color.Red})

    const input9 = typeNode.createNode(uiContext, 'TextInput')
    input9.initialize({text: 'test'})
    input9.attribute.border({width: 1, color: Color.Red})

    const input10 = typeNode.createNode(uiContext, 'TextInput')
    input10.initialize({text: 'test'})
    input10.attribute.border({width: 1, color: Color.Red})

    const input2 = typeNode.createNode(uiContext, 'TextInput')
    input2.initialize({text: 'test'}).id('inputId')
    input2.attribute.border({width: 1, color: Color.Red}).onAppear(() => {
      setTimeout(() => {uiContext.getFocusController().requestFocus('inputId')}, 1000)
    })
    col.appendChild(input1)
    col.appendChild(input3)
    col.appendChild(input4)
    col.appendChild(input5)
    col.appendChild(input6)
    col.appendChild(input7)
    col.appendChild(input8)
    col.appendChild(input9)
    col.appendChild(input10)
    col.appendChild(input2)

    scroll.appendChild(col)

    root.appendChild(scroll);
    return root;
  }
}
