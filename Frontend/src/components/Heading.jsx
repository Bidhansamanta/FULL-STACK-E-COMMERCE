
const Heading = ({ text }) => {
  return (
    <section className="w-full mb-6 sm:mb-8">
      <div className="flex justify-between items-end px-3 pt-3">
        {/* Heading */}
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
            {text}
          </h1>
        </div>
      </div>

      {/* Bottom line */}
      <div className="mt-4 h-px w-full bg-gray-500" />
    </section>
  );
};

export default Heading;
