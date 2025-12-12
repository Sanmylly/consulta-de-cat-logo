# API Documentation - Sistema de Consulta de Estoque

## 📋 Visão Geral

Esta documentação descreve os endpoints da API REST do Sistema de Consulta de Estoque. A API é construída com Node.js, Express.js e conecta-se a um banco SQL Server.

**Base URL**: `http://localhost:3001/api`

## 🔐 Autenticação

Atualmente, a API não requer autenticação. Todas as rotas são públicas.

## 📊 Modelos de Dados

### Produto
```typescript
interface Produto {
  Mercadoria: string;              // Nome do produto
  Fabricante: string;              // Nome do fabricante
  Fornecedor: string;              // Nome do fornecedor
  "Unidades em Estoque": number;   // Quantidade disponível
  "Cód Fabricante": string;        // Código de referência do fabricante
  "Código da Mercadoria": number;  // ID único do produto
  "Preço de Venda": number;        // Preço de venda
  Grupo: string;                   // Grupo/categoria do produto
  Desativado: number;              // Status (0 = ativo, 1 = desativado)
}
```

## 🛠️ Endpoints

### 1. Listar Todos os Produtos

**GET** `/products`

Retorna todos os produtos ativos (Desativado = 0) do banco de dados.

#### Parâmetros
Nenhum parâmetro necessário.

#### Resposta de Sucesso
```json
HTTP 200 OK
Content-Type: application/json

[
  {
    "Mercadoria": "Motor Honda CG 160",
    "Fabricante": "Honda",
    "Fornecedor": "Distribuidora Central",
    "Unidades em Estoque": 25,
    "Cód Fabricante": "HON160",
    "Código da Mercadoria": 1001,
    "Preço de Venda": 1250.00,
    "Grupo": "Motores",
    "Desativado": 0
  },
  {
    "Mercadoria": "Pneu 110/70-17",
    "Fabricante": "Michelin",
    "Fornecedor": "Pneus Brasil",
    "Unidades em Estoque": 150,
    "Cód Fabricante": "MIC11070",
    "Código da Mercadoria": 1002,
    "Preço de Venda": 89.90,
    "Grupo": "Pneus",
    "Desativado": 0
  }
]
```

#### Resposta de Erro
```json
HTTP 500 Internal Server Error
Content-Type: application/json

{
  "message": "Erro ao buscar produtos"
}
```

#### Exemplo de Uso
```bash
curl -X GET "http://localhost:3001/api/products"
```

---

### 2. Buscar Produtos com Filtros

**GET** `/products/search`

Busca produtos aplicando filtros específicos. Todos os parâmetros são opcionais e podem ser combinados.

#### Parâmetros de Query

| Parâmetro | Tipo | Descrição | Exemplo |
|-----------|------|-----------|---------|
| `mercadoria` | string | Nome da mercadoria (busca parcial) | `motor` |
| `fornecedor` | string | Nome do fornecedor (busca parcial) | `honda` |
| `fabricante` | string | Nome do fabricante (busca parcial) | `michelin` |
| `referencia` | string | Código de referência (busca parcial) | `HON160` |
| `grupo` | string | Grupo do produto (busca parcial) | `pneus` |
| `codigo` | number | Código da mercadoria (busca exata) | `1001` |

#### Exemplos de Uso

**Busca por nome da mercadoria:**
```bash
curl -X GET "http://localhost:3001/api/products/search?mercadoria=motor"
```

**Busca combinada:**
```bash
curl -X GET "http://localhost:3001/api/products/search?fabricante=honda&grupo=motores"
```

**Busca por código exato:**
```bash
curl -X GET "http://localhost:3001/api/products/search?codigo=1001"
```

#### Resposta de Sucesso
```json
HTTP 200 OK
Content-Type: application/json

[
  {
    "Mercadoria": "Motor Honda CG 160",
    "Fabricante": "Honda",
    "Fornecedor": "Distribuidora Central",
    "Unidades em Estoque": 25,
    "Cód Fabricante": "HON160",
    "Código da Mercadoria": 1001,
    "Preço de Venda": 1250.00,
    "Grupo": "Motores",
    "Desativado": 0
  }
]
```

#### Resposta de Erro
```json
HTTP 500 Internal Server Error
Content-Type: application/json

{
  "message": "Erro ao pesquisar produtos"
}
```

---

### 3. Buscar Produto por ID

**GET** `/products/:id`

Retorna um produto específico pelo seu código.

#### Parâmetros de Rota

| Parâmetro | Tipo | Descrição | Exemplo |
|-----------|------|-----------|---------|
| `id` | number | Código da mercadoria | `1001` |

#### Exemplo de Uso
```bash
curl -X GET "http://localhost:3001/api/products/1001"
```

#### Resposta de Sucesso
```json
HTTP 200 OK
Content-Type: application/json

{
  "Mercadoria": "Motor Honda CG 160",
  "Fabricante": "Honda",
  "Fornecedor": "Distribuidora Central",
  "Unidades em Estoque": 25,
  "Cód Fabricante": "HON160",
  "Código da Mercadoria": 1001,
  "Preço de Venda": 1250.00,
  "Grupo": "Motores",
  "Desativado": 0
}
```

