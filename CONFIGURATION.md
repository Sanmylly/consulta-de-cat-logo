# Configuração de Ambiente - Sistema de Consulta de Estoque

## 🔧 Arquivos de Configuração

### Backend (.env)
```env
# Configurações do Servidor
NODE_ENV=development
PORT=3001

# Configurações do Banco de Dados
DB_USER=sa
DB_PASSWORD=qaz@123
DB_SERVER=192.168.0.5
DB_NAME=BaseAmericaMotopecas
DB_PORT=5433

# Configurações de Segurança
DB_ENCRYPT=true
DB_TRUST_SERVER_CERTIFICATE=true

# Configurações de Cache
CACHE_TTL=60000
MONITOR_INTERVAL=3000

# Configurações de CORS
CORS_ORIGINS=http://localhost:3000,http://localhost:5173,http://192.168.0.5:3000,http://192.168.0.5:5173
```

**⚠️ IMPORTANTE**: 
- Nunca commite o arquivo `.env` no Git
- Use o arquivo `ENV_TEMPLATE.md` como referência
- Mantenha suas credenciais seguras
- Em produção, use variáveis de ambiente do servidor

### Frontend (.env.local)
```env
# URL da API Backend
NEXT_PUBLIC_API_URL=http://localhost:3001

# Configurações de Desenvolvimento
NEXT_PUBLIC_DEV_MODE=true
NEXT_PUBLIC_DEBUG=false

# Configurações de Performance
NEXT_PUBLIC_PAGE_SIZE=48
NEXT_PUBLIC_AUTO_REFRESH_INTERVAL=30000
```

### Frontend (.env.production)
```env
# URL da API Backend (Produção)
NEXT_PUBLIC_API_URL=https://api.solutionscompany.com

# Configurações de Produção
NEXT_PUBLIC_DEV_MODE=false
NEXT_PUBLIC_DEBUG=false

# Configurações de Performance
NEXT_PUBLIC_PAGE_SIZE=48
NEXT_PUBLIC_AUTO_REFRESH_INTERVAL=60000
```

## 🗄️ Configuração do Banco de Dados

### SQL Server Configuration
```sql
-- Criar banco de dados
CREATE DATABASE BaseAmericaMotopecas;
GO

-- Usar o banco
USE BaseAmericaMotopecas;
GO

-- Criar tabela de produtos
CREATE TABLE [dbo].[Cadastro de mercadorias] (
    [Código da Mercadoria] INT IDENTITY(1,1) PRIMARY KEY,
    [Mercadoria] NVARCHAR(255) NOT NULL,
    [Fabricante] NVARCHAR(255),
    [Fornecedor] NVARCHAR(255),
    [Unidades em Estoque] INT DEFAULT 0,
    [Cód Fabricante] NVARCHAR(100),
    [Preço de Venda] DECIMAL(10,2) DEFAULT 0.00,
    [Grupo] NVARCHAR(100),
    [Desativado] BIT DEFAULT 0,
    [Data_Criacao] DATETIME2 DEFAULT GETDATE(),
    [Data_Atualizacao] DATETIME2 DEFAULT GETDATE()
);
GO

-- Criar índices para performance
CREATE INDEX IX_Mercadoria ON [dbo].[Cadastro de mercadorias] ([Mercadoria]);
CREATE INDEX IX_Fabricante ON [dbo].[Cadastro de mercadorias] ([Fabricante]);
CREATE INDEX IX_Fornecedor ON [dbo].[Cadastro de mercadorias] ([Fornecedor]);
CREATE INDEX IX_Grupo ON [dbo].[Cadastro de mercadorias] ([Grupo]);
CREATE INDEX IX_Desativado ON [dbo].[Cadastro de mercadorias] ([Desativado]);
GO

-- Inserir dados de exemplo
INSERT INTO [dbo].[Cadastro de mercadorias] 
([Mercadoria], [Fabricante], [Fornecedor], [Unidades em Estoque], [Cód Fabricante], [Preço de Venda], [Grupo])
VALUES
('Motor Honda CG 160', 'Honda', 'Distribuidora Central', 25, 'HON160', 1250.00, 'Motores'),
('Pneu 110/70-17', 'Michelin', 'Pneus Brasil', 150, 'MIC11070', 89.90, 'Pneus'),
('Óleo 15W40', 'Castrol', 'Lubrificantes Ltda', 200, 'CAS15W40', 45.50, 'Lubrificantes'),
('Filtro de Ar', 'Fram', 'Filtros Auto', 75, 'FRA001', 25.00, 'Filtros'),
('Vela de Ignição', 'NGK', 'Ignição Brasil', 300, 'NGK001', 15.90, 'Ignição');
GO
```

