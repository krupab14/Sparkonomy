
type InvoiceStatus =
  | "Paid"
  | "Disputed"
  | "Partially Paid"
  | "Overdue"
  | "Awaited"
  | "Draft"
  | "Unpaid"
  | "Update Status";

// Define invoice type
type Invoice = {
  id: number;
  clientName: string;
  amount: string;
  dueDate: string;
  status: InvoiceStatus;
  icon?: "bell" | "pencil";
};

// Data for the invoices
const invoiceData: Invoice[] = [
  { id: 1, clientName: "Client Name", amount: "1,25,000", dueDate: "2024-06-15", status: "Update Status" },
  { id: 2, clientName: "Client Name", amount: "1,25,000", dueDate: "2024-06-15", status: "Unpaid" },
  { id: 3, clientName: "Income Trend", amount: "1,25,000", dueDate: "2024-06-15", status: "Disputed" },
  { id: 4, clientName: "Income Trend", amount: "1,25,000", dueDate: "2024-06-15", status: "Paid" },
  { id: 5, clientName: "Income Trend", amount: "1,25,000", dueDate: "2024-06-15", status: "Partially Paid" },
  { id: 6, clientName: "Income Trend", amount: "1,25,000", dueDate: "2024-06-15", status: "Paid" },
  { id: 7, clientName: "Income Trend", amount: "1,25,000", dueDate: "2024-06-15", status: "Overdue", icon: "bell" },
  { id: 8, clientName: "Income Trend", amount: "1,25,000", dueDate: "2024-06-15", status: "Awaited", icon: "bell" },
  { id: 9, clientName: "Income Trend", amount: "1,25,000", dueDate: "2024-06-15", status: "Draft", icon: "pencil" },
  { id: 10, clientName: "Income Trend", amount: "1,25,000", dueDate: "2024-06-15", status: "Paid" },
];

// SVGs for icons
const BellIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#999999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-5-5.917V5a1 1 0 00-2 0v.083A6 6 0 006 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

const PencilIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#999999]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);

// Typing className
type ChevronDownIconProps = {
  className?: string;
};

const ChevronDownIcon: React.FC<ChevronDownIconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${className ?? ""}`} viewBox="0 0 20 20" fill="currentColor">
    <path
      fillRule="evenodd"
      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
      clipRule="evenodd"
    />
  </svg>
);

// Component for status badges
type StatusBadgeProps = {
  status: InvoiceStatus;
};

const statusStyles: Record<Exclude<InvoiceStatus, "Update Status">, string> = {
  Paid: "bg-[#9CEFB8] text-[#34C759]",
  Disputed: "bg-[#FFB1B1] text-[#FF2D55]",
  "Partially Paid": "bg-[#FFFAE5] text-[#FFCC00]",
  Overdue: "bg-[#FFB1B1] text-[#FF2D55]",
  Awaited: "bg-[#FFFAE5] text-[#FFCC00]",
  Draft: "bg-[#F2F2F2] text-[#999999]",
  Unpaid: "bg-[#F2F2F2] text-[#999999]",
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  if (status === "Update Status") {
    return (
      <button
        className="flex items-center justify-center gap-[7.5px] text-xs font-medium text-white bg-[#8134AF] rounded-full"
        style={{ padding: "9px 15px" }}
      >
        <span>{status}</span>
        <ChevronDownIcon className="w-[15px] h-[15px] text-white" />
      </button>
    );
  }

  return (
    <span
      className={`flex justify-center items-center text-xs font-medium rounded-full ${statusStyles[status]}`}
      style={{ padding: "9px 15px" }}
    >
      {status}
    </span>
  );
};

const InvoiceList: React.FC = () => {
  return (
    <div className="flex flex-col items-start gap-2.5 w-[377px]" style={{ padding: "0" }}>
      <div className="flex justify-between items-center w-full">
        <h2 className="font-semibold text-base leading-[19px] text-[#999999]">Your Invoices</h2>
        <ChevronDownIcon className="text-[#1F1F1F]" />
      </div>

      <div className="space-y-3 w-full">
        {invoiceData.map((invoice) => (
          <div
            key={invoice.id}
            className="flex items-center justify-between w-full h-[68px] bg-white border-2 border-[#F2F2F2] rounded-2xl"
            style={{ padding: "16px 12px", marginBottom: "6px" }}
          >
            <div className="flex flex-col gap-1">
              <p className="font-medium text-sm leading-4 text-gray-500">{invoice.clientName}</p>
              <p className="text-xs font-normal leading-[14px] text-[#999999]">
                ₹{invoice.amount}, Due: {invoice.dueDate}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={invoice.status} />
              {invoice.icon === "bell" && <BellIcon />}
              {invoice.icon === "pencil" && <PencilIcon />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InvoiceList;
