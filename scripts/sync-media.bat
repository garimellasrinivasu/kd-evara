@echo off
set "PROJ=%USERPROFILE%\kalpavruksha-developers"
cd /d "%PROJ%"
echo Syncing photos and videos from your Desktop folder "EVARA PHOTOS AND VIDEOS" into the website gallery...
node scripts\sync-media.mjs
echo.
echo Done. If the website is running, refresh the Gallery page in your browser.
pause
