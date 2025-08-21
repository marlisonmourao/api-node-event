Write-Host "🚀 Building and starting API Node Event application..." -ForegroundColor Green

# Build da imagem Docker
Write-Host "📦 Building Docker image..." -ForegroundColor Yellow
docker build -t api-node-event:latest .

# Parar e remover containers existentes
Write-Host "🛑 Stopping existing containers..." -ForegroundColor Yellow
docker-compose down

# Iniciar serviços
Write-Host "▶️ Starting services..." -ForegroundColor Yellow
docker-compose up -d

# Aguardar serviços ficarem prontos
Write-Host "⏳ Waiting for services to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Verificar status dos serviços
Write-Host "🔍 Checking service status..." -ForegroundColor Yellow
docker-compose ps

Write-Host "✅ Application is running!" -ForegroundColor Green
Write-Host "🌐 API: http://localhost:3000" -ForegroundColor Cyan
Write-Host "🗄️ Database: localhost:5432" -ForegroundColor Cyan
Write-Host "📚 Swagger Docs: http://localhost:3000/docs" -ForegroundColor Cyan
