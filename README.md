# Mobile Test Automation with Appium

End-to-end tests for a React Native app on **iOS and Android**, written with **Appium 2**, **WebdriverIO** and **TypeScript**.

[![Android E2E](https://github.com/BURAKKUZU/mobile-test-automation-appium/actions/workflows/android.yml/badge.svg)](https://github.com/BURAKKUZU/mobile-test-automation-appium/actions/workflows/android.yml)

The app under test is the open-source [WebdriverIO native demo app](https://github.com/webdriverio/native-demo-app) (MIT). It is downloaded at run time and is not part of this repository.

## What is covered

| Area | Scenarios |
| --- | --- |
| Login | Valid login with success alert; data-driven validation errors (malformed email, short password) |
| Sign up | Matching passwords; mismatched repeat password |
| Forms | Text input echo, switch on/off, active and inactive buttons with native alerts |
| Gestures | Carousel swipe with W3C touch actions |

## Design

- **Screen object model** (`test/screens`): one class per screen, selectors by accessibility id, so the same test runs on iOS and Android.
- **Platform helpers** (`test/helpers`): a `NativeAlert` wrapper that hides the difference between iOS alerts (XCUITest) and Android dialogs (UiAutomator2).
- **Data-driven tests** (`test/data`): negative login cases come from a data table, one test per row.
- **One shared WebdriverIO config** with a thin per-platform layer (`config/`), Appium started by the WDIO Appium service.
- **CI**: GitHub Actions runs the Android suite on an emulator on every push, on pull requests and every day. Screenshots of failed tests are uploaded as artifacts.

## Run locally

Requirements: Node 24, Xcode with an iOS Simulator (iOS), Android SDK, an emulator and JDK 17 (Android).

```bash
npm ci
```

iOS Simulator:

```bash
npm run drivers:ios && npm run apps:ios && npm run test:ios
```

Android emulator:

```bash
npm run drivers:android && npm run apps:android && npm run test:android
```

Override the device with `IOS_DEVICE`, `IOS_VERSION` or `ANDROID_DEVICE`.

## Project structure

```
config/            WebdriverIO configs (shared, iOS, Android)
test/screens/      Screen objects
test/helpers/      Platform and native alert helpers
test/data/         Test data for data-driven cases
test/specs/        Test specs
scripts/           Demo app download script
.github/workflows/ CI pipeline
```
