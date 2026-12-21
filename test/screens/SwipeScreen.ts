import BaseScreen from './BaseScreen.ts';
import { byId, isIOS } from '../helpers/platform.ts';

class SwipeScreen extends BaseScreen {
  constructor() {
    super('Swipe-screen');
  }

  get carousel() { return byId('Carousel'); }

  card(title: string) {
    return isIOS() ? $(`-ios predicate string:label == "${title}"`) : $(`//*[@text="${title}"]`);
  }

  async swipeCarouselLeft(): Promise<void> {
    const { x, y, width, height } = await driver.getElementRect(await this.carousel.elementId);
    const midY = Math.round(y + height / 2);
    await driver
      .action('pointer', { parameters: { pointerType: 'touch' } })
      .move({ x: Math.round(x + width * 0.85), y: midY })
      .down()
      .pause(150)
      .move({ duration: 400, x: Math.round(x + width * 0.15), y: midY })
      .up()
      .perform();
    await driver.pause(800);
  }
}

export default new SwipeScreen();
