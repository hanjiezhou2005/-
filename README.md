# Recall 马原

[网页版与 iPhone 安装入口](https://hanjiezhou2005.github.io/-/) · [安卓安装包](https://hanjiezhou2005.github.io/-/Recall-MaYuan.apk)

内置 1,176 道题，支持章节和题型筛选、连续答题、错题重练、收藏和完整备份。点击「不会」直接查看解析并计为错题，重新答对后从错题本移除。

## 保存记录

作答事件保存在本机 IndexedDB，当前答题卡保存在 localStorage。安装前或换机前从右上角学习设置导出完整备份，保存到个人网盘，在新设备上恢复并确认合并。应用不提供账号云同步。合并前会尝试保存一份可再次导出的本机备份。旧版 my2026-v1 记录没有时间戳，迁移以导入时间为准。

## 构建

运行 `python3 build.py` 生成独立 index.html 和离线缓存 sw.js，再用 `python3 -m http.server 8980` 在 localhost 验证。recall.template 是用户提供的原始离线应用，practice.js 和 progress.js 实现简化后的连续答题和错题本，migrate.js 处理旧记录。GitHub Pages 发布 gh-pages 分支根目录。

安卓版本使用系统 WebView 运行 APK 内置资源。构建需要 Android Build Tools 35、Android 35 平台和 ECJ 3.39。设置 TOOLS 为构建工具目录、PLATFORM 为 android.jar 路径、ECJ 为 ecj.jar 路径、SIGNING_DIR 为仓库外的私有签名目录，运行 `bash android/build.sh`。后续升级需沿用原签名并递增版本号。勿将签名文件或密码提交到公开仓库。
