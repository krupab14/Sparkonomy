
import { BatteryFull, Wifi, Signal, Clock } from "lucide-react"; // icons directly imported

const StatusBar: React.FC = () => {
  return (
    <div className="flex items-center justify-between px-4 py-1 bg-black text-white text-sm">
      {/* Left - Time */}
      <div className="flex items-center">
        <Clock className="w-4 h-4 mr-1" />
        <span className="text-sm">9:41</span>
      </div>

      {/* Right - Icons */}
      <div className="flex items-center space-x-2">
        <Signal className="w-5 h-5" />
        <Wifi className="w-5 h-5" />
        <BatteryFull className="w-5 h-5" />
      </div>
    </div>
  );
};

export default StatusBar;
