
import { useState, useEffect } from "react";

const TimePeriod = () => {
  const [selected, setSelected] = useState<"1month" | "3months" | "1year" | "custom">("3months");
  const [dateRange, setDateRange] = useState<string>("");

  // Helper function to format date as dd:mm:yyyy
  const formatDate = (date: Date): string => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}:${month}:${year}`;
  };

  // Calculate and update the date range whenever the selection changes
  useEffect(() => {
    const endDate = new Date("2025-09-13T23:01:00"); // Using the specified current time
    let startDate = new Date(endDate);

    switch (selected) {
      case "1month":
        startDate.setMonth(endDate.getMonth() - 1);
        break;
      case "1year":
        startDate.setFullYear(endDate.getFullYear() - 1);
        break;
      case "3months":
      default:
        startDate.setMonth(endDate.getMonth() - 3);
        break;
    }

    if (selected === "custom") {
      setDateRange("Select a custom date range");
    } else {
      setDateRange(`${formatDate(startDate)} - ${formatDate(endDate)}`);
    }
  }, [selected]);

  // Inline styles for complex gradients
  const selectedButtonStyle = {
    border: "1px solid #8134AF",
    background:
      "linear-gradient(159.79deg, rgba(221, 42, 123, 0.05) -5.47%, rgba(151, 71, 255, 0.05) 74.41%, rgba(51, 76, 202, 0.05) 147%)",
  };

  const selectedTextStyle = {
    background:
      "linear-gradient(169.7deg, #DD2A7B 1.49%, #9747FF 42.07%, #334CCA 99.84%)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
    fontFamily: "Roboto, sans-serif",
  };

  const baseButtonClasses =
    "box-border flex justify-center items-center border border-[#F2F2F2] rounded-2xl bg-white font-['Roboto'] text-sm leading-5 text-[#999999] cursor-pointer transition-all duration-200 ease-in-out flex-1";

  return (
    <>
      <link
        href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css"
        rel="stylesheet"
      />
      <div
        className="box-border flex flex-col items-start gap-2 w-[358px] bg-white border-2 border-[#F2F2F2] rounded-2xl"
        style={{
          padding: "16px 12px",
          margin: "auto",
          fontFamily: "Roboto, sans-serif",
        }}
      >
        {/* Header */}
        <div className="flex justify-between items-center w-full">
          <span
            style={{ fontFamily: "Roboto, sans-serif" }}
            className="font-medium text-sm leading-4 text-[#999999]"
          >
            Time Period
          </span>
          <span
            style={{ fontFamily: "Roboto, sans-serif" }}
            className="font-normal text-xs leading-[14px] text-[#999999]"
          >
            {dateRange || "dd:mm:yyyy"}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex flex-row gap-2 w-full">
          <button
            className={baseButtonClasses}
            style={{
              padding: "4px 12px",
              ...(selected === "1month" ? selectedButtonStyle : {}),
            }}
            onClick={() => setSelected("1month")}
          >
            <span
              style={
                selected === "1month"
                  ? selectedTextStyle
                  : { fontFamily: "Roboto, sans-serif" }
              }
            >
              1 Month
            </span>
          </button>
          <button
            className={baseButtonClasses}
            style={{
              padding: "4px 12px",
              ...(selected === "3months" ? selectedButtonStyle : {}),
            }}
            onClick={() => setSelected("3months")}
          >
            <span
              style={
                selected === "3months"
                  ? selectedTextStyle
                  : { fontFamily: "Roboto, sans-serif" }
              }
            >
              3 Months
            </span>
          </button>
          <button
            className={baseButtonClasses}
            style={{
              padding: "4px 12px",
              ...(selected === "1year" ? selectedButtonStyle : {}),
            }}
            onClick={() => setSelected("1year")}
          >
            <span
              style={
                selected === "1year"
                  ? selectedTextStyle
                  : { fontFamily: "Roboto, sans-serif" }
              }
              className="flex items-center"
            >
              1 Year
              <i
                className="bx bxs-crown text-base"
                style={{
                  marginLeft: "4px",
                  ...(selected === "1year" ? selectedTextStyle : {}),
                  fontFamily: "Roboto, sans-serif",
                }}
              ></i>
            </span>
          </button>
        </div>

        {/* Custom Button */}
        <button
          className="flex justify-center items-center gap-1 w-full border border-[#F2F2F2] rounded-2xl bg-white text-sm leading-5 text-[#999999] cursor-pointer"
          style={{ padding: "6px 12px", fontFamily: "Roboto, sans-serif" }}
          onClick={() => setSelected("custom")}
        >
          <i className="bx bx-calendar text-lg text-[#999999]"></i>
          <span style={{ fontFamily: "Roboto, sans-serif" }}>Custom</span>
        </button>
      </div>
    </>
  );
};

export default TimePeriod;
