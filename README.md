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


## 机票、酒店与日期比价（2026-12-13）

顶部“机票·住宿”打开规划器。已选景点自动归入17个住宿基地，可添加门户城市、设置最早出发/最晚返程、顺延0-7天、人数、房数与每城晚数。机场可留空；留空仅比较美西内部交通。支持固定首站、交通住宿预算与耗时偏好。

没有平台API授权：飞猪、去哪儿、携程与Booking搜索不会自动回传库存。Booking住宿链接带日期人数；携程国际机票链接尝试带机场和日期；其余明确为手填条件，提供复制按钮。所有结果须在平台复核。无报价时只用标明的区域/交通估算；关闭允许估算后必须有每段和每晚对应的完整报价。

交通报价单位为每人，包含另填行李和接送；住宿报价为整个入住期间全部房间的合计，不重复乘晚数或房数。只匹配方向、日期、人数、房数。币种支持USD/CNY/EUR/GBP，非美元汇率必须手填。报价存当前浏览器，可导出/导入版本1 JSON；跨设备用文件备份，不上传订单或登录信息。

最多7个基地使用状态去重的完整顺序比较，8个及以上基地有限宽度搜索并明确不保证全局最优。可按录入的到达日偏移处理跨日交通；航班时刻冲突、途中住宿、当地团发团日和闭馆日不自动求解。优选仅相对于已录入报价与所支持的规划假设，不是全市场最低价。

住宿推荐按位置40%、住客评分30%、价格20%、人工交通适配10%计算；未知因素排除并显示完整度，再乘（0.7+0.3×完整度）作资料不足折减。星级和5/10分住客评分分开。绿≥80、橙65-79、红<65；不代表治安评级。位置是近似坐标到同基地所选景点的平均直线距离，不是公交耗时。公园基地先确认团接送。

可在规划器查看替换原酒店/城际项后的活动合并预算，原预算面板独立保留。应用城市顺序会更新地图连线和行程展示；添加/移除城市后须重新比较。此次未修改PDF的景点图册内容。

修改文件：`dist/travel-data.js`（基地、住宿与来源）、`dist/travel-engine.js`（日期和费用计算）、`dist/travel-ui.js`（表单和交互）、`dist/travel.css`（样式）。验证：`node travel-check.cjs`。在RStudio Commit/Push后沿用现有自动发布。


游玩与住宿建议：`dist/stay-advice.js` 根据选点、节奏、分区和交通预留生成逐日草案。轻松4.5小时、适中6.5小时、紧凑7.5小时为普通日规划假设；全天项目独立安排。各基地建议晚数按前晚抵达、完整游览日保守计算，转场与抵离额外住宿需核实。可在我的线路查看自动摘要，或顶部机票住宿的游玩建议页采用晚数并搜索住宿。未自动匹配闭馆日、预约或发团日。


## 亚洲艺术博物馆增补

新增 `sf-asian`，旧金山19景、全站68景。基础预算按成人常设展$20，特展、免费日与优惠票请用实际报价调整。PDF为79页，博物馆第62页。

新增数据库脚本 `backend/005_asian_art_museum.sql` 仅扩展允许评分的景点代码，保留组员权限和本人评分检查。云端项目已暂停，恢复后需要执行此脚本并验证同步；此前不要宣称新增景点评分已可跨设备使用。


## 2026-12-23 The Huntington 与个人景点搜索

全站69处精选景点。The Huntington见 `dist/la-data.js`；PDF为80页。搜索功能在 `dist/place-search.js` / `dist/place-search.css`，显式查询Wikipedia带坐标条目，允许手动添加、编辑、导入导出个人景点。个人景点保存在当前浏览器，不自动写入公共仓库、公共PDF或云端评分。预算为用户自填，来源和坐标须核实。

用户已取消恢复暂停的Supabase项目。006脚本仅备存，不执行，不声称云端评分已恢复。