#### Respostas de Erro

**Produto não encontrado:**
```json
HTTP 404 Not Found
Content-Type: application/json

{
  "message": "Produto não encontrado"
}
```

**ID inválido:**
```json
HTTP 400 Bad Request
Content-Type: application/json

{
  "message": "ID inválido"
}
```

**Erro interno:**
```json
HTTP 500 Internal Server Error
Content-Type: application/json

{
  "message": "Erro ao buscar produto com ID: 1001"
}
```

## 🔄 Sistema de Cache

### Funcionamento do Cache
- **TTL**: 1 minuto (60 segundos)
- **Estratégia**: Cache em memória
- **Atualização**: Automática quando expira
- **Aplicação**: Endpoints `/products` e `/products/search`

### Benefícios
- Reduz carga no banco de dados
- Melhora tempo de resposta
- Diminui latência para consultas frequentes

## ⚡ WebSocket (Socket.IO)

### Eventos Disponíveis

#### Conexão
```javascript
// Cliente conecta
socket.on('connect', () => {
  console.log('Conectado ao servidor');
});
```

#### Atualização de Produtos
```javascript
// Servidor envia atualizações automáticas
socket.on('updateProducts', (produtos) => {
  console.log('Produtos atualizados:', produtos);
});
```

#### Estado dos Filtros
```javascript
// Cliente informa estado dos filtros
socket.emit('updateFilterState', {
  mercadoria: 'motor',
  fabricante: 'honda'
});
```

### Lógica Inteligente
- Atualizações só são enviadas para clientes **sem filtros ativos**
- Monitoramento do banco a cada 3 segundos
- Otimização para evitar spam de atualizações

## 🚨 Códigos de Status HTTP

| Código | Descrição |
|--------|-----------|
| 200 | Sucesso |
| 400 | Requisição inválida (ID inválido) |
| 404 | Produto não encontrado |
| 500 | Erro interno do servidor |

## 🔧 Configuração do Servidor

### Variáveis de Ambiente
```env
PORT=3001
DB_USER=sa
DB_PASSWORD=qaz@123
DB_SERVER=192.168.0.5
DB_NAME=BaseAmericaMotopecas
DB_PORT=5433
```

### CORS
```javascript
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "http://192.168.0.5:5173",
  "http://192.168.0.5:3000"
];
```

## 📊 Exemplos de Integração

### JavaScript/TypeScript
```typescript
// Buscar todos os produtos
const response = await fetch('http://localhost:3001/api/products');
const produtos = await response.json();

// Buscar com filtros
const params = new URLSearchParams({
  mercadoria: 'motor',
  fabricante: 'honda'
});
const response = await fetch(`http://localhost:3001/api/products/search?${params}`);
const produtos = await response.json();

// Buscar por ID
const response = await fetch('http://localhost:3001/api/products/1001');
const produto = await response.json();
```

### Axios
```typescript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001/api'
});

// Buscar todos os produtos
const produtos = await api.get('/products');

// Buscar com filtros
const produtos = await api.get('/products/search', {
  params: {
    mercadoria: 'motor',
    fabricante: 'honda'
  }
});

// Buscar por ID
const produto = await api.get('/products/1001');
```

### cURL
```bash
# Buscar todos os produtos
curl -X GET "http://localhost:3001/api/products"

# Buscar com filtros
curl -X GET "http://localhost:3001/api/products/search?mercadoria=motor&fabricante=honda"

# Buscar por ID
curl -X GET "http://localhost:3001/api/products/1001"
```

## 🐛 Tratamento de Erros

### Tipos de Erro Comuns

1. **Erro de Conexão com Banco**
   - Verificar credenciais
   - Confirmar se SQL Server está rodando
   - Testar conectividade de rede

2. **Erro de CORS**
   - Verificar se a origem está permitida
   - Confirmar configuração do servidor

3. **Timeout**
   - Verificar performance do banco
   - Considerar otimização de queries

### Logs do Servidor
```bash
# Conexão com banco
Conectado ao SQL Server

# Erro de conexão
Falha ao conectar ao SQL Server: [detalhes do erro]

# Erro de consulta
Erro ao buscar produtos: [detalhes do erro]
```

## 📈 Performance e Limites

### Limites Recomendados
- **Produtos por página**: 48 (configurável no frontend)
- **Timeout de requisição**: 30 segundos
- **Cache TTL**: 1 minuto
- **Monitoramento**: 3 segundos

### Otimizações
- Cache em memória
- Queries otimizadas
- Índices no banco de dados
- Paginação no frontend

## 🔄 Versionamento

**Versão Atual**: 1.0.0

### Changelog
- **v1.0.0**: Versão inicial com funcionalidades básicas
  - CRUD de produtos
  - Sistema de filtros
  - Cache em memória
  - WebSocket para tempo real

---

**Última Atualização**: Dezembro 2024  
**Mantenedor**: SolutionsCompany
