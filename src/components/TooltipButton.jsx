export const TooltipButton = ({
  position = "bottom",
  colors = ["bg-red-700", "bg-green-700", "bg-blue-700"],
}) => {
  const positionClasses = {
    bottom: {
      tooltip: "bottom-full left-1/2 transform -translate-x-1/2 mb-3",
      arrow: "left-1/2 transform -translate-x-1/2 -bottom-2 border",
    },
    top: {
      tooltip: "top-full left-1/2 transform -translate-x-1/2 mt-3",
      arrow: "left-1/2 transform -translate-x-1/2 -top-2 border",
    },
  };
  return (
    <div className="relative bottom-40 left-24 group">
      {/* hover button for displaiying tooltip box */}
      <button className="relative p-4 bg-white/25 rounded-full border border-white text-xl">
        <div
          className={`hidden absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 p-2 space-x-1 rounded-lg bg-white/25 shadow-md group-hover:flex ${positionClasses[position].tooltip}`} >
            {
              colors.map((color, index) => (
                <div key={index} className={`size-6 ${color} border border-white rounded-full`} />
              ))
            }

          {/* tooltip arrow */}
          <div
            className={`absolute ${positionClasses} left-1/2 transform -translate-x-1/2 -bottom-2 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-white/35`}
          ></div>
        </div>
      </button>
    </div>
  );
};
