#!/bin/bash
# Gera APK assinado e AAB a partir do ../index.html atual. Ver PUBLICAR.md.
# Uso: [VERSION_CODE=2 VERSION_NAME=1.1] ./build.sh
# Ubuntu 24.04: apt install aapt apksigner zipalign dalvik-exchange android-sdk-platform-23 openjdk-21-jdk-headless zip
set -euo pipefail
A="$(cd "$(dirname "$0")" && pwd)"; R="$(dirname "$A")"
KEYS="${KEYS_DIR:-$R/../predio-keys}"
JAR="${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}"
TARGET=36; MIN=24
VC="${VERSION_CODE:-1}"; VN="${VERSION_NAME:-1.0}"
B="$A/build"; rm -rf "$B"; mkdir -p "$B"/{assets,classes,dex,aab/base}

# 1. jogo atual + ponte Android
python3 - "$R/index.html" "$A/ponte.js" "$B/assets/index.html" <<'PY'
import sys,pathlib
html,ponte,out=map(pathlib.Path,sys.argv[1:])
h=html.read_text(encoding='utf-8'); assert '</body>' in h
i=h.rindex('</body>')
out.write_text(h[:i]+'<script>\n'+ponte.read_text(encoding='utf-8')+'</script>\n'+h[i:],encoding='utf-8')
PY

# 2. chave de assinatura (fora do repositorio)
if [ ! -f "$KEYS/upload.jks" ]; then
  [ ! -f "$KEYS/senha.txt" ] || { echo "senha.txt existe sem upload.jks: restaure a chave"; exit 1; }
  mkdir -p "$KEYS"; chmod 700 "$KEYS"
  (umask 077; head -c 24 /dev/urandom | base64 | tr -d '/+=' > "$KEYS/senha.txt"
   keytool -genkeypair -keystore "$KEYS/upload.jks" -storetype PKCS12 -alias upload -keyalg RSA -keysize 4096 \
     -validity 10000 -storepass:file "$KEYS/senha.txt" -dname "CN=Alvoo, L=Macapa, ST=AP, C=BR")
  echo "NOVA CHAVE em $KEYS - faca backup"
fi

# 3. codigo e recursos
javac -nowarn -encoding utf-8 -source 8 -target 8 -bootclasspath "$JAR" -d "$B/classes" $(find "$A/src" -name '*.java')
dalvik-exchange --dex --min-sdk-version=$MIN --output="$B/dex/classes.dex" "$B/classes"
aapt2 compile --dir "$A/res" -o "$B/res.zip"
LINK=(-I "$JAR" --manifest "$A/AndroidManifest.xml" --min-sdk-version $MIN --target-sdk-version $TARGET
      --version-code "$VC" --version-name "$VN" -A "$B/assets" "$B/res.zip")

# 4. APK
aapt2 link "${LINK[@]}" -o "$B/base.apk"
(cd "$B/dex" && zip -q "$B/base.apk" classes.dex)
zipalign -f -p 4 "$B/base.apk" "$B/alinhado.apk"
APK="$B/predio-assombrado-$VN.apk"
apksigner sign --ks "$KEYS/upload.jks" --ks-key-alias upload --ks-pass "file:$KEYS/senha.txt" --out "$APK" "$B/alinhado.apk"
apksigner verify "$APK"

# 5. AAB (montado a mao: nao ha bundletool nos repositorios; validado so pelo Play Console/bundletool)
aapt2 link "${LINK[@]}" --proto-format -o "$B/proto.apk"
(cd "$B/aab/base" && unzip -q "$B/proto.apk" && mkdir -p manifest dex && mv AndroidManifest.xml manifest/ && cp "$B/dex/classes.dex" dex/)
python3 -c 'import sys;v=b"1.17.2";i=b"\x12"+bytes([len(v)])+v;open(sys.argv[1],"wb").write(b"\x0a"+bytes([len(i)])+i)' "$B/aab/BundleConfig.pb"
AAB="$B/predio-assombrado-$VN.aab"
(cd "$B/aab" && zip -q -r -X "$AAB" BundleConfig.pb base)
jarsigner -keystore "$KEYS/upload.jks" -storepass:file "$KEYS/senha.txt" -sigalg SHA256withRSA -digestalg SHA-256 "$AAB" upload >/dev/null
jarsigner -verify "$AAB" >/dev/null
sha256sum "$APK" "$AAB"
