import { isIOS } from './platform.ts';

const IOS_ALERT = '-ios class chain:**/XCUIElementTypeAlert';

const ANDROID = {
  title: '//*[@resource-id="android:id/alertTitle"]',
  message: '//*[@resource-id="android:id/message"]',
  button: (text: string) => `//*[@resource-id="android:id/button1" or @text="${text.toUpperCase()}" or @text="${text}"]`,
};

class NativeAlert {
  async waitForShown(timeout = 15000): Promise<void> {
    if (isIOS()) {
      await $(IOS_ALERT).waitForDisplayed({ timeout });
      return;
    }
    await $(ANDROID.title).waitForDisplayed({ timeout });
  }

  async isShown(): Promise<boolean> {
    return isIOS() ? $(IOS_ALERT).isDisplayed() : $(ANDROID.title).isDisplayed();
  }

  async text(): Promise<string> {
    if (isIOS()) return driver.getAlertText();
    return `${await $(ANDROID.title).getText()}\n${await $(ANDROID.message).getText()}`;
  }

  async tap(button: string): Promise<void> {
    if (isIOS()) {
      await $(`~${button}`).click();
      return;
    }
    await $(ANDROID.button(button)).click();
  }

  async waitForHidden(timeout = 10000): Promise<void> {
    if (isIOS()) {
      await $(IOS_ALERT).waitForDisplayed({ timeout, reverse: true });
      return;
    }
    await $(ANDROID.title).waitForDisplayed({ timeout, reverse: true });
  }
}

export default new NativeAlert();
