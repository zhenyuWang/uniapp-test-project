import {UniInputElementImpl} from './UniInputElement'
import { NodeController, FrameNode, UIContext } from '@kit.ArkUI';
import { getWindowStage } from '../App'

// class RootNodeController extends NodeController {
//   rootFrameNode: FrameNode
//
//   constructor(uiContext: UIContext) {
//     super()
//     this.rootFrameNode = new FrameNode(uiContext)
//     this.rootFrameNode.commonAttribute.width('100%').height('100%')
//   }
//
//   makeNode(uiContext: UIContext): FrameNode | null {
//     return this.rootFrameNode;
//   }
// }

@Entry
@Component
struct RefreshExample {
  @State isRefreshing: boolean = false
  @State arr: String[] = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']

  build() {
    Column() {
      Scroll() {
        Column() {
          Text('start')
          Text('1')
          Text('1')
          Text('1')
          Text('1')
          Text('1')
          Text('1')
          Text('1')
          Text('1')
          Text('1')
          Text('1')
          Text('1')
          Text('end')
        }
      }
      .width(200)
      .height(200)
      .onReachStart(() => {
        console.log('wzf reach start')
      })
      .onReachEnd(() => {
        console.log('wzf reach end')
      })
    }
  }
}

// @Component
// struct UniInputElement {
//   @Prop text: string = '';
//   // focus时，点击页面的时候不收起键盘
//   @Prop holdKeyboard: boolean = false;
//   // 点击键盘右下角按钮时是否保持键盘不收起
//   @Prop confirmHold: boolean = false;
//   build() {
//     // TextInput({
//     //   text: this.text || 'default value',
//     //   placeholder: 'default placeHolder',
//     // })
//     // .onSubmit((enterKey: EnterKeyType, event: SubmitEvent) => {
//     //   // 如果 confirmHold 为 true，通过 keepEditableState() 方法保持编辑状态，以控制键盘不收起
//     //   if(this.confirmHold){
//     //     event.keepEditableState()
//     //   }
//     // })
//     // new UniInputElementImpl()
//   }
// }