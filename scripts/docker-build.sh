#!/bin/bash

echo "🚀 Building and starting API Node Event application..."

# Build da imagem Docker
echo "📦 Building Docker image..."
docker build -t api-node-event:latest .

# Parar e remover containers existentes
echo "🛑 Stopping existing containers..."
docker-compose down

# Iniciar serviços
echo "▶️ Starting services..."
docker-compose up -d

# Aguardar serviços ficarem prontos
echo "⏳ Waiting for services to be ready..."
sleep 10

# Verificar status dos serviços
echo "🔍 Checking service status..."
docker-compose ps

echo "✅ Application is running!"
echo "🌐 API: http://localhost:3000"
echo "🗄️ Database: localhost:5432"
echo "📚 Swagger Docs: http://localhost:3000/docs"
