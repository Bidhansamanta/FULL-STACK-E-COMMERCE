const OverviewCard = ({
  title,
  value,
  description,
  icon: Icon,
  iconBg,
  iconColor,
}) => {
  return (
    <div className="bg-[#111111] border border-white/10 rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>

          <h2 className="text-3xl font-bold mt-3">{value}</h2>

          <p className="text-xs text-gray-500 mt-2">{description}</p>
        </div>

        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconBg}`}
        >
          <Icon size={24} className={iconColor} />
        </div>
      </div>
    </div>
  );
};

export default OverviewCard;
