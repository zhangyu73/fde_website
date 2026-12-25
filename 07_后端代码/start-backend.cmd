@echo off
chcp 65001 >nul
REM ============================================================
REM FDE 服务个人网站 - 后端启动（端口 8083）
REM 首次需联网下载依赖；依赖就绪后可给 mvn 加 -o 离线加速
REM ============================================================
set "JAVA_HOME=C:\Users\张羽\.jdks\corretto-17.0.15"
set "MAVEN_HOME=E:\Program Files\Maven\apache-maven-3.9.11"
set "PATH=%JAVA_HOME%\bin;%MAVEN_HOME%\bin;%PATH%"
set "JAVA_TOOL_OPTIONS=-Dfile.encoding=UTF-8"

E:
cd "E:\01、日常工作\SME_MOM_Project\技术部\产品\FDE服务个人网站\07_后端代码"

echo [启动] FDE 网站后端启动中（端口 8083）...
call mvn spring-boot:run -DskipTests -s ".m2\settings.xml" > backend-run.log 2>&1
