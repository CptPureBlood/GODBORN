#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
SDK=${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}
T=$(find "$SDK/build-tools" -mindepth 1 -maxdepth 1 -type d | sort -V | tail -1)
JAR=$(find "$SDK/platforms" -name android.jar | sort -V | tail -1)
mkdir -p build/{classes,dex}
"$T/aapt2" compile --dir android/res -o build/res.zip
"$T/aapt2" link -I "$JAR" --manifest android/AndroidManifest.xml -A web -o build/base.apk build/res.zip
javac --release 11 -classpath "$JAR" -d build/classes android/Game.java
"$T/d8" --lib "$JAR" --min-api 26 --output build/dex build/classes/games/godborn/seal/*.class
zip -jq build/base.apk build/dex/classes.dex
"$T/zipalign" -f 4 build/base.apk build/aligned.apk
if [[ ! -e build/test.jks ]]; then
 keytool -genkeypair -keystore build/test.jks -storepass android -keypass android -alias test -dname "CN=Godborn Local Test" -validity 3650 -keyalg RSA -keysize 2048
fi
"$T/apksigner" sign --ks build/test.jks --ks-pass pass:android --out build/GODBORN.apk build/aligned.apk
"$T/apksigner" verify --verbose build/GODBORN.apk
"$T/aapt" dump badging build/GODBORN.apk
