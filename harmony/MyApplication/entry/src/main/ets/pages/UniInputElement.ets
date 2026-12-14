import { typeNode, window } from '@kit.ArkUI'
import { getWindowStage } from '../App'

export class UniInputElementImpl {
  type: string = 'text'
  textValue: string = 'default value'
  placeholder: string = ''
  windowStage: window.WindowStage
  context: UIContext
  frameNode: typeNode.TextInput

  constructor() {
    this.windowStage = getWindowStage()
    const window = this.windowStage.getMainWindowSync()
    this.context = window.getUIContext()
    const input = typeNode.createNode(this.context, 'TextInput')
    this.frameNode = input
  }
}
