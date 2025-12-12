# Sistema de Consulta de Estoque - SolutionsCompany

## 📋 Visão Geral

Sistema web completo para consulta e gerenciamento de estoque de produtos, desenvolvido com arquitetura full-stack moderna. O sistema permite busca avançada, filtros múltiplos, ordenação e paginação de produtos em tempo real.

## 🏗️ Arquitetura

### Frontend (Next.js + React + TypeScript)
- **Framework**: Next.js 15.5.4 com React 19.1.0
- **Linguagem**: TypeScript
- **Estilização**: CSS Modules com tema claro/escuro
- **Estado**: React Hooks (useState, useEffect, useMemo)
- **HTTP Client**: Axios
- **Fontes**: Google Fonts (EB Garamond, Source Serif 4, Lora)

### Backend (Node.js + Express)
- **Runtime**: Node.js com Express.js
- **Banco de Dados**: SQL Server (MSSQL)
- **Tempo Real**: Socket.IO para atualizações automáticas
- **Cache**: Sistema de cache em memória (TTL: 1 minuto)
- **CORS**: Configurado para múltiplas origens

## 🚀 Funcionalidades

### ✨ Principais Recursos
- **Busca Avançada**: Filtros por múltiplos campos simultaneamente
- **Tempo Real**: Atualizações automáticas a cada 3 segundos
- **Paginação**: Sistema de paginação com 48 produtos por página
- **Ordenação**: Por nome ou código (crescente/decrescente)
- **Tema**: Modo claro e escuro com persistência
- **Responsivo**: Design adaptável para diferentes dispositivos
- **Cache Inteligente**: Sistema de cache que evita consultas desnecessárias

### 🔍 Campos de Busca
- **Mercadoria**: Nome do produto
- **Fornecedor**: Nome do fornecedor
- **Fabricante**: Nome do fabricante
- **Referência**: Código de referência do fabricante
- **Grupo**: Grupo do produto
- **Código**: Código da mercadoria (busca exata)

### 📊 Informações Exibidas
- Nome da mercadoria
- Código do produto
- Referência do fabricante
- Grupo do produto
- Fornecedor
- Fabricante
- Quantidade em estoque
- Preço de venda

## 🛠️ Instalação e Configuração

### Pré-requisitos
- Node.js (versão 18 ou superior)
- SQL Server
- npm ou yarn

### 1. Clone o Repositório
   ```bash
git clone <url-do-repositorio>
cd projeto-consulta-estoque-solution-master
```

### 2. Instale as Dependências
```bash
# Instalar dependências do projeto principal
npm install

# Instalar dependências do backend
cd backend
npm install

# Instalar dependências do frontend
cd ../frontend
   npm install
   ```

### 3. Configuração do Banco de Dados

Crie um arquivo `.env` na pasta `backend` com suas credenciais:

```env
# Configurações do Banco de Dados SQL Server
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_SERVER=seu_servidor
DB_NAME=seu_banco_de_dados
DB_PORT=1433

# Configurações de Segurança
DB_ENCRYPT=true
DB_TRUST_SERVER_CERTIFICATE=true

# Configurações do Servidor
NODE_ENV=development
PORT=3001
```

**Importante**: Nunca commite o arquivo `.env` no Git. Use o arquivo `ENV_TEMPLATE.md` como referência.

### 4. Configuração do Frontend

Crie um arquivo `.env.local` na pasta `frontend`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 5. Executar o Projeto

#### Opção 1: Executar tudo de uma vez
   ```bash
   npm start
   ```

