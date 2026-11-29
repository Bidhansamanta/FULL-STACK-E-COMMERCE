import { useState, useEffect } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { NavLink } from "react-router-dom";

const slides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1920&q=90",
    eyebrow: "THE ALTITUDE OF WINTER:",
    heading: "Architectural Outerwear",
    collection: "AUTUMN / WINTER 26",
    description: "Refined essentials engineered for modern movement",
    button: "Shop Now",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1920&q=90",
    eyebrow: "NEW SEASON ARRIVALS:",
    heading: "Elevated Everyday Style",
    collection: "NEW ARRIVALS 26",
    description: "Discover timeless pieces for your everyday wardrobe",
    button: "Explore Collection",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1920&q=90",
    eyebrow: "MADE FOR THE MOMENT:",
    heading: "Modern Minimalism",
    collection: "ESSENTIAL COLLECTION",
    description: "Less is more. Style that speaks for itself.",
    button: "Discover More",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1920&q=90",
    eyebrow: "YOUR STYLE. YOUR STORY:",
    heading: "Streetwear Redefined",
    collection: "URBAN ESSENTIALS",
    description: "Designed for comfort. Made for confidence.",
    button: "Shop Collection",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1920&q=90",
    eyebrow: "A NEW PERSPECTIVE:",
    heading: "Timeless Fashion",
    collection: "SIGNATURE COLLECTION",
    description: "Premium fashion for every occasion",
    button: "Shop Now",
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Next slide
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Previous slide
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Auto slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[currentSlide];

  return (
    <>
      <section className="w-full px-3 sm:px-5 md:px-8 mt-2">
        <div className="relative w-full h-[420px] sm:h-[500px] md:h-[600px] lg:h-[650px] overflow-hidden rounded-sm group">
          {/* Background Image */}
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.heading}
            className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/35" />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />

          {/* Top Content */}
          <div className="absolute top-8 left-5 sm:top-12 sm:left-10 md:top-16 md:left-16 lg:left-20 max-w-[500px] text-white">
            <p className="text-[10px] sm:text-xs tracking-[0.2em] uppercase mb-3 opacity-80">
              {slide.eyebrow}
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1] tracking-tight">
              {slide.heading}
            </h1>

            <NavLink
              to="/new-arrivals"
              className="inline-flex items-center gap-2 mt-5 text-[10px] sm:text-xs uppercase tracking-widest border-b border-white/60 pb-1 hover:border-white transition"
            >
              Discover the edit
              <ArrowRight size={13} />
            </NavLink>
          </div>

          {/* Bottom Content */}
          <div className="absolute bottom-6 left-5 right-5 sm:bottom-10 sm:left-10 sm:right-10 md:bottom-12 md:left-16 md:right-16 lg:left-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
            {/* Collection Details */}
            <div className="text-white max-w-xl">
              <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] mb-3 opacity-80">
                0{slide.id} — Collection
              </p>

              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold tracking-wide">
                {slide.collection}
              </h2>

              <p className="text-xs sm:text-sm mt-2 text-white/90">
                {slide.description}
              </p>
            </div>

            {/* Shop Button */}
            <NavLink
              to="/shop"
              className="w-fit bg-white text-black px-7 py-3 rounded-full text-xs sm:text-sm font-medium flex items-center gap-3 hover:bg-black hover:text-white transition duration-300"
            >
              {slide.button}
              <ArrowRight size={15} />
            </NavLink>
          </div>

          {/* Previous Button */}
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white hover:text-black transition duration-300"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white hover:text-black transition duration-300"
          >
            <ChevronRight size={20} />
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {slides.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-[3px] transition-all duration-500 ${
                  currentSlide === index
                    ? "w-8 bg-white"
                    : "w-4 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
      </section>
      <div className="mt-4 h-px w-full bg-gray-300" />
    </>
  );
};

export default HeroSlider;
