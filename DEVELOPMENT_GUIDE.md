# Guia de Desenvolvimento - Sistema de Consulta de Estoque

## 🚀 Quick Start

### 1. Configuração Rápida
```bash
# Clone e instale dependências
git clone <repo-url>
cd projeto-consulta-estoque-solution-master
npm install

# Configure o banco de dados
# Edite backend/db.js com suas credenciais

# Execute o projeto
npm start
```

### 2. URLs de Acesso
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **API Docs**: http://localhost:3001/api

## 🛠️ Ambiente de Desenvolvimento

### Estrutura de Pastas Detalhada
```
projeto-consulta-estoque-solution-master/
├── backend/                          # Servidor Node.js
│   ├── db.js                        # Configuração SQL Server
│   ├── server.js                    # Servidor Express + Socket.IO
│   ├── routes/
│   │   └── products.js              # Rotas da API
│   ├── package.json                 # Dependências do backend
│   └── node_modules/                # Dependências instaladas
├── frontend/                        # Aplicação Next.js
│   ├── app/
│   │   ├── components/              # Componentes React
│   │   │   ├── header.tsx          # Cabeçalho com logo e tema
│   │   │   ├── main.tsx            # Componente principal
│   │   │   ├── productCard.tsx     # Card de produto
│   │   │   ├── productList.tsx     # Lista de produtos
│   │   │   └── ThemeToggle.tsx     # Botão de alternar tema
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx    # Context do tema
│   │   ├── styles/                 # Arquivos CSS
│   │   │   ├── global.css          # Estilos globais
│   │   │   ├── Header.css          # Estilos do cabeçalho
│   │   │   ├── Main.css            # Estilos principais
│   │   │   ├── filters.css         # Estilos dos filtros
│   │   │   ├── productCard.css     # Estilos dos cards
│   │   │   ├── productList.css     # Estilos da lista
│   │   │   ├── pagination.css      # Estilos da paginação
│   │   │   ├── sort.css            # Estilos da ordenação
│   │   │   └── ThemeToggle.css     # Estilos do botão tema
│   │   ├── assets/                 # Imagens e recursos
│   │   ├── layout.tsx              # Layout raiz
│   │   └── page.tsx                # Página principal
│   ├── next.config.ts              # Configuração Next.js
│   ├── tsconfig.json               # Configuração TypeScript
│   ├── package.json                # Dependências do frontend
│   └── node_modules/              # Dependências instaladas
├── package.json                    # Scripts principais
└── README.md                       # Documentação principal
```

## 🔧 Configurações Detalhadas

### Backend (Node.js + Express)

#### Dependências Principais
```json
{
  "express": "^4.19.2",        // Framework web
  "cors": "^2.8.5",            // Cross-Origin Resource Sharing
  "mssql": "^11.0.1",          // Driver SQL Server
  "socket.io": "^4.7.5",       // WebSocket para tempo real
  "cross-env": "^7.0.3"        // Variáveis de ambiente cross-platform
}
```

#### Configuração do Banco (db.js)
```javascript
const config = {
  user: "sa",                    // Usuário do SQL Server
  password: "qaz@123",          // Senha do SQL Server
  server: "192.168.0.5",       // IP do servidor
  database: "BaseAmericaMotopecas", // Nome do banco
  port: 5433,                   // Porta do SQL Server
  options: {
    encrypt: true,              // Criptografia SSL
    trustServerCertificate: true // Aceita certificados auto-assinados
  }
};
```

#### Estrutura da Tabela
```sql
-- Tabela principal de produtos
CREATE TABLE [dbo].[Cadastro de mercadorias] (
    [Código da Mercadoria] INT PRIMARY KEY,
    [Mercadoria] NVARCHAR(255),
    [Fabricante] NVARCHAR(255),
    [Fornecedor] NVARCHAR(255),
    [Unidades em Estoque] INT,
    [Cód Fabricante] NVARCHAR(100),
    [Preço de Venda] DECIMAL(10,2),
    [Grupo] NVARCHAR(100),
    [Desativado] BIT DEFAULT 0
);
```

### Frontend (Next.js + React + TypeScript)

#### Dependências Principais
```json
{
  "next": "15.5.4",             // Framework React
  "react": "19.1.0",           // Biblioteca React
  "react-dom": "19.1.0",       // DOM React
  "axios": "^1.12.2",          // Cliente HTTP
  "typescript": "^5"            // Superset JavaScript
}
```

#### Configuração TypeScript (tsconfig.json)
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

## 🎨 Sistema de Temas

### Implementação
O sistema de temas utiliza CSS Custom Properties e Context API do React.

#### ThemeContext.tsx
```typescript
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}
```

#### Variáveis CSS
```css
/* Tema Escuro (padrão) */
[data-theme="dark"] {
  --primary-color: #2563eb;
  --background-color: #0f172a;
  --text-color: #f8fafc;
  --surface-color: #1e293b;
  --border-color: #334155;
}

/* Tema Claro */
[data-theme="light"] {
  --primary-color: #3b82f6;
  --background-color: #ffffff;
  --text-color: #1e293b;
  --surface-color: #f8fafc;
  --border-color: #e2e8f0;
}
```

## 🔄 Sistema de Tempo Real

### Socket.IO Implementation

