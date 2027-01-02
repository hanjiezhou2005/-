"""After signing, verify the embedded app and package the public downloads."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from hashlib import sha256
from xml.etree import ElementTree

version = ElementTree.parse('android/AndroidManifest.xml').getroot().get(
    '{http://schemas.android.com/apk/res/android}versionName')
dest = Path('..') / f'Recall-{version}'
dest.mkdir(exist_ok=True)
apk = Path('Recall-MaYuan.apk')
check = Path('Recall-MaYuan.apk.sha256')
tablet = Path(f'Recall-{version}-Android.zip')
page = Path('index.html').read_bytes()
with ZipFile(apk) as z:
    if z.testzip() or z.read('assets/index.html') != page:
        raise ValueError('APK 与网页不一致，请重新签名打包。')
if b'study-preview' in page or b'Ir="guest"' not in page:
    raise ValueError('请检查正式版数据库标识。')
digest = sha256(apk.read_bytes()).hexdigest()
check.write_text(f'{digest}  {apk.name}\n')
with ZipFile(tablet, 'w', ZIP_DEFLATED) as z:
    for p in (apk, check):
        z.write(p)
(dest/f'Recall-{version}.apk').write_bytes(apk.read_bytes())
(dest/tablet.name).write_bytes(tablet.read_bytes())
(dest/'Recall-Offline.html').write_bytes(page)
(dest/f'Recall-{version}.apk.sha256').write_text(f'{digest}  Recall-{version}.apk\n')
bundle = dest/'Recall-upload.zip'
files = ('index.html','sw.js','manifest.webmanifest','icon-180.png','icon-192.png',
         'icon-512.png','share/index.html',apk.name,check.name,tablet.name)
with ZipFile(bundle, 'w', ZIP_DEFLATED) as z:
    for file in files:
        z.write(file)
    z.writestr('_headers', '''/Recall-MaYuan.apk
  Content-Type: application/vnd.android.package-archive
  Content-Disposition: attachment; filename="Recall-MaYuan.apk"
  Cache-Control: no-cache
/sw.js
  Cache-Control: no-cache
/*
  Referrer-Policy: no-referrer
''')
with ZipFile(bundle) as z:
    if z.testzip() or z.read(apk.name) != apk.read_bytes():
        raise ValueError('下载包校验失败。')
print('Recall',version, digest, bundle)
