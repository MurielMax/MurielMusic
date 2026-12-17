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
  "version": "2.8.7.7",
  "build": 753,
  "notes": "【优化】粒子背景支持「仅播放器」与「全局」两种模式，可在外观设置中开关切换，默认关闭。\n【修复】修复汽水音乐歌曲没有封面图的问题。\n【优化】优化粒子背景：启动即生效，全局模式覆盖各页面，颜色统一取封面主色。\n【新增】新增封面毛玻璃：播放器背景用当前歌曲封面做模糊效果，可在外观设置中开关并选适用皮肤，默认关闭。\n【新增】歌词换源新增汽水音乐：播放歌曲无歌词时可从汽水搜索并获取歌词。\n【优化】横屏播放器操作按钮随窗口高度自适应大小，大屏更协调。\n【修复】修复横屏唱片尺寸跳变：打开时先小后大、切回唱片后缩小的问题。\n【新增】播放器新增粒子背景，粒子颜色跟随封面主色变化。\n【新增】新增开机静默启动自动播放，设置中可开关。\n【修复】修复部分旧设备扫码登录时 SSL 握手失败，并优化错误提示。\n【新增】新增两套玻璃质感皮肤：晴玻璃（白昼清透）与夜玻璃（深夜半透），可自由切换并标记为白天/夜晚自动适配。\n【优化】优化浅色皮肤下的唱片发光，减少过曝，界面与唱片观感更协调。\n【修复】QQ音乐登录改用微信扫码，解决扫码失败、登录过期等问题。\n直接覆盖安装即可（Android 4.2+，无需卸载）",
  "apkUrl": "https://v4.gh-proxy.org/https://github.com/MurielMax/MurielMusic/releases/download/Muriel%E9%9F%B3%E4%B9%90v2.8.7.7/MurielMusic_v2.8.7.7.apk",
  "apkSha256": "",
  "force": false,
  "showCheckUpdate": false,
  "YMAppKey": "6af5d4256545637cd656d3d0",
  "links": [
    { name: "官方网站", url: "https://murielmax.github.io/MurielMusic/", show: true,  open: "outer" },
    { name: "问题反馈", url: "https://qun.qq.com/universal-share/share?ac=1&authKey=iceP8INh8nNeiEkRVl62hoZ6X6C4IDYz2Bn6H4p36Uxaou4xAnV7Hob5ghQzPRXa&busi_data=eyJncm91cENvZGUiOiI2MzE2NzE2OTUiLCJ0b2tlbiI6ImZIN0FDRmpNRUcvdzhrdHVQTTVuTW96dnpDRy85UjhSNStselBFRzlpUXBTY01kbU1mbys3aVFxNW1YWmt3NHoiLCJ1aW4iOiIyODMxMzI2OTI4In0%3D&data=NmRsI9xDyj-NK6ntU-FcgeaB9hn779r8PYFi9YsTnQfX_-uAyEGdeTDsv63IDuTLsTtT-f34KwGNiHyJ00TYLQ&svctype=4&tempid=h5_group_info", show: true,  open: "outer" }
  ]
};
