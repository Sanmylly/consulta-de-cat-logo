
import '../styles/productCard.css'

export default function ProductCard({ Product }: { Product: any }) {
    return (
        <div key={Product["Código da Mercadoria"]} className="product-card">
            <div className="card-header">
                <h3 className="product-title" title={Product["Mercadoria"]}>{Product["Mercadoria"]}</h3>
            </div>
            <div className="card-description">
                <p className="product-description" title={`Código do produto: ${Product["Código da Mercadoria"]}`}>Código do produto: {Product["Código da Mercadoria"]}</p>
                <p className="product-description" title={`Referência: ${Product["Cód Fabricante"]}`}>Referência: {Product["Cód Fabricante"]}</p>
                <p className="product-description" title={`Grupo: ${Product.Grupo}`}>Grupo: {Product.Grupo}</p>
                <p className="product-description" title={`Fornecedor: ${Product["Fornecedor"]}`}>Fornecedor: {Product["Fornecedor"]}</p>
                <p className="product-description" title={`Fabricante: ${Product["Fabricante"]}`}>Fabricante: {Product["Fabricante"]}</p>
            </div>
            <div className="card-footer">
                <p>Estoque: {Product["Unidades em Estoque"]}</p>
                <p>Preço: R$ {Product["Preço de Venda"]}</p>
            </div>
        </div>
    )
}


