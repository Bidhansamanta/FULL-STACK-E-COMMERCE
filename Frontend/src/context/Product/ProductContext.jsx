import { createContext, useEffect, useState } from "react";

export const ProductContext = createContext();

const URL = "http://localhost:8000/api/v1/product/all-products";

export function ProductContextProvider({ children }) {
  const [product, setProduct] = useState([]);

  async function getApiData() {
    try {
      const res = await fetch(URL);

      if (!res.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await res.json();

      setProduct(data.data);
    } catch (error) {
      console.log(`Error while fetching Product: ${error.message}`);
    }
  }

  useEffect(() => {
    getApiData();
  }, []);

  return (
    <ProductContext.Provider value={product}>
      {children}
    </ProductContext.Provider>
  );
}
