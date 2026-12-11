# Tour

Repository：https://github.com/Zhenxin-Li/tour

website：https://zhenxin-li.github.io/tour/

## main files

- dist/index.html：Page Structure and Settings Control.
- dist/data.js：Scenic spots, coordinates, introduction, tickets, opening hours, and sources.
- dist/la-data.js：洛杉矶17处景点的坐标、简介、开放时间、门票、公共交通与游玩时长（2026-12-11核对）。
- dist/routes.js：Transportation and tour group directory, route rules.
- dist/budget.js：Reference price, budget calculation, and screening rules.
- dist/budget-ui.js：Budget interface, quotation adjustment, and route recommendation.
- dist/app.js：Map, location selection, details, and itinerary interaction.
- dist/style.css、dist/budget.css：Page style.
- dist/assets/：Local photos, Leaflet resources, and PDF catalogs.

洛杉矶新增景点已接入现有小组评分、共同偏好选点、预算及天数筛选。城市公交按游览日汇总，主题乐园与片场门票单列；动态票价上限为规划假设，可用真实报价覆盖。洛杉矶四日灵感路线可直接选用。新增卡片使用Wikimedia Commons实景照片，详情中显示摄影者、原始文件页和许可；原PDF仅覆盖西部16景。

已有Supabase数据库执行 `backend/002_los_angeles.sql`；新项目先执行001再执行002。现有小组及评分保留。2026-12-11已在tour项目执行002并完成17个新增景点评分及双身份同步验证。

修改后在RStudio Git面板Commit并Push到main即可自动部署dist。GitHub Actions会检查原路线、预算、小组模型及洛杉矶扩展数据。



照片来源清单：`dist/assets/la-photo-sources.json`。照片作者、许可与出处同时保存在`dist/la-data.js`的`photoCredit`字段。地图展开洛杉矶后，景点名称常显；相邻景点错开标签。
