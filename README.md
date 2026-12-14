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

洛杉矶新增景点已接入现有小组评分、共同偏好选点、预算及天数筛选。城市公交按游览日汇总，主题乐园与片场门票单列；动态票价上限为规划假设，可用真实报价覆盖。洛杉矶四日灵感路线可直接选用。新增卡片使用Wikimedia Commons实景照片，详情中显示摄影者、原始文件页和许可；PDF图册已扩充为61页，包含西部16景、洛杉矶17景与旧金山18景。

已有Supabase数据库执行 `backend/002_los_angeles.sql`；新项目先执行001再执行002。现有小组及评分保留。2026-12-11已在tour项目执行002并完成17个新增景点评分及双身份同步验证。

修改后在RStudio Git面板Commit并Push到main即可自动部署dist。GitHub Actions会检查原路线、预算、小组模型及洛杉矶扩展数据。



照片来源清单：`dist/assets/la-photo-sources.json`。照片作者、许可与出处同时保存在`dist/la-data.js`的`photoCredit`字段。地图展开洛杉矶后，景点名称常显；相邻景点错开标签。

洛杉矶核心景点：格里菲斯天文台、好莱坞星光大道、环球影城、圣莫尼卡码头、盖蒂中心、The Broad。核心为初访推荐分类；阿纳海姆迪士尼单列为周边重点。PDF可下载文件：`dist/assets/southwest-guide.pdf`。

## 旧金山扩展（2026-12-13）

- `dist/sf-data.js`：18处景点资料、坐标、核心分类、票价预留和照片作者/来源/许可。
- `dist/assets/sf-photo-sources.json`：实景照片来源清单；照片以本地JPG/PNG提供。
- 旧金山筛选、18个带名称标记、8处核心景点、三日路线、小组评分与预算/天数推荐已接入。
- Muni按游览日汇总；恶魔岛官方船票与语音导览只计一次；缆车可单独勾选一次单程体验。BART及机场交通不默认包含。
- `backend/003_san_francisco.sql`：已有001/002的项目只执行003；首次部署按001、002、003顺序执行。保留小组和历史评分，仅扩大景点允许列表。
- PDF图册为61页、51处景点。网页引用 `dist/assets/southwest-guide.pdf`；PDF为静态文件，修改JS资料后需另更新PDF。
- GitHub Actions继续在Push后自动发布dist，并新增旧金山数据与预算检查。


圣地亚哥扩充（2026-12-13）：新增16景、8处核心，数据在 `dist/sd-data.js`，照片与许可在 `dist/assets/sd-photo-sources.json`。小组数据库依序执行001、002、003后再执行 `backend/004_san_diego.sql`；旧评分保留。PDF共78页、67景。MTS按日汇总，可选科罗纳多渡轮；卡布里约须确认工作日84路，托里松只安排仍开放的海滩。RStudio修改后Commit和Push自动发布dist。
