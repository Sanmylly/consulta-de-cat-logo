'use client'
import { useState, useEffect, useMemo } from "react";
import ProductList from "./productList";
import axios from "axios";
import '../styles/Main.css'
import '../styles/sort.css'
import '../styles/filters.css'
import '../styles/pagination.css'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export default function Main() {
  const [filters, setFilters]= useState({
    fornecedor: "",
    fabricante: "",
    referencia: "",
    grupo: "",
    codigo: "",
    mercadoria: "",
  })
  const [allResults, setAllResults] = useState<any>([]);
  const [results, setResults] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 12;
  const [sortField, setSortField] = useState<"nome" | "codigo">("nome");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    fetchAllProducts();
  }, []);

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

  const fetchAllProducts = async() => {
    setLoading(true);
    try{
      const response = await axios.get(`${API_URL}/api/products`);
      if(Array.isArray(response.data)){
        setAllResults(response.data);
        setPage(1);
        setLastUpdate(new Date());
      } else {
        setAllResults([]);
      }
    }
    catch (error){
      console.error("Erro ao buscar produtos:", error);
      setAllResults([]);
    } finally {
      setLoading(false);
    }
  }

  const fetchAllProductsSilently = async() => {
    try{
      const response = await axios.get(`${API_URL}/api/products`);
      if(Array.isArray(response.data)){
        setAllResults(response.data);
        setPage(1);
      } else {
        setAllResults([]);
      }
    }
    catch (error){
      console.error("Erro ao buscar produtos:", error);
      setAllResults([]);
    }
  }

  const fetchProducts = async() => {
    setLoading(true);
    let response; 
    try{
      const hasFilters = Object.values(filters).some(value => value.trim() !== "");
      
      if (!hasFilters) {
        response = await axios.get(`${API_URL}/api/products`);
      } else {
        const queryParams = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
          if (value.trim() !== "") {
            queryParams.append(key, value.trim());
          }
        });
        const queryString = queryParams.toString();
        response = await axios.get(`${API_URL}/api/products/search?${queryString}`);
      }
      if(Array.isArray(response.data)){
        setAllResults(response.data);
        setPage(1);
        setLastUpdate(new Date());
      } else {
        setAllResults([]);
      }
    }
    catch (error){
      console.error("Erro ao buscar produtos:", error);
      setAllResults([]);
    } finally {
      setLoading(false);
    }
  }
  
  const sortedAllResults = useMemo(() => {
    if (!Array.isArray(allResults)) return [] as any[];
    const clone = [...allResults];
    const dir = sortDirection === "asc" ? 1 : -1;
    clone.sort((a, b) => {
      if (sortField === "nome") {
        const an = (a?.Mercadoria ?? "").toString();
        const bn = (b?.Mercadoria ?? "").toString();
        return an.localeCompare(bn, "pt-BR", { sensitivity: "base" }) * dir;
      }
      const ac = Number(a?.["Código da Mercadoria"]);
      const bc = Number(b?.["Código da Mercadoria"]);
      if (Number.isNaN(ac) && Number.isNaN(bc)) return 0;
      if (Number.isNaN(ac)) return -1 * dir;
      if (Number.isNaN(bc)) return 1 * dir;
      return (ac - bc) * dir;
    });
    return clone;
  }, [allResults, sortField, sortDirection]);

  useEffect(() => {
    const start = (page - 1) * pageSize;
    const end = page * pageSize;
    setResults(sortedAllResults.slice(start, end));
  }, [sortedAllResults, page]);
  
  const handleInputChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target;
    const updated = {...filters, [name]: value };
    setFilters(updated);
    e.preventDefault();
  }

  const handleManualRefresh = () => {
    fetchAllProducts();
  }

  return (
    <main className="main-section">
      <h1 className="main-title animate-fade-in-up">Tabela de produtos</h1>
      <section className="filters-section animate-fade-in-up animate-delay-2">
        <div className="row">
          <input type="text" name="mercadoria" className="filter-input" onChange={handleInputChange} onKeyDown={(e)=>{ if(e.key==='Enter'){ e.preventDefault(); fetchProducts(); } }} value={filters.mercadoria} placeholder="Nome da Mercadoria"/>
          <input type="text" name="fornecedor" className="filter-input" onChange={handleInputChange} onKeyDown={(e)=>{ if(e.key==='Enter'){ e.preventDefault(); fetchProducts(); } }} value={filters.fornecedor} placeholder="Nome do Fornecedor"/>
          <input type="text" name="fabricante" className="filter-input" onChange={handleInputChange} onKeyDown={(e)=>{ if(e.key==='Enter'){ e.preventDefault(); fetchProducts(); } }} value={filters.fabricante} placeholder="Nome do Fabricante"/>
        </div>
        <div className="row">
          <input type="text" name="referencia" className="filter-input" onChange={handleInputChange} onKeyDown={(e)=>{ if(e.key==='Enter'){ e.preventDefault(); fetchProducts(); } }} value={filters.referencia} placeholder="Código de Referência"/>
          <input type="text" name="grupo" className="filter-input" onChange={handleInputChange} onKeyDown={(e)=>{ if(e.key==='Enter'){ e.preventDefault(); fetchProducts(); } }} value={filters.grupo} placeholder="Grupo do Produto"/>
          <input type="text" name="codigo" className="filter-input" onChange={handleInputChange} onKeyDown={(e)=>{ if(e.key==='Enter'){ e.preventDefault(); fetchProducts(); } }} value={filters.codigo} placeholder="Código da Mercadoria"/>
        </div>
       
        <button 
          type="button"
          onClick={fetchProducts} 
          disabled={loading}
          className="search-button"
        >
          {loading ? "Buscando..." : "Buscar Produtos"}
          <svg className="icon" aria-hidden="true" viewBox="0 0 24 24"><g><path d="M21.53 20.47l-3.66-3.66C19.195 15.24 20 13.214 20 11c0-4.97-4.03-9-9-9s-9 4.03-9 9 4.03 9 9 9c2.215 0 4.24-.804 5.808-2.13l3.66 3.66c.147.146.34.22.53.22s.385-.073.53-.22c.295-.293.295-.767.002-1.06zM3.5 11c0-4.135 3.365-7.5 7.5-7.5s7.5 3.365 7.5 7.5-3.365 7.5-7.5 7.5-7.5-3.365-7.5-7.5z"></path></g></svg>
        </button>
        <div className="update-section">
          <div className="update-box">
          <span className="last-update-label">Última atualização:</span>
                <span className="last-update-time">
                  {lastUpdate.toLocaleDateString('pt-BR')} às {lastUpdate.toLocaleTimeString('pt-BR')}
                </span>
            <button 
              type="button"
              className="refresh-button btn btn-primary hover-lift"
              onClick={handleManualRefresh}
              disabled={loading}
              title="Atualizar dados"
            >
              {loading ? (
                <>
                  <span className="loading-spinner"></span>
                  Atualizando...
                </>
              ) : (
                <>
                   Atualizar
                </>
              )}
            </button>
        </div>
        <div className="sort-box">
          <div className="sort-controls">
          <select
            className="sort-field"
            value={sortField}
            aria-label="Ordenar"
            onChange={(e) => {
              const value = e.target.value === "codigo" ? "codigo" : "nome";
              setSortField(value);
              setPage(1);
            }}
          >
            <option value="nome">Ordenar por Nome</option>
            <option value="codigo">Ordenar por Código</option>
          </select>
          <select
            className="sort-direction focus-ring"
            value={sortDirection}
            aria-label="Direção da ordenação"
            onChange={(e) => {
              const value = e.target.value === "desc" ? "desc" : "asc";
              setSortDirection(value);
              setPage(1);
            }}
          >
            <option value="asc" >Crescente</option>
            <option value="desc">Decrescente</option>
          </select>
        </div>
        </div>
        
      </div>
          
      </section>
      
      {loading ? (
        <div>
          <p className="load-text">Carregando produtos...</p>
        </div>
      ) : allResults.length === 0 ? (
        <div >
          <p className="load-text">Nenhum produto encontrado.</p>
          
        </div>
      ) : (
        <>
          <div className="results-info">
            {(() => {
              const start = (page - 1) * pageSize + 1;
              const end = Math.min(page * pageSize, allResults.length);
              return `Mostrando ${start}-${end} de ${allResults.length} produtos`;
            })()}
          </div>
          <ProductList products={results} className="animate-stagger" />
          <div className="pagination-controls">
            <button
              type="button"
              className="first-button"
              onClick={() => setPage(1)}
              disabled={page === 1}
            >
              Início
            </button>
            <button
              type="button"
              className="prev-button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Anteriores
            </button>
            <button
              type="button"
              className="next-button"
              onClick={() => setPage((p) => (p * pageSize < allResults.length ? p + 1 : p))}
              disabled={page * pageSize >= allResults.length}
            >
              Próximos
            </button>
            <button
              type="button"
              className="last-button"
              onClick={() => {
                const totalPages = Math.ceil(allResults.length / pageSize);
                setPage(totalPages);
              }}
              disabled={page === Math.ceil(allResults.length / pageSize)}
            >
              Últimos
            </button>
          </div>
        </>
      )}
    </main>
  );
}