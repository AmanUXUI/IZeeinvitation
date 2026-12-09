@echo off
title Push IZee Graduation Invite to GitHub
cd /d "%~dp0"
where git >nul 2>nul || (echo Git is not installed. Download it from https://git-scm.com/download/win & pause & exit /b)

if not exist ".git" git init
git add .
git commit -m "IZee Graduation Day 2026 invitation landing page"
git branch -M main
git remote remove origin >nul 2>nul
git remote add origin https://github.com/AmanUXUI/IZeeinvitation.git

echo.
echo Pushing to GitHub... (sign in if a GitHub window opens)
git push -u origin main
if errorlevel 1 (
  echo.
  echo Repo already has files - merging them first...
  git pull origin main --allow-unrelated-histories --no-edit
  git push -u origin main
)
echo.
echo Done. Check: https://github.com/AmanUXUI/IZeeinvitation
pause
