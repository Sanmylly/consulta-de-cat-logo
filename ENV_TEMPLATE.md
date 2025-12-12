# Template de Configuração - Sistema de Consulta de Estoque

## Arquivo .env (backend/.env)

Crie um arquivo `.env` na pasta `backend` com o seguinte conteúdo:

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


## Importante

- **NUNCA** commite o arquivo `.env` no Git
- Use o arquivo `.env.example` como template
- Mantenha suas credenciais seguras
- Em produção, use variáveis de ambiente do servidor
