/* ============================================================================
 * Muriel音乐 · 远程配置（App 启动时读取）
 * ----------------------------------------------------------------------------
 * 部署位置：把本文件上传到 https://murielmax.github.io/MurielMusic/book/config.js
 * App 端地址（写死在 RemoteConfig.URL），改这里的文件即可，无需改 App。
 *
 * 本文件同时驱动两处：
 *   ① 启动时检查更新（version / build / notes / apkUrl / force）
 *   ② 「我的」页的「拓展」分类（links）
 *
 * 约定（App 不执行 JS，只把赋值壳剥掉按标准 JSON 解析）：
 *   - 只能放数据，不能写函数 / 表达式；键与字符串一律用英文双引号
 *   - 允许行注释与块注释（解析器会在字符串外剥掉）
 *   - build 用整数比较，必须 > 当前 APK 的 versionCode 才会弹更新
 *   - 弹窗里只显示 version，不显示 build
 *   - force=true 时弹窗没有取消按钮，返回键只退出软件，下载完自动安装
 *   - showCheckUpdate=true 时「我的 → 关于」才出现「检查更新」选项；缺省 / false 时不显示
 *   - links 缺失 / 为空 / 全部 show=false 时，「拓展」分类整个不显示
 *   - open: "inner" = App 内 WebView 打开；"outer" = 系统浏览器打开
 *
 * 发新版时：把 version / build / notes / apkUrl 改成新值，
 * build 调大即触发旧版本用户弹窗；apkUrl 必须是可直连下载的 https 地址。
 * 当前值与 v2.4.1 安装包一致（build 144），因此本配置不会让 2.4.1 用户弹窗。
 * ========================================================================== */




window.MM_UPDATE = {
  "version": "2.7.5",
  "build": 508,
  "notes": "【新增】迷你悬浮窗新增「歌词模式」：在「我的 → 悬浮窗布局」中可在播放器/歌词两种模式间切换。歌词模式常态只显示当前歌词一行，点击展开为焦点态（歌词+进度+控制键+收藏+播放模式），点击外部自动收起。\n【新增】新增沉浸式播放页：全屏网页视觉（20 种风格 × 8 套布局可切换、动效律动），音乐、歌词、进度、频谱全部使用真实播放数据。播放页右上角新增自绘全屏按钮进入，沉浸页右上角有退出全屏按钮关闭；低版本系统自动隐藏。\n【新增】昼夜自动皮肤：点当前皮肤在「正常 → 白天 → 黑夜」间循环；把一套标为白天、另一套会自动标为黑夜，配成一对。有三种标记的皮肤都算选中。\n【修复】修复已知问题，具体查看关于中的更新记录",
  "apkUrl": "https://v4.gh-proxy.org/https://github.com/MurielMax/MurielMusic/releases/download/Muriel%E9%9F%B3%E4%B9%90v2.7.5/MurielMusic_v2.7.5.apk",
  "apkSha256": "",
  "force": false,
  "showCheckUpdate": false,
  "YMAppKey": "6af5d4256545637cd656d3d0",
  "links": [
    { name: "官方网站", url: "https://murielmax.github.io/MurielMusic/", show: true,  open: "outer" },
    { name: "问题反馈", url: "https://qun.qq.com/universal-share/share?ac=1&authKey=iceP8INh8nNeiEkRVl62hoZ6X6C4IDYz2Bn6H4p36Uxaou4xAnV7Hob5ghQzPRXa&busi_data=eyJncm91cENvZGUiOiI2MzE2NzE2OTUiLCJ0b2tlbiI6ImZIN0FDRmpNRUcvdzhrdHVQTTVuTW96dnpDRy85UjhSNStselBFRzlpUXBTY01kbU1mbys3aVFxNW1YWmt3NHoiLCJ1aW4iOiIyODMxMzI2OTI4In0%3D&data=NmRsI9xDyj-NK6ntU-FcgeaB9hn779r8PYFi9YsTnQfX_-uAyEGdeTDsv63IDuTLsTtT-f34KwGNiHyJ00TYLQ&svctype=4&tempid=h5_group_info", show: true,  open: "outer" }
  ]
};