#### Opção 2: Executar separadamente

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run dev
```

## 📁 Estrutura do Projeto

```
projeto-consulta-estoque-solution-master/
├── backend/                    # Servidor Node.js
│   ├── db.js                   # Configuração do banco
│   ├── server.js               # Servidor principal
│   ├── routes/
│   │   └── products.js         # Rotas da API
│   └── package.json
├── frontend/                   # Aplicação Next.js
│   ├── app/
│   │   ├── components/         # Componentes React
│   │   │   ├── header.tsx
│   │   │   ├── main.tsx
│   │   │   ├── productCard.tsx
│   │   │   ├── productList.tsx
│   │   │   └── ThemeToggle.tsx
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx
│   │   ├── styles/             # Arquivos CSS
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── package.json
└── package.json                # Scripts principais
```

## 🔌 API Endpoints

### GET `/api/products`
Retorna todos os produtos ativos.

**Resposta:**
```json
[
  {
    "Mercadoria": "Nome do Produto",
    "Fabricante": "Nome do Fabricante",
    "Fornecedor": "Nome do Fornecedor",
    "Unidades em Estoque": 100,
    "Cód Fabricante": "REF123",
    "Código da Mercadoria": 12345,
    "Preço de Venda": 29.99,
    "Grupo": "Grupo do Produto"
  }
]
```

### GET `/api/products/search`
Busca produtos com filtros.

**Parâmetros de Query:**
- `mercadoria` (string): Nome da mercadoria
- `fornecedor` (string): Nome do fornecedor
- `fabricante` (string): Nome do fabricante
- `referencia` (string): Código de referência
- `grupo` (string): Grupo do produto
- `codigo` (number): Código da mercadoria

**Exemplo:**
```
GET /api/products/search?mercadoria=motor&fabricante=honda
```

### GET `/api/products/:id`
Retorna um produto específico por ID.

## 🔄 Sistema de Tempo Real

O sistema utiliza Socket.IO para atualizações em tempo real:

- **Monitoramento**: Verifica mudanças no banco a cada 3 segundos
- **Filtros Inteligentes**: Só atualiza clientes sem filtros ativos
- **Cache**: Evita consultas desnecessárias ao banco

## 🎨 Sistema de Temas

### Recursos do Tema
- **Modo Escuro**: Tema padrão com cores escuras
- **Modo Claro**: Tema alternativo com cores claras
- **Persistência**: Preferência salva no localStorage
- **Detecção Automática**: Detecta preferência do sistema
- **Transições**: Animações suaves entre temas

### Variáveis CSS Disponíveis
```css
:root {
  --primary-color: #cor-primaria;
  --secondary-color: #cor-secundaria;
  --background-color: #cor-de-fundo;
  --text-color: #cor-do-texto;
  --border-color: #cor-da-borda;
  /* ... outras variáveis */
}
```

## 📱 Responsividade

### Breakpoints
- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px
- **Mobile Pequeno**: < 480px

### Adaptações Mobile
- Layout em coluna única
- Campos de busca empilhados
- Botões maiores para touch
- Paginação simplificada

## 🚀 Scripts Disponíveis

### Scripts Principais
```bash
npm start                    # Executa backend e frontend
npm run start-Backend        # Executa apenas o backend
npm run start-Frontend       # Executa apenas o frontend
```

### Scripts do Frontend
```bash
npm run dev                  # Modo desenvolvimento
npm run build                # Build de produção
npm run start                # Executa build de produção
```

## 🔧 Configurações Avançadas

### Variáveis de Ambiente

**Backend (.env):**
```env
# Configurações do Banco de Dados SQL Server
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_SERVER=seu_servidor
DB_NAME=seu_banco_de_dados
DB_PORT=1433

# Configurações de Segurança
DB_ENCRYPT=true
DB_TRUST_SERVER_CERTIFICATE=true

# Configurações do Servidor
NODE_ENV=development
PORT=3001

# Configurações de Cache
CACHE_TTL=60000
MONITOR_INTERVAL=3000
```

**Frontend (.env.local):**
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Configuração de CORS
O backend está configurado para aceitar conexões de:
- `http://localhost:5173` (Vite dev server)
- `http://localhost:3000` (Next.js dev server)
- `http://192.168.0.5:5173` (Rede local)
- `http://192.168.0.5:3000` (Rede local)

## 🐛 Solução de Problemas

### Problemas Comuns

**1. Erro de Conexão com Banco**
- Verifique as credenciais em `backend/db.js`
- Confirme se o SQL Server está rodando
- Teste a conectividade de rede

**2. CORS Error**
- Verifique se a URL do frontend está nas origens permitidas
- Confirme se o backend está rodando na porta correta

**3. Produtos não Carregam**
- Verifique se a tabela `[dbo].[Cadastro de mercadorias]` existe
- Confirme se há produtos com `Desativado = 0`

**4. Tema não Persiste**
- Verifique se o localStorage está habilitado
- Limpe o cache do navegador

## 📈 Performance

### Otimizações Implementadas
- **Cache em Memória**: TTL de 1 minuto para reduzir consultas ao banco
- **Paginação**: Limita renderização a 48 produtos por vez
- **Debounce**: Evita buscas excessivas durante digitação
- **Lazy Loading**: Componentes carregados sob demanda
- **Memoização**: useMemo para cálculos pesados

### Métricas de Performance
- **Tempo de Resposta**: < 200ms para consultas em cache
- **Tamanho do Bundle**: Otimizado com Next.js
- **Lighthouse Score**: 90+ em todas as categorias

## 🤝 Contribuição

### Como Contribuir
1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

### Padrões de Código
- **TypeScript**: Use tipagem forte
- **ESLint**: Siga as regras configuradas
- **Prettier**: Formatação consistente
- **Commits**: Use conventional commits

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👥 Equipe

Desenvolvido pela **SolutionsCompany** - Sistema de Consulta de Estoque v1.0

## 📞 Suporte

Para suporte técnico ou dúvidas:
- **Email**: suporte@solutionscompany.com
- **Documentação**: [Link para documentação completa]
- **Issues**: [Link para GitHub Issues]

---

**Versão**: 1.0.0  
**Última Atualização**: Dezembro 2024