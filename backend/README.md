# 多人景点评分：Supabase 设置

前端仍由 GitHub Pages 发布，原地图和预算功能不迁移。

1. 在获授权的 Supabase 项目 SQL Editor 运行 001_groups.sql 一次。此迁移创建独立 tour_ 前缀表与函数，不修改已有业务表。
2. Authentication → Sign In / Providers 开启 Anonymous Sign-Ins。浏览器获得 Supabase 匿名用户身份，用于限制每人只能修改自己的评分。
3. 在 dist/group-config.js 填写项目 URL 与 **publishable key**（或 legacy anon key）。这是可公开的浏览器配置，严禁放 service_role、sb_secret_ 或管理令牌。
4. Commit + Push；GitHub Pages 自动发布。用两个不同浏览器／设备分别加入同一小组，验证评分同步。

## 权限与数据

- 数据表启用 RLS，撤销 public/anon/authenticated 的直接表权限，仅向 authenticated 授予必要 RPC 调用权。
- 数据和 SECURITY DEFINER 内部函数位于不对 Data API 暴露的 tour_private schema；public 仅保留 SECURITY INVOKER 包装接口。函数固定空 search_path，并通过 auth.uid() 验证组员身份。评分接口没有可由客户端指定的 user_id。
- 邀请码为192位随机值，数据库只保存 SHA-256 摘要；链接通过 URL hash 传递。持有链接的人可以加入小组，组员可以转发邀请。
- 每组最多24人，昵称在组内不区分大小写唯一；每个匿名身份最多创建10组，并限制连续创建频率。
- 1–5分或清除；未评分不计入平均。每15秒检查更新，返回页面或网络恢复时也会同步。
- 身份会话保存在浏览器本地存储。不同设备／浏览器不自动视为同一个成员；清除本地数据后原身份无法自动恢复。需要同一人在多个设备登录时，应另加邮箱登录。

连接前，界面明确显示“服务正在配置”，不能将本地演示数据当作真实共享评分。

建议在公开大量访问前，在 Supabase 开启合适的匿名登录速率限制及 CAPTCHA；如启用 CAPTCHA，前端需同时接入相应验证组件。不能仅开启服务端 CAPTCHA 而不更新客户端。

## 当前项目

已配置 tour（项目 ID cplkkcmpfauzlyudgfpu），匿名登录已启用。001_groups.sql 已执行，不要在当前项目重复运行 CREATE 脚本。前端仅保存公开 publishable key，数据库密码和管理密钥未进入仓库。


## 洛杉矶景点扩展
首次部署依次执行 `001_groups.sql` 和 `002_los_angeles.sql`。已有小组数据库只执行002。002扩大景点允许列表，不删除或重建评分、小组、成员；仍只允许组员更新自己的1–5分评分。


旧金山扩展：2026-12-13在tour项目执行`backend/003_san_francisco.sql`。已有数据库保留所有小组和旧评分；新项目按001、002、003顺序执行。18个旧金山代码已完成云端双身份评分同步测试。


圣地亚哥扩充（2026-12-13）：新增16景、8处核心，数据在 `dist/sd-data.js`，照片与许可在 `dist/assets/sd-photo-sources.json`。小组数据库依序执行001、002、003后再执行 `backend/004_san_diego.sql`；旧评分保留。PDF共78页、67景。MTS按日汇总，可选科罗纳多渡轮；卡布里约须确认工作日84路，托里松只安排仍开放的海滩。RStudio修改后Commit和Push自动发布dist。
