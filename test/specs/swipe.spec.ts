import TabBar from '../screens/TabBar.ts';
import SwipeScreen from '../screens/SwipeScreen.ts';

describe('Swipe', () => {
  before(async () => {
    await TabBar.open('Swipe');
    await SwipeScreen.waitForShown();
  });

  it('moves the carousel to the next card on a left swipe', async () => {
    await expect(SwipeScreen.card('FULLY OPEN SOURCE')).toBeDisplayed();
    await SwipeScreen.swipeCarouselLeft();
    await expect(SwipeScreen.card('GREAT COMMUNITY')).toBeDisplayed();
  });
});
