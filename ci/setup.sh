#!/usr/bin/env bash
set -euo pipefail
sdk="${ANDROID_SDK_ROOT:-${ANDROID_HOME:?Android SDK missing}}"
manager="$(command -v sdkmanager || true)"
if [[ -z "$manager" ]]; then manager="$sdk/cmdline-tools/latest/bin/sdkmanager"; fi
"$manager" --sdk_root="$sdk" 'platforms;android-35' 'build-tools;35.0.0'
mkdir -p "$HOME/apex-tools"
if [[ ! -x "$HOME/apex-tools/gradle-8.11.1/bin/gradle" ]]; then
  tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
  base=https://services.gradle.org/distributions/gradle-8.11.1-bin.zip
  curl -fLsS --retry 3 "$base" -o "$tmp/gradle.zip"
  sum="$(curl -fLsS --retry 3 "$base.sha256")"
  (cd "$tmp"; printf '%s  gradle.zip\n' "$sum" | shasum -a 256 -c -)
  unzip -qo "$tmp/gradle.zip" -d "$HOME/apex-tools"
fi
