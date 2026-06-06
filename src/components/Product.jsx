import { useContext } from "react";
import { DataContext } from "../context/DataContext";

function Product({ product }) {
    const { factor, setSelectedProduct, setIsModalOpen } = useContext(DataContext);

    const handleClick = ()  => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    return (
        <div onClick={handleClick} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', cursor: 'pointer', textAlign: 'center' }}>
        <img src={product.image} alt={product.title} style={{ width: '100px', height: '100px', objectFit: 'contain' }} />
        <p style={{ fontSize: '12px' }}>{product.title}</p>
        <p><strong>Q{(product.price * factor).toFixed(2)}</strong> </p>
        
    </div>
      );
    }

export default Product;