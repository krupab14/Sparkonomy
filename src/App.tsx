
import "./App.css";

// Components
import StatusBar from "./Components/StatusBar";
import TopNavBar from "./Components/TopNavbar";
import CreateInvoice from "./Components/CreateInvoice";
import TimePeriod from "./Components/TimePeriod";
import Card from "./Components/Card";
import IncomeTrend from "./Components/IncomeTrend";
import InvoiceList from "./Components/Invoice";
import Footer from "./Components/Footer";

function App() {
  return (
    <div className="flex justify-center items-center bg-gray-200 min-h-screen">
      <div className="container w-full max-w-[390px] bg-white shadow-lg min-h-screen">
        <StatusBar />
        <TopNavBar />
        <div className="card-container px-4 py-3" style={{ color: '#999999', fontFamily: 'Roboto, sans-serif', backgroundColor: '#fff' }}>
          <CreateInvoice />
          <p className="line text-center text-gray-600 mt-2">
            Or Upload an existing invoice and set payment reminder
          </p>

          <TimePeriod />

          <Card title="Total Earnings" value="$1,25,000" size={undefined} />

          <div className="flex flex-row gap-3 mt-3">
            <Card title="Payment Awaited" value="$25,000" size="small" />
            <Card title="Payment Overdue" value="$25,000" size="small" />
          </div>

          <IncomeTrend />
          <InvoiceList />
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;
