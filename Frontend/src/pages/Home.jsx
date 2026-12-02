import { useContext } from "react";
import Heading from "../components/Heading";
import HeroSlider from "../components/HeroSlider";
import { ProductContext } from "../context/ProductContext";
import Card from "../components/Card";
import Categories from "./Categories";

const Home = () => {
  const product = useContext(ProductContext);

  return (
    <>
      <HeroSlider />
      <div className="mt-4 h-px w-full bg-gray-500" />
      <Heading text="Featured Categories" />
      <Categories />
      <div className="mt-4 h-px w-full bg-gray-500" />
      <Heading text="Trending Now" />
      <div className="w-full grid bg-gray-500 grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 p-4 sm:p-6 md:p-10">
        {product?.map((item) => (
          <Card key={item._id} item={item} />
        ))}
      </div>
    </>
  );
};

export default Home;
