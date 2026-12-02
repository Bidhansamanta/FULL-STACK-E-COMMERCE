
import { NavLink } from "react-router-dom";
import {
  Laptop,
  Shirt,
  Armchair,
  CookingPot,
  Smartphone,
  Watch,
  ArrowRight,
  Footprints,
  ToyBrick,
} from "lucide-react";

const Categories = () => {
  const categories = [
    {
      name: "Electronics",
      image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
      description: "Explore the latest electronic gadgets.",
      icon: Laptop,
      color: "bg-blue-50",
    },
    {
      name: "Fashion",
      image:
        "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600",
      description: "Discover your perfect style.",
      icon: Shirt,
      color: "bg-pink-50",
    },
    {
      name: "Furniture",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600",
      description: "Make your home more beautiful.",
      icon: Armchair,
      color: "bg-orange-50",
    },
    {
      name: "Kitchen",
      image:
        "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600",
      description: "Everything for your kitchen.",
      icon: CookingPot,
      color: "bg-green-50",
    },
    {
      name: "Smartphones",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
      description: "Find your favorite smartphones.",
      icon: Smartphone,
      color: "bg-purple-50",
    },
    {
      name: "Accessories",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
      description: "Complete your everyday look.",
      icon: Watch,
      color: "bg-yellow-50",
    },
    {
      name: "Footwear",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
      description: "Discover stylish shoes for every occasion.",
      icon: Footprints,
      color: "bg-red-50",
    },
    {
      name: "Soft Toys",
      image:
        "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600",
      description: "Explore fun toys for everyone.",
      icon: ToyBrick,
      color: "bg-amber-50",
    },
  ];

  return (
    <section className="bg-gray-50 px-4 py-4 sm:px-6 sm:py-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Categories Grid / Mobile Slider */}
        <div
          className="
            flex gap-4 overflow-x-auto pb-2
            snap-x snap-mandatory
            scrollbar-hide
            sm:grid sm:grid-cols-2 sm:gap-6
            sm:overflow-visible sm:pb-0
            lg:grid-cols-3
          "
        >
          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <NavLink
                key={index}
                to={`/categories/${category.name}`}
                className="
                  group w-[75%] min-w-[75%] shrink-0
                  snap-start overflow-hidden rounded-2xl
                  border border-gray-200 bg-white
                  transition duration-300
                  hover:-translate-y-1 hover:shadow-xl
                  sm:w-auto sm:min-w-0 sm:shrink
                "
              >
                {/* Category Image */}
                <div className="relative h-36 overflow-hidden sm:h-52 lg:h-64">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/20" />

                  <div
                    className={`absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full ${category.color} sm:left-5 sm:top-5 sm:h-12 sm:w-12`}
                  >
                    <Icon size={22} className="text-gray-800" />
                  </div>
                </div>

                {/* Category Information */}
                <div className="flex items-center justify-between gap-2 p-3 sm:p-5">
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-bold text-gray-900 sm:text-xl">
                      {category.name}
                    </h2>

                    <p className="mt-1 line-clamp-2 text-[10px] leading-4 text-gray-500 sm:text-sm sm:leading-5">
                      {category.description}
                    </p>
                  </div>

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 transition group-hover:bg-black group-hover:text-white sm:h-10 sm:w-10">
                    <ArrowRight size={18} />
                  </div>
                </div>
              </NavLink>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Categories;
