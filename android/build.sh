#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
: "${TOOLS:?Android build tools directory}" "${PLATFORM:?android.jar}" "${ECJ:?ecj.jar}" "${SIGNING_DIR:?private signing directory}"
work=$(mktemp -d)
mkdir -p "$work"/{assets,res/drawable-nodpi,classes}
cp icon-192.png "$work/res/drawable-nodpi/icon.png"
cp index.html "$work/assets/"
"$TOOLS/aapt2" compile --dir "$work/res" -o "$work/res.zip"
"$TOOLS/aapt2" link -I "$PLATFORM" --manifest android/AndroidManifest.xml -A "$work/assets" "$work/res.zip" -o "$work/app.apk"
java -jar "$ECJ" -1.8 -proc:none -nowarn -bootclasspath "$PLATFORM:$TOOLS/core-lambda-stubs.jar" -d "$work/classes" android/StudyActivity.java
"$TOOLS/d8" --lib "$PLATFORM" --min-api 26 --output "$work" "$work"/classes/cn/recall/mayuan/*.class
(cd "$work"; zip -q app.apk classes.dex)
"$TOOLS/zipalign" -f 4 "$work/app.apk" "$work/aligned.apk"
"$TOOLS/apksigner" sign --ks "$SIGNING_DIR/recall.p12" --ks-pass "file:$SIGNING_DIR/password" --out Recall-MaYuan.apk "$work/aligned.apk"
"$TOOLS/apksigner" verify --verbose --print-certs Recall-MaYuan.apk
