#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
DIR="${CLARITAS_SIGNING_DIR:-$HOME/.local/share/claritas-tools/signing}"
KEYSTORE="$DIR/claritas-upload.jks"
ENV_FILE="$DIR/signing.env"
ALIAS="claritas-upload"
export JAVA_HOME="${JAVA_HOME_21:-$HOME/.local/share/clarice-tools/jdk21}"

if [ -f "$KEYSTORE" ] && [ -f "$ENV_FILE" ]; then
  echo "Chave de upload já existe em $KEYSTORE"
else
  mkdir -p "$DIR"
  chmod 700 "$DIR"
  PASS="$(openssl rand -hex 24)"
  CLARITAS_NEW_PASS="$PASS" "$JAVA_HOME/bin/keytool" -genkeypair -keystore "$KEYSTORE" -storetype PKCS12 -alias "$ALIAS" \
    -keyalg RSA -keysize 4096 -validity 10000 -storepass:env CLARITAS_NEW_PASS -keypass:env CLARITAS_NEW_PASS \
    -dname "CN=Claritas, O=Claritas, C=BR"
  umask 177
  {
    echo "CLARITAS_KEYSTORE_FILE=$KEYSTORE"
    echo "CLARITAS_KEYSTORE_PASSWORD=$PASS"
    echo "CLARITAS_KEY_ALIAS=$ALIAS"
    echo "CLARITAS_KEY_PASSWORD=$PASS"
  } > "$ENV_FILE"
  chmod 600 "$KEYSTORE" "$ENV_FILE"
  echo "Chave de upload criada em $KEYSTORE (senha em $ENV_FILE). Guarde uma cópia das duas fora deste computador."
fi

if [ "${1:-}" = "--github" ]; then
  set -a
  . "$ENV_FILE"
  set +a
  base64 -w0 "$KEYSTORE" | gh secret set ANDROID_KEYSTORE_BASE64
  printf '%s' "$CLARITAS_KEYSTORE_PASSWORD" | gh secret set ANDROID_KEYSTORE_PASSWORD
  printf '%s' "$CLARITAS_KEY_ALIAS" | gh secret set ANDROID_KEY_ALIAS
  printf '%s' "$CLARITAS_KEY_PASSWORD" | gh secret set ANDROID_KEY_PASSWORD
  echo "Segredos de assinatura gravados no GitHub."
fi
