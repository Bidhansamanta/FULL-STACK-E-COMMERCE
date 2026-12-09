import {
  Smartphone,
  Shirt,
  Watch,
  Armchair,
  Sparkles,
  Dumbbell,
  ArrowRight,
  Footprints,
  ToyBrick,
} from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Electronics",
    description: "Latest gadgets & technology",
    products: "120+ Products",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=800",
    icon: Smartphone,
  },
  {
    id: 2,
    name: "Fashion",
    description: "Style that defines you",
    products: "250+ Products",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=800",
    icon: Shirt,
  },
  {
    id: 3,
    name: "Watches",
    description: "Timeless elegance",
    products: "80+ Products",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800",
    icon: Watch,
  },
  {
    id: 4,
    name: "Furniture",
    description: "Comfort meets design",
    products: "90+ Products",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800",
    icon: Armchair,
  },
  {
    id: 5,
    name: "Beauty",
    description: "Feel beautiful every day",
    products: "150+ Products",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800",
    icon: Sparkles,
  },
  {
    id: 6,
    name: "Sports",
    description: "Gear up for greatness",
    products: "110+ Products",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800",
    icon: Dumbbell,
  },
  {
    id: 7,
    name: "Smartphones",
    description: "Explore the latest smartphones",
    products: "100+ Products",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800",
    icon: Smartphone,
  },
  {
    id: 8,
    name: "Footwear",
    description: "Stylish shoes, sneakers & comfortable footwear",
    products: "150+ Products",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800",
    icon: Footprints,
  },
  {
    id: 9,
    name: "Toys",
    description: "Fun, creativity & imagination",
    products: "90+ Products",
    image:
      "https://images.unsplash.com/photo-1558060370-d644479cb6f7?q=80&w=800",
    icon: ToyBrick,
  },
  {
    id: 10,
    name: "Home & Decor",
    description: "Beautiful home accessories & handmade decorations",
    products: "120+ Products",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800",
    icon: Armchair,
  },
];

const CategoryCard = () => {
  return (
    <div
      className="
        flex gap-3 overflow-x-auto pb-4
        snap-x snap-mandatory
        scrollbar-hide
        sm:gap-4
      "
    >
      {categories.map((category) => {
        const Icon = category.icon;

        return (
          <div
            key={category.id}
            className="
              group relative flex-none
              w-[75%] sm:w-[45%]
              md:w-[32%] lg:w-[24%] xl:w-[22%]
              h-[240px] sm:h-[300px] lg:h-[340px]
              overflow-hidden rounded-sm
              border border-white/10
              snap-start cursor-pointer
            "
          >
            <img
              src={category.image}
              alt={category.name}
              loading="lazy"
              className="
                w-full h-full object-cover
                transition-transform duration-700
                group-hover:scale-110
              "
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />

            {/* Icon */}
            <div className="absolute top-3 left-3 sm:top-5 sm:left-5 w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center bg-[#D4AF62] text-black rounded-full">
              <Icon size={20} />
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 w-full p-3 sm:p-6">
              <p className="text-[#D4AF62] text-[9px] sm:text-xs tracking-widest font-semibold mb-1 sm:mb-2">
                {category.products}
              </p>

              <h3 className="text-white text-lg sm:text-2xl lg:text-3xl font-bold mb-1">
                {category.name}
              </h3>

              <p className="hidden sm:block text-gray-300 text-sm mb-4">
                {category.description}
              </p>

              <div className="flex items-center gap-2 text-[#D4AF62] text-xs sm:text-sm font-semibold">
                Explore Collection
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-2 transition-transform duration-300"
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CategoryCard;
