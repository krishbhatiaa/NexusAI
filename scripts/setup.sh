#!/bin/bash
set -e
echo "=== NexusAI Setup ==="
command -v java >/dev/null || { echo "ERROR: Java 21 required"; exit 1; }
command -v mvn  >/dev/null || { echo "ERROR: Maven required"; exit 1; }
command -v node >/dev/null || { echo "ERROR: Node.js 20 required"; exit 1; }
command -v docker >/dev/null || { echo "ERROR: Docker required"; exit 1; }

echo "Starting Docker services..."
docker compose -f infrastructure/docker-compose.yml up -d

echo "Waiting for PostgreSQL..."
until docker exec nexusai-postgres pg_isready -U nexusai > /dev/null 2>&1; do sleep 1; done
echo "PostgreSQL ready"

echo "Installing frontend dependencies..."
cd frontend && npm install && cd ..

echo "Building backend..."
cd backend && mvn clean install -DskipTests -q && cd ..

echo ""
echo "=== Ready! ==="
echo "Backend:   cd backend && mvn spring-boot:run"
echo "Frontend:  cd frontend && npm run dev"
echo "Swagger:   http://localhost:8080/api/swagger-ui.html"
echo "RabbitMQ:  http://localhost:15672 (guest/guest)"
