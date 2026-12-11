# 在 D:/tour 项目中运行 source("publish-github.R")。
publish_tour <- function() {
  if (!file.exists("dist/index.html") || !dir.exists(".git")) stop("请先打开 D:/tour/tour.Rproj。")
  git <- unname(Sys.which("git"))
  if (!nzchar(git) && file.exists("C:/Program Files/Git/cmd/git.exe")) git <- "C:/Program Files/Git/cmd/git.exe"
  if (!nzchar(git)) stop("需要安装 Git。")
  run <- function(args, capture = FALSE) {
    result <- system2(git, vapply(args, shQuote, character(1)), stdout = if (capture) TRUE else "", stderr = "")
    status <- if (capture) attr(result, "status") else result
    if (!is.null(status) && status != 0) stop("Git 操作失败，请检查错误信息。")
    result
  }
  remote <- run(c("remote", "get-url", "origin"), TRUE)
  if (!identical(trimws(remote), "https://github.com/Zhenxin-Li/tour.git")) stop("远程仓库必须为 Zhenxin-Li/tour。")
  dir.create("docs", showWarnings = FALSE)
  items <- list.files("dist", full.names = TRUE, all.files = TRUE, no.. = TRUE)
  if (!all(file.copy(items, "docs", recursive = TRUE, overwrite = TRUE))) stop("发布文件复制失败。")
  run(c("add", "--", "dist", "docs", "README.md", "preview.R", "publish-github.R", "tour.Rproj", ".gitignore"))
  changes <- run(c("diff", "--cached", "--name-only"), TRUE)
  if (!length(changes)) { message("无内容变化。"); return(invisible(NULL)) }
  run(c("commit", "-m", "Update travel website from RStudio"))
  run(c("push", "origin", "main"))
  message("已推送到独立 tour 仓库。部署完成后访问 https://zhenxin-li.github.io/tour/")
}
publish_tour()
