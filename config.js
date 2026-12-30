
window.config = {
  imgUrl: 'https://t.mvinfo.homes/timthumb.php?src=',
  // 影视数据仓库(CNB)。token 不放在前端: 交给 Cloudflare Worker 的 Secret CNB_TOKEN 注入
  moviesRepo: {
    url: "https://cnb.cool/yunshuchuan666/yunshuchuan.git", // 数据仓库地址
    branch: "main",
    // 本地 dev/preview/Node server 留空(同源 /cnb-api、/cnb-git);
    // 部署 GitHub Pages 时填 Cloudflare Worker 地址, 例:
    // proxyBase: "https://yunshuchuan-cnb-proxy.<你的子域>.workers.dev",
    proxyBase: "",
  },

  name: '运输船', // 站点名称
  home: 'v',  // 主题版本  v0 / v2 / v3 / v4 / v5 / v6
}
