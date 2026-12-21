import { byId } from '../helpers/platform.ts';

export default abstract class BaseScreen {
  protected constructor(private readonly screenId: string) {}

  get root() {
    return byId(this.screenId);
  }

  async waitForShown(timeout = 20000): Promise<void> {
    await this.root.waitForDisplayed({ timeout });
  }
}
