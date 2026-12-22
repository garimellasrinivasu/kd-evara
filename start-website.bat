@echo off
set "PROJ=%USERPROFILE%\kalpavruksha-developers"
if not exist "%PROJ%\package.json" (
  echo Project folder not found: %PROJ%
  pause
  exit /b 1
)
cd /d "%PROJ%"
echo Starting the Kalpavruksha website. Your browser will open in a few seconds.
echo Keep this window open while you use the site. Close it to stop the site.
start "" cmd /c "timeout /t 12 >nul & start http://localhost:3000"
rem Clear the old build cache so the newest design always shows
if exist ".next" rmdir /s /q ".next"
if exist scripts\sync-media.mjs node scripts\sync-media.mjs
call pnpm dev
pause
