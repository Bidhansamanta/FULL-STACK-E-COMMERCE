import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import Card from "../components/Card";
import Heading from "../components/Heading";

const Shop = () => {
  const product = useContext(ProductContext);

  return (
    <>
    <Heading text="Curated Collection" />
      <div className="w-full grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 p-4 sm:p-6 md:p-10">
        {product?.map((item) => (
          <Card key={item._id} item={item} />
        ))}
      </div>
    </>
  );
};

export default Shop;
