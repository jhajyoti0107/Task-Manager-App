# TaskFlow Startup Script for Windows
# Run this script to install all dependencies and start the Task Manager app

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "   TaskFlow - Task Manager App " -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan

# Install backend dependencies
Write-Host "`n[1/4] Installing backend dependencies..." -ForegroundColor Yellow
Set-Location "$PSScriptRoot\backend"
npm install
if ($LASTEXITCODE -ne 0) { Write-Host "Backend install failed!" -ForegroundColor Red; exit 1 }

# Install frontend dependencies
Write-Host "`n[2/4] Installing frontend dependencies..." -ForegroundColor Yellow
Set-Location "$PSScriptRoot\frontend"
npm install
if ($LASTEXITCODE -ne 0) { Write-Host "Frontend install failed!" -ForegroundColor Red; exit 1 }

# Start backend in a new PowerShell window
Write-Host "`n[3/4] Starting backend server on port 5000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$PSScriptRoot\backend'; Write-Host 'Backend starting...' -ForegroundColor Cyan; npm start"

Start-Sleep -Seconds 2

# Start frontend dev server in a new PowerShell window
Write-Host "`n[4/4] Starting frontend server on port 5173..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$PSScriptRoot\frontend'; Write-Host 'Frontend starting...' -ForegroundColor Cyan; npm run dev"

Write-Host "`n==================================================" -ForegroundColor Green
Write-Host "   App started!" -ForegroundColor Green
Write-Host "   Frontend: http://localhost:5173" -ForegroundColor Green
Write-Host "   Backend:  http://localhost:5000" -ForegroundColor Green
Write-Host "==================================================" -ForegroundColor Green
Write-Host "`nOpening app in browser in 4 seconds..." -ForegroundColor Yellow
Start-Sleep -Seconds 4
Start-Process "http://localhost:5173"
