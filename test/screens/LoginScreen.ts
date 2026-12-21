import BaseScreen from './BaseScreen.ts';
import { byId, isIOS } from '../helpers/platform.ts';

class LoginScreen extends BaseScreen {
  constructor() {
    super('Login-screen');
  }

  get loginTab() { return byId('button-login-container'); }
  get signUpTab() { return byId('button-sign-up-container'); }
  get email() { return byId('input-email'); }
  get password() { return byId('input-password'); }
  get repeatPassword() { return byId('input-repeat-password'); }
  get loginButton() { return byId('button-LOGIN'); }
  get signUpButton() { return byId('button-SIGN UP'); }

  errorText(message: string) {
    return isIOS() ? $(`-ios predicate string:label == "${message}"`) : $(`//*[@text="${message}"]`);
  }

  async login(email: string, password: string): Promise<void> {
    await this.loginTab.click();
    await this.fill(email, password);
    await this.loginButton.click();
  }

  async signUp(email: string, password: string, repeat = password): Promise<void> {
    await this.signUpTab.click();
    await this.fill(email, password);
    await this.repeatPassword.setValue(repeat);
    await this.hideKeyboard();
    await this.signUpButton.click();
  }

  private async fill(email: string, password: string): Promise<void> {
    await this.email.setValue(email);
    await this.password.setValue(password);
    await this.hideKeyboard();
  }

  private async hideKeyboard(): Promise<void> {
    if (await driver.isKeyboardShown()) {
      if (isIOS()) {
        await this.root.click();
        return;
      }
      await driver.hideKeyboard();
    }
  }
}

export default new LoginScreen();
