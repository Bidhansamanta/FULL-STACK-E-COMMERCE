const HeaderText = ({heading, text}) => {
  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
        {heading}
      </h1>

      <p className="text-sm text-gray-500 mt-2">
        {text}
      </p>
    </div>
  );
};

export default HeaderText;
