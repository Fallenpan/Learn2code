@echo off
cd /d "%~dp0"
if not exist node_modules (
  echo Installing dependencies...
  npm install
)
if "%JWT_SECRET%"=="" set JWT_SECRET=please-change-this-secret-before-production
npm start
pause
