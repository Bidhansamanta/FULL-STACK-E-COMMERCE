import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { NavLink } from "react-router-dom";

const slides = [
  {
    id: 1,
    subtitle: "NEW SEASON COLLECTION",
    title: "Discover Your\nPerfect Style",
    description:
      "Upgrade your lifestyle with our exclusive collection of premium fashion and accessories.",
    button: "Shop Now",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000",
  },
  {
    id: 2,
    subtitle: "PREMIUM ELECTRONICS",
    title: "Technology Meets\nYour Lifestyle",
    description:
      "Explore the latest gadgets and smart devices designed to make your life easier.",
    button: "Explore Products",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=2000",
  },
  {
    id: 3,
    subtitle: "EXCLUSIVE COLLECTION",
    title: "Elegance In\nEvery Detail",
    description:
      "Find something extraordinary with our carefully selected premium collections.",
    button: "Discover More",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000",
  },
  {
    id: 4,
    subtitle: "SMART LIFESTYLE COLLECTION",
    title: "Upgrade Your\nEveryday Life",
    description:
      "Discover premium lifestyle products that bring comfort, style and convenience to your everyday routine.",
    button: "Explore Lifestyle",
    image:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=2000",
  },
  {
    id: 5,
    subtitle: "TRENDING FASHION",
    title: "Make Every\nMoment Stylish",
    description:
      "Explore trending fashion essentials and express your personality with confidence.",
    button: "Shop Fashion",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2000",
  },
];

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-[#080808]">
      {/* Slider */}
      <div className="relative min-h-[520px] sm:min-h-[600px] lg:min-h-[680px]">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              currentSlide === index ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* Background Image */}
            <img
              src={slide.image}
              alt={slide.title.replace("\n", " ")}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 min-h-[520px] sm:min-h-[600px] lg:min-h-[680px] flex items-center">
              <div className="max-w-2xl pt-10">
                <span className="inline-flex items-center gap-2 text-[#D4AF62] text-xs sm:text-sm tracking-[3px] font-semibold mb-5">
                  <span className="w-8 h-[1px] bg-[#D4AF62]" />
                  {slide.subtitle}
                </span>

                <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] whitespace-pre-line">
                  {slide.title}
                  <span className="text-[#D4AF62]">.</span>
                </h1>

                <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-7 mt-6 max-w-lg">
                  {slide.description}
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap items-center gap-4 mt-9">
                  <NavLink to="/shop">
                    <button className="group flex items-center gap-3 bg-[#D4AF62] text-black px-6 py-3.5 sm:px-8 sm:py-4 text-sm font-bold hover:bg-white transition-all duration-300">
                      {slide.button}
                      <ArrowRight
                        size={18}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </button>
                  </NavLink>

                  <NavLink to="/newarrivals">
                    <button className="border border-white/40 text-white px-6 py-3.5 sm:px-8 sm:py-4 text-sm font-semibold hover:border-[#D4AF62] hover:text-[#D4AF62] transition-all duration-300">
                      View Collection
                    </button>
                  </NavLink>
                </div>

                {/* Slide Number */}
                <div className="flex items-center gap-3 mt-12">
                  <span className="text-[#D4AF62] text-sm font-semibold">
                    0{index + 1}
                  </span>
                  <div className="w-20 h-[2px] bg-white/30">
                    <div
                      className="h-full bg-[#D4AF62] transition-all duration-500"
                      style={{
                        width: currentSlide === index ? "100%" : "0%",
                      }}
                    />
                  </div>
                  <span className="text-gray-400 text-sm">
                    0{slides.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="absolute z-20 bottom-8 right-5 sm:right-10 lg:right-16 flex items-center gap-3">
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center border border-white/40 text-white hover:bg-[#D4AF62] hover:text-black hover:border-[#D4AF62] transition-all"
        >
          <ChevronLeft size={22} />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center border border-white/40 text-white hover:bg-[#D4AF62] hover:text-black hover:border-[#D4AF62] transition-all"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Dot Indicators */}
      <div className="absolute z-20 bottom-10 left-5 sm:left-10 lg:left-16 flex items-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentSlide === index
                ? "w-8 bg-[#D4AF62]"
                : "w-2 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Slider;
