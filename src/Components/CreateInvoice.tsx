


const CreateInvoice = () => {
  return (
    <div className="flex flex-col items-center justify-center w-[358px] h-[160px] bg-[#F2F2F2] rounded-[32px] py-4 px-3 space-y-[14px] shadow-sm">
      <div className="w-[50px] h-[50px] flex items-center justify-center">
        <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="circleGradient" x1="25" y1="0" x2="25" y2="50" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DD2A7B" />
              <stop offset="0.5" stopColor="#9747FF" />
              <stop offset="1" stopColor="#334CCA" />
            </linearGradient>
          </defs>
          {/* Circle with nice medium stroke */}
          <circle cx="25" cy="25" r="20" stroke="url(#circleGradient)" strokeWidth="4" fill="none" />
          {/* Plus sign matching circle weight */}
          <rect x="17.5" y="24" width="15" height="3" rx="1.5" fill="url(#circleGradient)" />
          <rect x="24" y="17.5" width="3" height="15" rx="1.5" fill="url(#circleGradient)" />
        </svg>
      </div>
      <h2 className="text-xl font-bold bg-gradient-to-r from-[#DD2A7B] via-[#9747FF] to-[#334CCA] bg-clip-text text-transparent">
        Create New Invoice
      </h2>
      <p className="text-sm text-gray-500 font-medium">
        Start by creating and sending new invoice
      </p>
    </div>
  );
};

export default CreateInvoice;
