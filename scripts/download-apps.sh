#!/usr/bin/env bash
# Downloads the open-source WebdriverIO native demo app (MIT) used as the app under test.
set -euo pipefail
VERSION="${DEMO_APP_VERSION:-v2.2.0}"
BASE="https://github.com/webdriverio/native-demo-app/releases/download/${VERSION}"
TARGET="${1:-all}"
mkdir -p apps
if [[ "$TARGET" == "ios" || "$TARGET" == "all" ]]; then
  curl -sSL -o apps/ios.zip "${BASE}/ios.simulator.wdio.native.app.${VERSION}.zip"
  unzip -q -o apps/ios.zip -d apps/ && rm apps/ios.zip
fi
if [[ "$TARGET" == "android" || "$TARGET" == "all" ]]; then
  curl -sSL -o apps/android.apk "${BASE}/android.wdio.native.app.${VERSION}.apk"
fi
ls apps
