import { useContext } from 'react';
import { DataContext } from '../context/DataContext';

function ModalProduct() {
  const { isModalOpen, setIsModalOpen, selectedProduct, factor } = useContext(DataContext);

  if (!isModalOpen || !selectedProduct) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
      <div style={{ background: 'white', padding: '30px', borderRadius: '10px', maxWidth: '400px', textAlign: 'center' }}>
        <img src={selectedProduct.image} alt={selectedProduct.title} style={{ width: '150px', height: '150px', objectFit: 'contain' }} />
        <p>{selectedProduct.title}</p>
        <p>{selectedProduct.description}</p>
        <p><strong>Q{(selectedProduct.price * factor).toFixed(2)}</strong></p>
        <button onClick={() => setIsModalOpen(false)}>Cerrar</button>
      </div>
    </div>
  );
}

export default ModalProduct;