import { useContext } from "react";
import { useParams } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";

const ProductDetails =() => {

  const product = useContext(ProductContext);
  
  const {id} = useParams();

  return (
    <>
    <h1>Product Details:{id}</h1>
    </>
  )
}

export default ProductDetails;