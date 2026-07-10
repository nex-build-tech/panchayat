@echo off
echo =============================================
echo   Smart Gram Panchayat - Setup Script
echo =============================================
echo.

echo [1/4] Installing dependencies...
npm install
if %errorlevel% neq 0 (
    echo ERROR: npm install failed
    pause
    exit /b %errorlevel%
)

echo.
echo [2/4] Installing Expo CLI globally...
npm install -g expo-cli eas-cli

echo.
echo [3/4] Copying environment file...
if not exist .env (
    copy .env.example .env
    echo Created .env from .env.example
    echo IMPORTANT: Update .env with your actual API keys!
) else (
    echo .env already exists, skipping
)

echo.
echo [4/4] Prebuild for Android...
npx expo prebuild --platform android

echo.
echo =============================================
echo   Setup Complete!
echo =============================================
echo.
echo To start the development server:
echo   npm run android
echo.
echo To build APK:
echo   eas build --platform android --profile preview
echo.
pause
