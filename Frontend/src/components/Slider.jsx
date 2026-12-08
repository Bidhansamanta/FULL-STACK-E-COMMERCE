import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { NavLink } from "react-router-dom";

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Upgrade Your Lifestyle",
      subtitle: "LATEST COLLECTION 2026",
      description:
        "Discover premium products designed to make your everyday life better.",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600",
      button: "Shop Collection",
      bg: "bg-black/45",
    },
    {
      id: 2,
      title: "Style That Speaks",
      subtitle: "NEW FASHION ARRIVALS",
      description:
        "Explore the latest fashion trends and redefine your personal style.",
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600",
      button: "Explore Fashion",
      bg: "bg-black/40",
    },
    {
      id: 3,
      title: "Technology Meets Future",
      subtitle: "SMARTER LIVING STARTS HERE",
      description:
        "Experience powerful technology and discover your next favorite gadget.",
      image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1600",
      button: "Explore Electronics",
      bg: "bg-black/50",
    },
    {
      id: 4,
      title: "Make Your Home Beautiful",
      subtitle: "HOME & LIVING COLLECTION",
      description:
        "Transform your space with beautiful and thoughtfully designed products.",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600",
      button: "Discover More",
      bg: "bg-black/40",
    },
    {
      id: 5,
      title: "Find Your Perfect Look",
      subtitle: "EXCLUSIVE COLLECTION",
      description:
        "Discover something special with our exclusive collection and amazing deals.",
      image:
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600",
      button: "Shop Now",
      bg: "bg-black/45",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full px-3 sm:px-5 lg:px-8 py-4 sm:py-6">
      <div className="relative w-full h-[420px] sm:h-[500px] lg:h-[600px] overflow-hidden rounded-2xl sm:rounded-3xl group">
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              currentSlide === index ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* Background Image */}
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center"
            />

            {/* Overlay */}
            <div className={`absolute inset-0 ${slide.bg}`}></div>

            {/* Content */}
            <div className="absolute inset-0 flex items-center">
              <div
                className={`w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 text-white transition-all duration-700 ${
                  currentSlide === index
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
              >
                <span className="inline-block text-xs sm:text-sm font-bold tracking-[3px] text-indigo-300 mb-4">
                  {slide.subtitle}
                </span>

                <h1 className="text-3xl sm:text-5xl lg:text-7xl font-extrabold max-w-2xl leading-tight">
                  {slide.title}
                </h1>

                <p className="text-gray-200 text-sm sm:text-base lg:text-lg max-w-xl mt-5 leading-relaxed">
                  {slide.description}
                </p>

                <NavLink to="/shop">
                  <button
                    type="button"
                    className="mt-8 inline-flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white px-6 sm:px-8 py-3.5 rounded-xl font-semibold transition duration-300 shadow-lg"
                  >
                    {slide.button}
                    <ArrowRight size={19} />
                  </button>
                </NavLink>
              </div>
            </div>
          </div>
        ))}

        {/* Previous Button */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 hover:bg-white text-white hover:text-gray-900 backdrop-blur-md flex items-center justify-center transition duration-300 opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
        >
          <ChevronLeft size={26} />
        </button>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 hover:bg-white text-white hover:text-gray-900 backdrop-blur-md flex items-center justify-center transition duration-300 opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
        >
          <ChevronRight size={26} />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? "w-9 bg-indigo-500"
                  : "w-2.5 bg-white/70 hover:bg-white"
              }`}
            />
          ))}
        </div>

        {/* Slide Counter */}
        <div className="absolute bottom-6 right-6 z-20 text-white text-sm font-semibold hidden sm:block">
          0{currentSlide + 1}
          <span className="text-white/50 mx-2">/</span>0{slides.length}
        </div>
      </div>
    </section>
  );
};

export default Slider;
