# RStudio Commit + Push 自动发布

1. 打开 D:/tour/tour.Rproj；若没有 Git 面板，关闭并重新打开项目。
2. 编辑 dist/ 中的网页文件并保存。可使用 preview.R 本地预览。
3. Git 面板勾选本次要提交的文件；删除文件也需要勾选。
4. 点击 Commit，填写修改说明，点击 Commit 完成提交。
5. 点击 Push，把提交推送到 GitHub main 分支。
6. 在 https://github.com/Zhenxin-Li/tour/actions 查看最新 Deploy travel website；成功后刷新 https://zhenxin-li.github.io/tour/ 。

GitHub Actions 自动运行数据与预算检查，并将 dist/ 作为完整网站上传部署。检查失败时不覆盖当前成功部署。无需 docs 副本，也无需运行 publish-github.R。删除 dist 中的资源并提交后，新部署将反映删除结果。

每次 Push 都会触发工作流。必须先 Commit 再 Push；只保存或只 Commit 不会更新公开网站。登录使用 Git 的正常 GitHub 认证流程，勿将密码或令牌提交到仓库。
