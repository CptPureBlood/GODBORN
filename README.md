# GODBORN · The Broken Seal

An original, offline, single-player tactical gladiator campaign in English. A city bought a century of peace. Tonight the debt falls due.

Open web/index.html in a recent browser or install the test APK from the Android workflow. Landscape, touch or mouse. Tap your fighter to open the action wheel. Move by tapping the sand, then strike an exposed limb. Keep 3 AP to parry. The guide in the game explains the rest.

## Build

- Node 20+ for the smoke checks. Run `node tests/check.mjs` from the repository root.
- JDK 17+, Android SDK platforms and build tools on Linux. Set ANDROID_HOME and run `bash android/build.sh`. Output is build/GODBORN.apk.
- CI uses a temporary test signing key. A build from another run needs the previous installation removed, which erases local saves. Back up before switching builds. Do not publish this APK as a signed store release.

No accounts, servers or external sound files. Artwork includes two generated background plates, original Canvas figures, a procedural Web Audio score and synthesized sound effects. Progress is local to each installation or browser.

## Testing on a touch viewport

With Python Playwright and Chromium installed, run `python tests/mobile.py` from the repository root. Set CHROME if using a custom Chromium executable. This goes from the first launch through a real touch duel, loot selection and a reload. The Node checks also simulate a 13-duel campaign using gear and training, with deterministic randomness. They do not emulate an Android device.
