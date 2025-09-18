@echo off
REM Kasi Eats Development Startup Script for Windows

echo 🍕 Starting Kasi Eats Development Environment...

REM Check if Docker is running
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not running. Please start Docker Desktop first.
    pause
    exit /b 1
)

echo ✅ Docker is running

REM Check if .env file exists
if not exist .env (
    echo ⚠️  No .env file found. Copying from .env.example...
    copy .env.example .env
    echo 📝 Please edit .env file with your configuration before continuing.
    pause
)

REM Start database services first
echo 🗄️  Starting database services...
docker-compose up -d postgres redis

REM Wait for databases to be ready
echo ⏳ Waiting for databases to be ready...
timeout /t 10 /nobreak >nul

REM Check database health
echo 🔍 Checking database health...
docker-compose exec -T postgres pg_isready -U postgres -d kasi_eats
if %errorlevel% equ 0 (
    echo ✅ PostgreSQL is ready
) else (
    echo ❌ PostgreSQL is not ready. Check logs with: docker-compose logs postgres
    pause
    exit /b 1
)

REM Check Redis health
docker-compose exec -T redis redis-cli ping
if %errorlevel% equ 0 (
    echo ✅ Redis is ready
) else (
    echo ❌ Redis is not ready. Check logs with: docker-compose logs redis
    pause
    exit /b 1
)

REM Start restaurant dashboard
echo 🏪 Starting Restaurant Dashboard...
docker-compose up -d restaurant-dashboard

echo.
echo 🎉 Kasi Eats Development Environment Started Successfully!
echo.
echo 📱 Access your applications:
echo    🏪 Restaurant Dashboard: http://localhost:3001
echo    🗄️  PgAdmin (Database UI): http://localhost:8080 (run with --profile dev)
echo.
echo 🛠️  Development commands:
echo    📋 View logs: docker-compose logs -f restaurant-dashboard
echo    🛑 Stop all: docker-compose down
echo    🔄 Restart: docker-compose restart restaurant-dashboard
echo.
echo 🧪 Run tests:
echo    cd restaurant-dashboard ^&^& npm test
echo.
pause