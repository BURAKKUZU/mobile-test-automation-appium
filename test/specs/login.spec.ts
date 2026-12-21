import TabBar from '../screens/TabBar.ts';
import LoginScreen from '../screens/LoginScreen.ts';
import NativeAlert from '../helpers/nativeAlert.ts';
import { validUser, invalidLogins } from '../data/credentials.ts';

describe('Login', () => {
  beforeEach(async () => {
    await TabBar.open('Login');
    await LoginScreen.waitForShown();
  });

  it('logs in with valid credentials and shows the success alert', async () => {
    await LoginScreen.login(validUser.email, validUser.password);
    await NativeAlert.waitForShown();
    await expect(await NativeAlert.text()).toContain('You are logged in!');
    await NativeAlert.tap('OK');
    await NativeAlert.waitForHidden();
  });

  for (const { case: name, email, password, error } of invalidLogins) {
    it(`shows a validation error for ${name}`, async () => {
      await LoginScreen.login(email, password);
      await expect(LoginScreen.errorText(error)).toBeDisplayed();
    });
  }
});
