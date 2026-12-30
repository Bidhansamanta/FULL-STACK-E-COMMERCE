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

      setProduct(res.data.data);
    } catch (error) {
      if (error.response) {
        // Server response এসেছে
        console.log("Server Error:", error.response.status);
        console.log("Message:", error.response.data);
      } else if (error.request) {
        // Request পাঠানো হয়েছে কিন্তু response পাওয়া যায়নি
        console.log("Network Error:", error.message);
      } else {
        // Request তৈরি করার সময় সমস্যা
        console.log("Error:", error.message);
      }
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
