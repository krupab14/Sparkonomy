
type CardProps = {
  title: string;
  value: string;
  size?: "small" | "large"; // optional, matches your usage
};

const Card: React.FC<CardProps> = ({ title, value, size }) => {
  // Determine the width class based on the size prop.
  const widthClass = size === "small" ? "w-[172px]" : "w-[358px]";

  return (
    // Main card container using dynamic width and consistent height, padding, and styling.
    <div
      className={`box-border flex flex-col justify-center p-4 ${widthClass} h-[81px] bg-white border-2 border-[#F2F2F2] rounded-[16px]`}
    >
      <div
        style={{ padding: "0", marginLeft: "16px" }}
        className="card-box flex flex-col items-start gap-2"
      >
        {/* Title text with specific font styling */}
        <span className="font-medium text-[14px] leading-4 text-[#999999]">
          {title}
        </span>
        {/* Value text with specific font styling */}
        <p className="font-semibold text-[20px] leading-tight text-[#8134AF]">
          {value}
        </p>
      </div>
    </div>
  );
};

export default Card;
