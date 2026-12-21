import BaseScreen from './BaseScreen.ts';
import { byId } from '../helpers/platform.ts';

class FormsScreen extends BaseScreen {
  constructor() {
    super('Forms-screen');
  }

  get input() { return byId('text-input'); }
  get inputResult() { return byId('input-text-result'); }
  get switchToggle() { return byId('switch'); }
  get switchText() { return byId('switch-text'); }
  get activeButton() { return byId('button-Active'); }
  get inactiveButton() { return byId('button-Inactive'); }

  async type(text: string): Promise<void> {
    await this.input.setValue(text);
    if (await driver.isKeyboardShown()) {
      await this.root.click();
    }
  }
}

export default new FormsScreen();
