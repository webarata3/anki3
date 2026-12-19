@echo off
setlocal

set "SRC=%~dp0next\out"
set "DST=%~dp0public"

if not exist "%SRC%\" (
    echo [ERROR] "%SRC%" not found. Run build in next directory first.
    exit /b 1
)

if not exist "%DST%\" (
    mkdir "%DST%"
)

echo Copying "%SRC%" to "%DST%"...
robocopy "%SRC%" "%DST%" /E /IS /IT

if %ERRORLEVEL% GEQ 8 (
    echo [ERROR] Copy failed with ERRORLEVEL=%ERRORLEVEL%.
    exit /b %ERRORLEVEL%
)

echo Copy completed successfully.
exit /b 0
