#!/bin/bash

# Kasi Eats Development Startup Script
echo "🍕 Starting Kasi Eats Development Environment..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker Desktop first."
    exit 1
fi

echo "✅ Docker is running"

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  No .env file found. Copying from .env.example..."
    cp .env.example .env
    echo "📝 Please edit .env file with your configuration before continuing."
    read -p "Press Enter after editing .env file..."
fi

# Start database services first
echo "🗄️  Starting database services..."
docker-compose up -d postgres redis

# Wait for databases to be ready
echo "⏳ Waiting for databases to be ready..."
sleep 10

# Check database health
echo "🔍 Checking database health..."
docker-compose exec -T postgres pg_isready -U postgres -d kasi_eats
if [ $? -eq 0 ]; then
    echo "✅ PostgreSQL is ready"
else
    echo "❌ PostgreSQL is not ready. Check logs with: docker-compose logs postgres"
    exit 1
fi

# Check Redis health
docker-compose exec -T redis redis-cli ping
if [ $? -eq 0 ]; then
    echo "✅ Redis is ready"
else
    echo "❌ Redis is not ready. Check logs with: docker-compose logs redis"
    exit 1
fi

# Start restaurant dashboard
echo "🏪 Starting Restaurant Dashboard..."
docker-compose up -d restaurant-dashboard

echo ""
echo "🎉 Kasi Eats Development Environment Started Successfully!"
echo ""
echo "📱 Access your applications:"
echo "   🏪 Restaurant Dashboard: http://localhost:3001"
echo "   🗄️  PgAdmin (Database UI): http://localhost:8080 (run with --profile dev)"
echo ""
echo "🛠️  Development commands:"
echo "   📋 View logs: docker-compose logs -f restaurant-dashboard"
echo "   🛑 Stop all: docker-compose down"
echo "   🔄 Restart: docker-compose restart restaurant-dashboard"
echo ""
echo "🧪 Run tests:"
echo "   cd restaurant-dashboard && npm test"
echo ""