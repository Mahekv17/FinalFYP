# Quick Start Script for Trading Platform
# Run this script to start all three components

Write-Host "🚀 Starting Trading Platform..." -ForegroundColor Cyan
Write-Host ""

# Start Backend API
Write-Host "📡 Starting Backend API on port 5000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'c:\Users\Mahek\OneDrive\Desktop\FYP\backend-api' ; npm run dev"
Start-Sleep -Seconds 3

# Start User Frontend
Write-Host "👤 Starting User Frontend on port 8080..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'c:\Users\Mahek\OneDrive\Desktop\FYP\frontend-user\ktrade-studio-pro' ; npm run dev"
Start-Sleep -Seconds 2

# Start Admin Frontend
Write-Host "👨‍💼 Starting Admin Console on port 3000..." -ForegroundColor Magenta
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'c:\Users\Mahek\OneDrive\Desktop\FYP\frontend-admin\sentinel-console' ; npm run dev"

Write-Host ""
Write-Host "✅ All services are starting!" -ForegroundColor Green
Write-Host ""
Write-Host "📍 Services will be available at:" -ForegroundColor Cyan
Write-Host "   Backend API:    http://localhost:5000" -ForegroundColor White
Write-Host "   User Frontend:  http://localhost:8080" -ForegroundColor White
Write-Host "   Admin Console:  http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "🔑 Admin Credentials:" -ForegroundColor Cyan
Write-Host "   Email:    admin@sentinel.com" -ForegroundColor White
Write-Host "   Password: admin123" -ForegroundColor White
Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
