// config.js — Gitee 数据源配置(浏览器全局, index.html 同步引入)
// 仓库地址 + 访问令牌 + 站点名称 + 默认模板; 前端从 window.config 读取
window.config = {

  imgUrl:'https://t.mvinfo.homes/timthumb.php?src=',
  // 仓库地址
  gitee: 'https://gitee.com/doutingo/yingzi.git',
  // 令牌
  accessToken: 'ee450780a42048364ca2e070c2cccf08',
  // 站点名称(动态替换 <title> 前段与各 UI Logo, 即 "<name> | 影视资源" 中的 <name>)
  name: '盘影',
  // 默认模板: 根路径 / 原地渲染哪个 UI(URL 不变) ——  / v2 / v3 / v4 / v5 / v6(未配置或 v1 渲染 V1)
  home: 'v'
}
 