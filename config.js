// config.js — 核心数据源配置(浏览器全局, index.html 同步引入)
// 2026-12-29 由 Gitee 迁移至 CNB: 仓库结构不变, 读写经 Vite 插件代理
// (plugins/cnb-data.ts): 读走 CNB raw API, 写走 git plumbing + push
// (CNB OpenAPI 无文件写端点且 CORS 固定, 浏览器无法直连)。
window.config = {

  imgUrl:'https://t.mvinfo.homes/timthumb.php?src=',
  /**
   * 影视数据仓库。
   * CNB 个人访问令牌, Git 用户名固定为 cnb。
   */
  moviesRepo: {
    // 仓库地址
    url: "https://cnb.cool/yunshuchuan666/yunshuchuan.git",
    // 访问令牌(CNB 个人访问令牌, Git 用户名 cnb)
    token: "01a3cBwBfYDtw4VflMS5fhlAuIV",
    // 数据分支(CNB 新仓库默认 main)
    branch: "main",
  },
  // 站点名称(动态替换 <title> 前段与各 UI Logo, 即 "<name> | 影视资源" 中的 <name>)
  name: '盘影',
  // 默认模板: 根路径 / 原地渲染哪个 UI(URL 不变) ——  v0 / v2 / v3 / v4 / v5 / v6(未配置或 v1 渲染 V1)
  home: 'v8'
}
