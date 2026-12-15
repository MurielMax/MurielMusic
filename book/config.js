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
  "version": "2.8.3.27",
  "build": 725,
  "notes": "[新增] v2.8.3 新增两套玻璃质感皮肤：晴玻璃（白昼清透）与夜玻璃（深夜半透），可自由切换并标记为白天/夜晚自动适配\n[优化] v2.8.3 优化浅色皮肤下的唱片发光，减少过曝，界面与唱片观感更协调\n[新增] v2.8.2 悬浮歌词新增三行显示：上一行、当前行、下一行同屏，切歌时歌词平滑向上滚动、渐隐渐现，读词高亮同步过渡\n[新增] v2.8.2 汽水歌单订阅支持直接粘贴分享链接在线读取，自动获取歌单名称，订阅卡片显示歌单标识\n[新增] v2.8.1 新增汽水音乐、QQ音乐、酷狗概念版、网易云音乐扫码登录，登录后可用各平台会员权益\n[新增] v2.8.1 账号管理支持多平台：显示昵称、登录状态与会员到期，可重新登录、检测有效性、删除账号\n[新增] v2.8.1 汽水、酷狗概念版支持自动领取会员，进入主页后闲时自动领取，无需手动操作\n[优化] v2.8.1 已登录时播放优先走官方接口获取更高音质，失败自动回退，未登录使用不受影响\n[新增] v2.8.0 新增蓝牙歌词：播放时把当前歌曲歌词推送到车机/蓝牙音乐界面显示，切歌、换词实时同步\n[修复] v2.7.9 修复播放中偶尔自动暂停的问题：系统短暂抢占音频焦点后能自动恢复播放\n[修复] v2.7.9 修复沉浸页点击播放、返回主页时偶发卡死的问题\n[优化] v2.7.9 优化沉浸页歌词行数自适应：左右分栏横屏至少显示五行歌词，大屏不再只显示一行\n[优化] v2.7.8 优化沉浸页在低版本安卓系统上的兼容性，老旧设备也能正常加载\n[优化] v2.7.8 优化沉浸页歌词的逐字高亮显示，并适配不同屏幕尺寸\n[修复] v2.7.8 修复沉浸页在横竖屏切换时出现的过渡异常\n[优化] v2.7.7 优化经典居中布局：封面与歌词的比例、间距更协调\n[修复] v2.7.5 修复大屏车机上横屏封面被裁切、歌词显示不全的问题\n[修复] v2.7.5 修复沉浸页在部分设备上进入时黑屏/白屏闪烁的问题\n直接覆盖安装即可（Android 4.2+，无需卸载）",
  "apkUrl": "https://v4.gh-proxy.org/https://github.com/MurielMax/MurielMusic/releases/download/Muriel%E9%9F%B3%E4%B9%90v2.8.3.27/MurielMusic_v2.8.3.27.apk",
  "apkSha256": "",
  "force": false,
  "showCheckUpdate": false,
  "YMAppKey": "6af5d4256545637cd656d3d0",
  "links": [
    { name: "官方网站", url: "https://murielmax.github.io/MurielMusic/", show: true,  open: "outer" },
    { name: "问题反馈", url: "https://qun.qq.com/universal-share/share?ac=1&authKey=iceP8INh8nNeiEkRVl62hoZ6X6C4IDYz2Bn6H4p36Uxaou4xAnV7Hob5ghQzPRXa&busi_data=eyJncm91cENvZGUiOiI2MzE2NzE2OTUiLCJ0b2tlbiI6ImZIN0FDRmpNRUcvdzhrdHVQTTVuTW96dnpDRy85UjhSNStselBFRzlpUXBTY01kbU1mbys3aVFxNW1YWmt3NHoiLCJ1aW4iOiIyODMxMzI2OTI4In0%3D&data=NmRsI9xDyj-NK6ntU-FcgeaB9hn779r8PYFi9YsTnQfX_-uAyEGdeTDsv63IDuTLsTtT-f34KwGNiHyJ00TYLQ&svctype=4&tempid=h5_group_info", show: true,  open: "outer" }
  ]
};
