# 美西漫游：非自驾旅行地图

独立仓库：https://github.com/Zhenxin-Li/tour

公开网站：https://zhenxin-li.github.io/tour/

这个仓库独立于个人网站，不依赖 mywebsite 或 Quarto。

## 在 RStudio 编辑和发布

1. 打开本目录的 tour.Rproj。
2. 首次预览安装 install.packages("servr")，再 Source preview.R。
3. 修改 dist/ 中的 HTML、CSS、JavaScript，保存后刷新预览。
4. 在 RStudio Git 面板勾选需要发布的修改，点击 Commit、填写说明并提交，再点击 Push。

GitHub Actions 在每次 Push 到 main 后自动检查并直接发布 dist/，无需复制文件或运行发布脚本。部署配置在 .github/workflows/pages.yml。部署成功后访问 https://zhenxin-li.github.io/tour/ 。如果 Git 面板未出现，请关闭并重新打开 tour.Rproj。

## 主要文件

- dist/index.html：页面结构与设置控件。
- dist/data.js：景点、坐标、介绍、门票、开放时间和来源。
- dist/routes.js：交通与旅游团目录、路线规则。
- dist/budget.js：参考价格、预算计算与筛选规则。
- dist/budget-ui.js：预算界面、报价调整与路线推荐。
- dist/app.js：地图、选点、详情与行程交互。
- dist/style.css、dist/budget.css：页面样式。
- dist/assets/：本地照片、Leaflet 资源和 PDF 图册。

本地浏览器保存选点与预算设置。在线底图、官方来源和运营商链接需要网络；可切换“简图”。价格为规划区间，不是实时预订报价。

## 检查

可选安装 Node.js 后，在项目根目录运行 node check.cjs 和 node budget-check.cjs。
