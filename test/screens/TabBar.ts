import { byId } from '../helpers/platform.ts';

export type Tab = 'Home' | 'Webview' | 'Login' | 'Forms' | 'Swipe' | 'Drag';

class TabBar {
  async open(tab: Tab): Promise<void> {
    const item = byId(tab);
    await item.waitForDisplayed({ timeout: 30000 });
    await item.click();
  }
}

export default new TabBar();
