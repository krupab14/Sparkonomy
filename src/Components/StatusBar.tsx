
const StatusBar = () => {
  return (
    <>
      {/* The local import for boxicons was replaced with a CDN link to resolve the compilation error. */}
      <link href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' rel='stylesheet' />
      <div
        className="w-[390px] h-[54px] bg-[#E7CEE9] flex justify-between items-center shadow-[0_2px_4px_rgba(0,0,0,0.1)]"
        style={{ padding: '0 16px' }}
      >
        {/* Time */}
        <span
          className="font-['SF_Pro'] font-semibold text-[17px] text-black"
          style={{ marginLeft: '16px' }}
        >
          9:41
        </span>

        {/* Icons */}
        <div className="flex items-center gap-2 text-[20px] text-black">
          <i className='bx bx-signal-4'></i> {/* Cellular */}
          <i className='bx bx-wifi'></i>     {/* Wi-Fi */}
          <i className='bx bxs-battery'></i> {/* Battery */}
        </div>
      </div>
    </>
  );
};

export default StatusBar;

