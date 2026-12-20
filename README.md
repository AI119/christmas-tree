# 圣诞树互动贺卡

基于 [DaqiGit/christmas-tree](https://github.com/DaqiGit/christmas-tree) 的 main 分支 e64e283。保留手绘涂鸦和点云场景，增加蓝灯信件、礼盒内的猫猫接礼物小游戏、手机折叠面板与 WebGL 加载失败时的返回入口。字体子集内嵌在 index.html 中，许可证见 THIRD-PARTY-NOTICES.txt。

## 本地运行

在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，然后打开 http://127.0.0.1:8000/ 。3D 页通过模块加载 vendor 内的 Three.js，需要使用 HTTP 访问。

## 使用和部署

点树上蓝灯读信，点树下的礼盒（3D 选蓝色盒子）读信并进入小游戏。30 秒接到 300 分可截图兑换。拖动转动 3D 视角，双击放烟花。

部署时将 index.html、3d.html 和 vendor 文件夹一起放在站点根目录。不要上传 .git 或 Git 备份文件。静态页面中的信件可被访问者查看，noindex 不能代替身份验证。
