import { useEffect, useState } from "react";
import Product from "./Product";

function Products() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => setProducts(data));
    }, []);

    return (
        <>
        <h2>Productos disponibles</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', padding: '10px' }}>
            {products.length > 0
            ? products.map(p => <Product key={p.id} product={p} />)
            : <p>No se han encontrado productos</p>}

        </div>
        </>
    );
}

export default Products;