#### Servidor (server.js)
```javascript
// Monitoramento do banco
function monitorDatabase() {
  setInterval(async () => {
    const result = await pool.request().query(query);
    
    // Envia apenas para clientes sem filtros
    for (const [socketId, socket] of io.sockets.sockets) {
      const filters = clientFilters.get(socketId);
      if (!areFiltersActive(filters)) {
        socket.emit("updateProducts", result.recordset);
      }
    }
  }, 3000);
}
```

#### Cliente (main.tsx)
```typescript
// Atualização automática a cada minuto
useEffect(() => {
  const interval = setInterval(() => {
    const now = new Date();
    const timeDiff = now.getTime() - lastUpdate.getTime();
    const minutesDiff = timeDiff / (1000 * 60);
    if (minutesDiff >= 1) {
      fetchAllProductsSilently();
      setLastUpdate(now);
    }
  }, 30000);
  return () => clearInterval(interval);
}, [lastUpdate]);
```

## 📱 Responsividade

### Breakpoints CSS
```css
/* Desktop */
@media (min-width: 1024px) { /* Estilos desktop */ }

/* Tablet */
@media (max-width: 1024px) { /* Estilos tablet */ }

/* Mobile */
@media (max-width: 768px) { /* Estilos mobile */ }

/* Mobile Pequeno */
@media (max-width: 480px) { /* Estilos mobile pequeno */ }
```

### Adaptações Mobile
- Layout flexível em coluna
- Campos de busca empilhados
- Botões maiores para touch
- Paginação simplificada
- Fontes responsivas (vw)

## 🚀 Scripts de Desenvolvimento

### Scripts Principais
```bash
# Executar tudo
npm start

# Apenas backend
npm run start-Backend

# Apenas frontend
npm run start-Frontend
```

### Scripts do Frontend
```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Executar build
npm run start
```

### Scripts do Backend
```bash
# Desenvolvimento
npm start

# Com debug
DEBUG=* npm start
```

## 🔍 Debugging

### Logs do Backend
```javascript
// Habilitar logs detalhados
console.log('Usuário conectado:', socket.id);
console.log('Produtos carregados:', result.recordset.length);
console.error('Erro ao conectar:', err);
```

### DevTools do Frontend
```typescript
// React DevTools
// Console logs
console.log('Produtos carregados:', allResults.length);
console.log('Filtros ativos:', filters);

// Network tab para verificar requisições
// Performance tab para análise de performance
```

## 🧪 Testes

### Estrutura de Testes (Recomendada)
```
tests/
├── backend/
│   ├── routes/
│   │   └── products.test.js
│   └── db.test.js
├── frontend/
│   ├── components/
│   │   ├── ProductCard.test.tsx
│   │   └── Main.test.tsx
│   └── utils/
└── integration/
    └── api.test.js
```

### Exemplo de Teste
```javascript
// products.test.js
const request = require('supertest');
const app = require('../server');

describe('GET /api/products', () => {
  it('should return all products', async () => {
    const response = await request(app)
      .get('/api/products')
      .expect(200);
    
    expect(Array.isArray(response.body)).toBe(true);
  });
});
```

## 📦 Build e Deploy

### Build de Produção
```bash
# Frontend
cd frontend
npm run build

# Backend (já está pronto)
cd backend
npm start
```

### Variáveis de Ambiente
```env
# .env.production
NODE_ENV=production
PORT=3001
DB_SERVER=production-server
DB_NAME=production-db
```

### Docker (Opcional)
```dockerfile
# Dockerfile.backend
FROM node:18-alpine
WORKDIR /app
COPY backend/package*.json ./
RUN npm ci --only=production
COPY backend/ .
EXPOSE 3001
CMD ["npm", "start"]
```

## 🔧 Troubleshooting

### Problemas Comuns

#### 1. Erro de Conexão SQL Server
```bash
# Verificar se o SQL Server está rodando
telnet 192.168.0.5 5433

# Verificar credenciais
sqlcmd -S 192.168.0.5,5433 -U sa -P qaz@123
```

#### 2. CORS Error
```javascript
// Verificar origens permitidas em server.js
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:5173"
];
```

#### 3. Cache Issues
```bash
# Limpar cache do npm
npm cache clean --force

# Reinstalar node_modules
rm -rf node_modules package-lock.json
npm install
```

#### 4. TypeScript Errors
```bash
# Verificar tipos
npx tsc --noEmit

# Limpar cache do TypeScript
rm -rf .next
npm run build
```

## 📈 Performance

### Otimizações Implementadas
- **Cache em memória**: TTL de 1 minuto
- **Paginação**: 48 produtos por página
- **Debounce**: Evita buscas excessivas
- **Memoização**: useMemo para cálculos
- **Lazy loading**: Componentes sob demanda

### Métricas
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.5s
- **Cumulative Layout Shift**: < 0.1

## 🤝 Contribuição

### Workflow
1. Fork do repositório
2. Branch para feature (`git checkout -b feature/nova-feature`)
3. Commit com mensagem clara
4. Push para branch
5. Pull Request

### Padrões
- **Commits**: Conventional Commits
- **Código**: ESLint + Prettier
- **Testes**: Jest + Testing Library
- **Documentação**: JSDoc para funções

---

**Versão**: 1.0.0  
**Última Atualização**: Dezembro 2024
