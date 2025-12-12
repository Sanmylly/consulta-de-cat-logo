// backend/server.js
require('dotenv').config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const { poolPromise } = require("./db");
const productsRouter = require("./routes/products");

const app = express();
const server = http.createServer(app);

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000", // Next.js frontend
  "http://192.168.0.5:5173", // Garante que ambos os endereços funcionem
  "http://192.168.0.5:3000", // Next.js frontend na rede local
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST"],
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

app.use("/api", productsRouter);

const io = new Server(server, {
  cors: corsOptions,
});

// Mapa para armazenar os filtros de cada cliente
const clientFilters = new Map();

// Função para verificar se algum filtro está ativo
const areFiltersActive = (filters = {}) => {
  // Verifica se qualquer valor no objeto de filtros não é uma string vazia
  return Object.values(filters).some(
    (value) => value && String(value).trim() !== ""
  );
};

io.on("connection", (socket) => {
  console.log(`Um usuário se conectou: ${socket.id}`);

  // Ouve o evento do frontend que informa o estado dos filtros
  socket.on("updateFilterState", (filters) => {
    clientFilters.set(socket.id, filters);
  });

  socket.on("disconnect", () => {
    console.log(`Um usuário se desconectou: ${socket.id}`);
    clientFilters.delete(socket.id); // Limpa o estado do cliente quando ele desconecta
  });
});

// Função de monitoramento modificada
function monitorDatabase() {
  setInterval(async () => {
    try {
      const pool = await poolPromise;

      // PRODUTOS
      const result = await pool
        .request()
        .query(`
          SELECT TOP (2) 
            [Mercadoria], 
            [Fabricante], 
            [Fornecedor], 
            [Unidades em Estoque], 
            [Cód Fabricante], 
            [Código da Mercadoria], 
            [Preço de Venda] 
          FROM [dbo].[Cadastro de mercadorias]
        `);

      // VENDAS
      const result2 = await pool
        .request()
        .query(`
          SELECT TOP (2) 
            [Nome do Cliente], 
            [Obs], 
            [Data da Venda], 
            [Horas], 
            [Vendedor], 
            [valor pago], 
            [Cancelado], 
            [finalizarvenda], 
            [lacrar], 
            [Código da Venda] 
          FROM [dbo].[Cadastro de Vendas]
        `);

      // CLIENTES
      const result3 = await pool
        .request()
        .query(`
          SELECT TOP (2) 
            [Nome do Cliente], 
            [Código do Cliente], 
            [Razão Social], 
            [Endereço], 
            [Fone Resid], 
            [CGC], 
            [E-mail]
          FROM [dbo].[Cadastro de Clientes]
        `);

      console.log(result.recordset, result2.recordset, result3.recordset);


      // Itera sobre todos os clientes conectados
      for (const [socketId, socket] of io.sockets.sockets) {
        const filters = clientFilters.get(socketId);

        // Só envia a atualização se o cliente NÃO tiver filtros ativos
        if (!areFiltersActive(filters)) {
          socket.emit("updateProducts", result.recordset);
        }
      }
    } catch (err) {
      console.error("Erro ao monitorar o banco de dados:", err);
    }
  }, 3000);
}

monitorDatabase(); 

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
