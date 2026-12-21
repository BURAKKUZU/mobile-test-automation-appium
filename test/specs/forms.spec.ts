import TabBar from '../screens/TabBar.ts';
import FormsScreen from '../screens/FormsScreen.ts';
import NativeAlert from '../helpers/nativeAlert.ts';

describe('Form components', () => {
  beforeEach(async () => {
    await TabBar.open('Forms');
    await FormsScreen.waitForShown();
  });

  it('echoes the typed text below the input field', async () => {
    await FormsScreen.type('Appium QA');
    await expect(FormsScreen.inputResult).toHaveText('Appium QA');
  });

  it('toggles the switch on and off', async () => {
    await expect(FormsScreen.switchText).toHaveText('Click to turn the switch ON');
    await FormsScreen.switchToggle.click();
    await expect(FormsScreen.switchText).toHaveText('Click to turn the switch OFF');
    await FormsScreen.switchToggle.click();
    await expect(FormsScreen.switchText).toHaveText('Click to turn the switch ON');
  });

  it('shows an alert for the active button', async () => {
    await FormsScreen.activeButton.click();
    await NativeAlert.waitForShown();
    await expect(await NativeAlert.text()).toContain('This button is active');
    await NativeAlert.tap('OK');
    await NativeAlert.waitForHidden();
  });

  it('does nothing when the inactive button is tapped', async () => {
    await FormsScreen.inactiveButton.click();
    await driver.pause(1000);
    await expect(await NativeAlert.isShown()).toBe(false);
  });
});
