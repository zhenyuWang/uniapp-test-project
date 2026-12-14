import { window } from '@kit.ArkUI';

let windowStage: window.WindowStage

export function getWindowStage() {
  return windowStage
}

export function init(
  stage: window.WindowStage,
) {
  windowStage = stage
}