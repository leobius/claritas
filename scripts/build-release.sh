#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
if [ -n "$(git status --porcelain)" ]; then
  echo "A árvore do git tem mudanças sem commit. Faça o commit (ou descarte) antes de gerar o release:" >&2
  git status --short >&2
  exit 1
fi
ENV_FILE="${CLARITAS_SIGNING_DIR:-$HOME/.local/share/claritas-tools/signing}/signing.env"
[ -f "$ENV_FILE" ] || { echo "Sem chave de upload. Rode antes: bash scripts/setup-signing.sh" >&2; exit 1; }
set -a
. "$ENV_FILE"
set +a
export JAVA_HOME="${JAVA_HOME_21:-$HOME/.local/share/clarice-tools/jdk21}"
export ANDROID_HOME="${ANDROID_HOME:-$HOME/Android/Sdk}"
VERSION="${1:-$(node -p "require('./package.json').version")}"
CODE="${2:-$(git rev-list --count HEAD)}"
npm run build
npx cap sync android
(cd android && ./gradlew bundleRelease assembleRelease --no-daemon -q -PappVersionName="$VERSION" -PappVersionCode="$CODE")
mkdir -p dist-apk
AAB="dist-apk/Claritas-$VERSION.aab"
APK="dist-apk/Claritas-$VERSION.apk"
cp android/app/build/outputs/bundle/release/app-release.aab "$AAB"
cp android/app/build/outputs/apk/release/app-release.apk "$APK"
APKSIGNER="$(ls "$ANDROID_HOME"/build-tools/*/apksigner 2>/dev/null | sort -V | tail -1 || true)"
if [ -n "$APKSIGNER" ]; then
  "$APKSIGNER" verify --print-certs "$APK" | head -3
else
  "$JAVA_HOME/bin/jarsigner" -verify "$APK" >/dev/null || { echo "O APK não passou na verificação de assinatura" >&2; exit 1; }
  echo "apksigner não encontrado em $ANDROID_HOME/build-tools: APK conferido só com jarsigner (esquema v1)" >&2
fi
JARSIGNER_OUT="$("$JAVA_HOME/bin/jarsigner" -verify "$AAB" 2>&1)" || { echo "$JARSIGNER_OUT" >&2; echo "O AAB não passou na verificação de assinatura" >&2; exit 1; }
if ! grep -q "jar verified" <<<"$JARSIGNER_OUT" || grep -q "jar is unsigned" <<<"$JARSIGNER_OUT"; then
  echo "$JARSIGNER_OUT" >&2
  echo "O AAB saiu sem assinatura" >&2
  exit 1
fi
echo "Release $VERSION (código $CODE) pronto e com assinatura conferida em dist-apk/"
