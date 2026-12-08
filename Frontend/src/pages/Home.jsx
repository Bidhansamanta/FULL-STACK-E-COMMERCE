import CategoryCard from "../components/CategoryCard";
import Slider from "../components/Slider";


const Home = () => {
  return (
    <>
      <Slider />

      <div className="bg-[#080808] pt-6 pb-10 px-5 sm:px-8 lg:px-12">
        <h1 className="text-white text-2xl sm:text-3xl font-bold mb-6">
          Featured <span className="text-[#D4AF62]">Categories</span>
        </h1>

        <CategoryCard />
      </div>
    </>
  );
};

export default Home;
