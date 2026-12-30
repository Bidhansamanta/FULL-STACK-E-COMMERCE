import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const ProductContext = createContext();

const URL = `${import.meta.env.VITE_API_URL}/api/v1/product/all-products`;

export function ProductContextProvider({ children }) {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function getApiData() {
    try {
      setLoading(true);
      setError(null);

      const res = await axios.get(URL, {
        withCredentials: true,
      });

      console.log("Product API Response:", res.data.data);

      setProduct(res.data.data);
    } catch (error) {
      setError(error.response?.data?.message || error.message);
      console.log("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getApiData();
  }, []);

  return (
    <ProductContext.Provider value={{ product, setProduct, loading, error }}>
      {children}
    </ProductContext.Provider>
  );
}
