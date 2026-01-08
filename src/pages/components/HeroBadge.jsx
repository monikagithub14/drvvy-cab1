const HeroBadge = ({ title, subtitle1,subtitle2 }) => {
  return (
    <div className="flex items-center gap-3 bg-white rounded-full px-4 py-3 shadow-md">
      
      {/* Left Circle */}
      <div className="flex items-center justify-center min-w-[42px] h-[42px] rounded-full bg-[#D9FF3F] text-black font-bold text-sm">
        {title}
      </div>

      {/* Text */}
      <div className="leading-tight">
        <p className="text-sm font-semibold text-black">
          {subtitle1.split(" ")}
        </p>
        <p className="text-xs text-gray-500">
          {subtitle2.split(" ").join(" ")}
        </p>
      </div>

    </div>
  );
};

export default HeroBadge;
