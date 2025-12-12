const express = require("express");
const router = express.Router();
const { sql, poolPromise } = require("../db");

const query =
  "SELECT Mercadoria, Fabricante, Fornecedor, [Unidades em Estoque], [Cód Fabricante], [Código da Mercadoria], [Preço de Venda], Grupo, Desativado FROM [dbo].[Cadastro de mercadorias] WHERE Desativado = 0";

// Cache em memória
let cacheProdutos = null;
let cacheTimestamp = 0;
const CACHE_TTL = 1 * 60 * 1000; // 1 minuto

// Função para carregar dados do banco e atualizar cache
async function carregarCache() {
  const pool = await poolPromise;
  const result = await pool.request().query(query);
  cacheProdutos = result.recordset;
  cacheTimestamp = Date.now();
}

// Rota para obter todos os produtos (usa cache)
router.get("/products", async (_req, res) => {
  try {
    // Atualiza cache se expirou ou não existe
    if (!cacheProdutos || Date.now() - cacheTimestamp > CACHE_TTL) {
      await carregarCache();
    }
    res.json(cacheProdutos);
  } catch (err) {
    console.error("Erro ao buscar produtos:", err);
    res.status(500).json({ message: "Erro ao buscar produtos" });
  }
});

router.get("/products/search", async (req, res) => {
  try {
    if (!cacheProdutos || Date.now() - cacheTimestamp > CACHE_TTL) {
      await carregarCache();
    }

    const {
      fornecedor,
      fabricante,
      referencia,
      grupo,
      codigo,
      mercadoria,
      desativado,
    } = req.query;

    // Verifica se todos os filtros estão vazios ou nulos
    const filtros = [
      fornecedor,
      fabricante,
      referencia,
      grupo,
      codigo,
      mercadoria,
      desativado,
    ];
    const temFiltroValido = filtros.some((f) => f && f.trim() !== "");

    if (!temFiltroValido) {
      // Retorna todos os produtos do cache sem filtrar
      return res.json(cacheProdutos);
    }

    let resultados = cacheProdutos;

    if (mercadoria && mercadoria.trim() !== "") {
      resultados = resultados.filter(
        (p) =>
          p.Mercadoria &&
          p.Mercadoria.toLowerCase().includes(mercadoria.toLowerCase())
      );
    }
    if (fornecedor && fornecedor.trim() !== "") {
      resultados = resultados.filter(
        (p) =>
          p.Fornecedor &&
          p.Fornecedor.toLowerCase().includes(fornecedor.toLowerCase())
      );
    }
    if (fabricante && fabricante.trim() !== "") {
      resultados = resultados.filter(
        (p) =>
          p.Fabricante &&
          p.Fabricante.toLowerCase().includes(fabricante.toLowerCase())
      );
    }
    if (referencia && referencia.trim() !== "") {
      resultados = resultados.filter(
        (p) =>
          p["Cód Fabricante"] &&
          p["Cód Fabricante"].toLowerCase().includes(referencia.toLowerCase())
      );
    }
    if (grupo && grupo.trim() !== "") {
      resultados = resultados.filter(
        (p) => p.Grupo && p.Grupo.toLowerCase().includes(grupo.toLowerCase())
      );
    }
    if (codigo && codigo.trim() !== "") {
      const codigoInt = parseInt(codigo);
      if (!isNaN(codigoInt)) {
        resultados = resultados.filter(
          (p) => p["Código da Mercadoria"] === codigoInt
        );
      }
    }

    res.json(resultados);
  } catch (err) {
    console.error("Erro ao pesquisar produtos:", err);
    res.status(500).json({ message: "Erro ao pesquisar produtos" });
  }
});

// Rota para obter um produto por ID
router.get("/products/:id", async (req, res) => {
  const idInt = parseInt(req.params.id);
  if (isNaN(idInt)) {
    return res.status(400).json({ message: "ID inválido" });
  }

  try {
    const { id } = req.params;
    const pool = await poolPromise;
    const result = await pool
      .request()
      .input("id", sql.Int, id)
      .query(`${query} WHERE [Código da Mercadoria] = @id`);

    if (result.recordset.length > 0) {
      res.json(result.recordset[0]);
    } else {
      res.status(404).json({ message: "Produto não encontrado" });
    }
  } catch (err) {
    console.error(`Erro ao buscar produto com ID: ${req.params.id}`, err);
    res
      .status(500)
      .json({ message: `Erro ao buscar produto com ID: ${req.params.id}` });
  }
});

module.exports = router;
