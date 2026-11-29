import { NavLink } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Heading = ({ text, link }) => {
  return (
    <section className="w-full mb-6 sm:mb-8">
      <div className="flex justify-between items-end px-3 pt-3">
        {/* Heading */}
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
            {text}
          </h1>
        </div>

        {/* Explore All */}
        <NavLink
          to={link}
          className="group flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold text-gray-700 hover:text-black transition-all duration-300 pb-1 border-b border-gray-300 hover:border-black whitespace-nowrap"
        >
          Explore All
          <ArrowRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </NavLink>
      </div>

      {/* Bottom line */}
      <div className="mt-4 h-px w-full bg-gray-300" />
    </section>
  );
};

export default Heading;
