import TabBar from '../screens/TabBar.ts';
import LoginScreen from '../screens/LoginScreen.ts';
import NativeAlert from '../helpers/nativeAlert.ts';
import { validUser } from '../data/credentials.ts';

describe('Sign up', () => {
  beforeEach(async () => {
    await TabBar.open('Login');
    await LoginScreen.waitForShown();
  });

  it('signs up with matching passwords', async () => {
    await LoginScreen.signUp(validUser.email, validUser.password);
    await NativeAlert.waitForShown();
    await expect(await NativeAlert.text()).toContain('You successfully signed up!');
    await NativeAlert.tap('OK');
    await NativeAlert.waitForHidden();
  });

  it('rejects a repeated password that does not match', async () => {
    await LoginScreen.signUp(validUser.email, validUser.password, 'Different123');
    await expect(LoginScreen.errorText('Please enter the same password')).toBeDisplayed();
  });
});
