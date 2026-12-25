# ============================================================
# FDE 服务个人网站 - 后端启动脚本（PowerShell）
# 端口：8083
# ------------------------------------------------------------
# 首次启动：需联网下载依赖（保持默认，脚本不带 -o）
# 依赖就绪后：给 mvn 命令加 -o（离线）可显著提速
# ============================================================

$env:JAVA_HOME = "C:\Users\张羽\.jdks\corretto-17.0.15"
$env:JAVA_TOOL_OPTIONS = "-Dfile.encoding=UTF-8"
$env:Path = "$env:JAVA_HOME\bin;E:\Program Files\Maven\apache-maven-3.9.11\bin;$env:Path"

Push-Location "E:\01、日常工作\SME_MOM_Project\技术部\产品\FDE服务个人网站\07_后端代码"

Write-Host "[启动] FDE 网站后端启动中（端口 8083）..." -ForegroundColor Cyan
# 依赖已就绪后，可在下面命令中加入 -o 使用离线模式加速
& "mvn.cmd" spring-boot:run -DskipTests -s ".m2\settings.xml" *>&1 |
    Out-File "backend-run.log" -Encoding UTF8

Pop-Location