### Configuração de Usuário SQL Server
```sql
-- Criar usuário para a aplicação
CREATE LOGIN [app_user] WITH PASSWORD = 'AppPassword123!';
GO

-- Criar usuário no banco
USE BaseAmericaMotopecas;
CREATE USER [app_user] FOR LOGIN [app_user];
GO

-- Conceder permissões
ALTER ROLE db_datareader ADD MEMBER [app_user];
ALTER ROLE db_datawriter ADD MEMBER [app_user];
GO
```

## 🌐 Configuração de Rede

### Firewall (Windows)
```powershell
# Permitir porta 3001 (Backend)
New-NetFirewallRule -DisplayName "Backend API" -Direction Inbound -Protocol TCP -LocalPort 3001 -Action Allow

# Permitir porta 3000 (Frontend)
New-NetFirewallRule -DisplayName "Frontend App" -Direction Inbound -Protocol TCP -LocalPort 3000 -Action Allow

# Permitir porta SQL Server
New-NetFirewallRule -DisplayName "SQL Server" -Direction Inbound -Protocol TCP -LocalPort 5433 -Action Allow
```

### Firewall (Linux)
```bash
# Permitir portas necessárias
sudo ufw allow 3001/tcp
sudo ufw allow 3000/tcp
sudo ufw allow 5433/tcp
```

## 🔒 Configurações de Segurança

### SSL/TLS (Produção)
```javascript
// server.js - Configuração HTTPS
const https = require('https');
const fs = require('fs');

const options = {
  key: fs.readFileSync('path/to/private-key.pem'),
  cert: fs.readFileSync('path/to/certificate.pem')
};

const server = https.createServer(options, app);
```

### CORS Seguro
```javascript
// Configuração CORS para produção
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = [
      'https://solutionscompany.com',
      'https://app.solutionscompany.com'
    ];
    
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200
};
```

## 📊 Configurações de Monitoramento

### Logs Estruturados
```javascript
// winston.config.js
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { service: 'estoque-api' },
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
    new winston.transports.Console({
      format: winston.format.simple()
    })
  ]
});
```

### Health Check
```javascript
// health.js
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    version: process.env.npm_package_version
  });
});
```

## 🚀 Configurações de Deploy

### PM2 (Process Manager)
```javascript
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'estoque-backend',
    script: 'server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'development',
      PORT: 3001
    },
    env_production: {
      NODE_ENV: 'production',
      PORT: 3001
    }
  }]
};
```

### Nginx (Reverse Proxy)
```nginx
# /etc/nginx/sites-available/estoque
server {
    listen 80;
    server_name api.solutionscompany.com;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🔧 Scripts de Configuração

### setup.sh (Linux/Mac)
```bash
#!/bin/bash

# Instalar dependências
npm install
cd backend && npm install
cd ../frontend && npm install

# Configurar banco de dados
echo "Configurando banco de dados..."
# Adicionar comandos de configuração do banco

# Configurar variáveis de ambiente
cp .env.example .env
cp frontend/.env.example frontend/.env.local

echo "Configuração concluída!"
echo "Execute 'npm start' para iniciar o projeto"
```

### setup.bat (Windows)
```batch
@echo off

REM Instalar dependências
npm install
cd backend
npm install
cd ..\frontend
npm install

REM Configurar variáveis de ambiente
copy .env.example .env
copy frontend\.env.example frontend\.env.local

echo Configuração concluída!
echo Execute 'npm start' para iniciar o projeto
pause
```

## 📋 Checklist de Configuração

### ✅ Pré-requisitos
- [ ] Node.js 18+ instalado
- [ ] SQL Server configurado
- [ ] Portas 3000 e 3001 liberadas
- [ ] Git configurado

### ✅ Configuração do Banco
- [ ] Banco de dados criado
- [ ] Tabela criada com estrutura correta
- [ ] Índices criados
- [ ] Dados de exemplo inseridos
- [ ] Usuário da aplicação criado

### ✅ Configuração da Aplicação
- [ ] Dependências instaladas
- [ ] Arquivos .env configurados
- [ ] Credenciais do banco atualizadas
- [ ] URLs da API configuradas

### ✅ Testes
- [ ] Conexão com banco testada
- [ ] API respondendo corretamente
- [ ] Frontend carregando dados
- [ ] Temas funcionando
- [ ] Filtros funcionando

---

**Versão**: 1.0.0  
**Última Atualização**: Dezembro 2024
