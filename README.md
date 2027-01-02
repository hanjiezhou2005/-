# Recall 马原 1.4

[网页版与 iPhone 安装入口](https://hanjiezhou2005.github.io/-/) · [安卓安装包](https://hanjiezhou2005.github.io/-/Recall-MaYuan.apk) · [扫码安装与平板下载](https://hanjiezhou2005.github.io/-/share/)

内置完整版（1,176 题）和核心专题精简版（498 题），点击顶部题库名称切换。两个题库独立保存进度，精简版可按大专题、子专题筛选。两版均支持章节和题型筛选、连续答题、错题重练、收藏和完整备份。点击「不会」直接查看解析并计为错题，同一题连续答对三次后从错题本移除，答错或点「不会」重新计数。旧记录按作答历史重新计算。

## 随题背考点

在题目旁点「看考点」，阅读本题的必背要点和易错辨析。选择「遮住重点」后，试着复述，点空白逐项揭晓，再回原题作答。查阅考点不提交答案，不改变多选题已选项。错题解析里也可打开考点。两库共用 299 个考点，分属 8 章、34 个专题。第三章多选第 23、65 题以及涉及平均利润的 4-38 考点请结合教材核对。

## 更新

在「学习设置」先导出完整备份。安卓使用原包名和签名，直接安装新版，保留原应用。手机或平板无法直接下载 APK 时可在分享页下载压缩包，解压后安装。原网址安装的主屏幕应用可联网打开，等待缓存更新后关闭再打开。请勿清除站点数据。可在设置核对版本号 1.4。

## 保存记录

作答事件保存在本机 IndexedDB，当前答题卡保存在 localStorage。安装前或换机前从右上角学习设置导出完整备份，保存到个人网盘，在新设备上恢复并确认合并。应用不提供账号云同步。合并前会尝试保存一份可再次导出的本机备份。旧版 my2026-v1 记录没有时间戳，迁移以导入时间为准。

## 构建

运行 `python3 build.py` 生成独立 index.html 和离线缓存 sw.js，再用 `python3 -m http.server 8980` 在 localhost 验证。recall.template 是用户提供的原始离线应用，practice.js 和 progress.js 实现简化后的连续答题和错题本，migrate.js 处理旧记录。GitHub Pages 发布 gh-pages 分支根目录。

构建直接使用 study.json。需要从原格式的必背清单重建时，在有 python-docx 的环境中运行 `python3 import_study.py 清单.docx`，校验题号、参考答案和精简版标签。考点组件见 study.js 和 study.css。

安卓版本使用系统 WebView 运行 APK 内置资源。构建需要 Android Build Tools 35、Android 35 平台和 ECJ 3.39。设置 TOOLS 为构建工具目录、PLATFORM 为 android.jar 路径、ECJ 为 ecj.jar 路径、SIGNING_DIR 为仓库外的私有签名目录，运行 `bash android/build.sh`。后续升级需沿用原签名并递增版本号。勿将签名文件或密码提交到公开仓库。

签名完成后运行 `python3 package_release.py` 核验内置页面，生成 APK 校验值、安卓备用压缩包和静态部署包。发布时保持 share/ 与应用入口同域，双码海报在浏览器本机生成。
