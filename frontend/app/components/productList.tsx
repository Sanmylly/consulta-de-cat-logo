import ProductCard from "./productCard";
import "../styles/productList.css";


export default function ProductList({ products, className = "" }: { products: any[], className?: string }) {
    return (
        <div className={`product-list ${className}`}>
            {products.map((product) => (
                <ProductCard key={product["Código da Mercadoria"]} Product={product} />
            ))}
            
           
            
        </div>
    );
}