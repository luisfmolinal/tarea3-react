import { createContext, useState } from "react";

export const DataContext = createContext();

export function DataProvider({ children }) {
    const [factor, setFactor] = useState(1);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <DataContext.Provider value={{ factor, setFactor, selectedProduct, setSelectedProduct, isModalOpen, setIsModalOpen }}>
            {children}            
        </DataContext.Provider>

    );
}