$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
npm.cmd run build
npx.cmd cap sync android
Set-Location "$PSScriptRoot\android"
.\gradlew.bat assembleDebug
Copy-Item "$PSScriptRoot\android\app\build\outputs\apk\debug\app-debug.apk" "$PSScriptRoot\SocioSkool.apk" -Force
Write-Host "SocioSkool.apk created successfully!" -ForegroundColor Green
