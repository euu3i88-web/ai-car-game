# Build and distribute

Package: `com.apexrivals.racing`; version 1.0.0 / code 1; Android API 26 minimum, API 35 compile and target. Toolchain: JDK 17, AGP 8.9.2, Gradle 8.11.1, Build Tools 35.0.0. Debug and signed release workflows are provided but have not been run here.

## Codemagic

1. Extract the archive and put the contents of `Apex/` at the root of a Git repository. Push to a Git provider accessible by Codemagic. Confirm that the root contains `codemagic.yaml` and `settings.gradle`.
2. Add that repository as an Android application in Codemagic. Select your branch and the `apex-debug` workflow. The worker needs Android command-line tools, Node 18 or newer, SDK licenses accepted, and network access to download build tools and resolve the Android Gradle plugin.
3. Start the build and download its debug APK artifact. Install with `adb install -r app-debug.apk` or use a test device's sideload flow. Run the checklist in the test report before shipping.
4. Create or choose a release keystore, back it up securely, and upload it under Android code signing in Codemagic with reference `apex_release`. Do not commit the signing key or passwords. Use a unique application ID for your publication if needed, and settle it before first release.
5. Run `apex-release`. Download the release APK only after Gradle and `apksigner verify` succeed. Install that artifact and repeat device testing; a debug build with the same application ID may need to be uninstalled first, which clears its saves.

## Local build

From the project root, with a configured Android SDK and command-line tools, run `bash ci/setup.sh`, then `"$HOME/apex-tools/gradle-8.11.1/bin/gradle" :app:lintDebug :app:assembleDebug`. You can also import the Gradle project into Android Studio and select Gradle 8.11.1 and JDK 17.

## Uptodown

Create a developer account in the Uptodown Developers Console. Create the app listing, prepare the icon, actual gameplay screenshots, description, release notes and any disclosures requested by the console, and upload the tested, signed release APK. Submit for review. Retain the same package ID and signing key for updates and increment `versionCode`. No listing has been submitted.
