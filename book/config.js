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
  "version": "2.8.15",
  "build": 865,
  "notes": "【新增】横屏播放器新增全屏按钮：点击覆盖整个主页，左侧唱片与播放控制、右侧歌词。\n【新增】全屏左上角菜单滑出当前播放列表，右上角返回退出全屏。\n【优化】全屏菜单/返回浮在左上/右上角，歌词工具条浮在歌词上层并自动隐藏，把空间让给唱片。\n【优化】全屏五个控制键统一样式尺寸并限宽居中，收藏/模式改为自绘图标按钮。\n【优化】横屏当前/总时长移到进度条两侧同排显示，全屏唱片放大并优化上下留白。\n【优化】取消全屏进入/退出和播放列表抽屉动画，改为直接切换。\n【修复】全屏保留毛玻璃/封面渐变背景，菜单/返回、播放列表标题自动避让状态栏。\n【修复】修复全屏播放列表关闭按钮无效、控制按钮边框被裁及收藏/模式首帧白底问题。\n【新增】全屏播放列表支持上滑加载更多在线歌曲。\n【优化】玻璃态皮肤下横屏内容浮层背景提高不透明度，避免与播放器内容重叠。\n【修复】修复红旗HS5等分屏车机上的遮挡问题：改为在车机右侧区域运行，不再全屏占用车机自带音乐播放器的位置。\n【修复】修复手机启动时先横屏再转竖屏的问题。\n【新增】新增数据备份：我的页可一键备份全部数据（设置 / 收藏 / 历史 / 下载记录 / 音源脚本），导出为 zip 文件可分享保存。\n【新增】新增数据恢复：选择备份 zip 写回，收藏 / 历史立即生效；可勾选只恢复数据 / 设置 / 下载记录 / 音源脚本。\n【修复】修复沉浸页无法显示的问题（补齐页面资源后重新打包）。\n直接覆盖安装即可（Android 4.2+，无需卸载）",
  "apkUrl": "https://v4.gh-proxy.org/https://github.com/MurielMax/MurielMusic/releases/download/Muriel%E9%9F%B3%E4%B9%90v2.8.15/MurielMusic_v2.8.15.apk",
  "apkSha256": "",
  "force": false,
  "showCheckUpdate": false,
  "YMAppKey": "6af5d4256545637cd656d3d0",
  "links": [
    { name: "官方网站", url: "https://murielmax.github.io/MurielMusic/", show: true,  open: "outer" },
    { name: "问题反馈", url: "https://qun.qq.com/universal-share/share?ac=1&authKey=iceP8INh8nNeiEkRVl62hoZ6X6C4IDYz2Bn6H4p36Uxaou4xAnV7Hob5ghQzPRXa&busi_data=eyJncm91cENvZGUiOiI2MzE2NzE2OTUiLCJ0b2tlbiI6ImZIN0FDRmpNRUcvdzhrdHVQTTVuTW96dnpDRy85UjhSNStselBFRzlpUXBTY01kbU1mbys3aVFxNW1YWmt3NHoiLCJ1aW4iOiIyODMxMzI2OTI4In0%3D&data=NmRsI9xDyj-NK6ntU-FcgeaB9hn779r8PYFi9YsTnQfX_-uAyEGdeTDsv63IDuTLsTtT-f34KwGNiHyJ00TYLQ&svctype=4&tempid=h5_group_info", show: true,  open: "outer" }
  ]
};
