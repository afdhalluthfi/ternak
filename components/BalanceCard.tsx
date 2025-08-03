import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export function BalanceCard() {
  const [showBalance, setShowBalance] = useState(true);
  
  return (
    <div className="mx-4 -mt-8 bg-white rounded-2xl shadow-lg p-6 relative z-10">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-gray-500 text-sm">Pendapatan Bersih Total</p>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-2xl font-bold text-gray-900">
              {showBalance ? "Rp 5.700.000" : "Rp •••••••••"}
            </p>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="p-1 hover:bg-gray-100 rounded-full"
            >
              {showBalance ? (
                <EyeOff className="w-4 h-4 text-gray-500" />
              ) : (
                <Eye className="w-4 h-4 text-gray-500" />
              )}
            </button>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500">Jumlah Domba</p>
          <p className="text-sm font-medium">150 Ekor</p>
        </div>
      </div>
      
      <div className="border-t pt-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-500">Investasi Aktif</span>
          <span className="font-medium">
            {showBalance ? "Rp 15.000.000" : "Rp •••••••••"}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">ROI (6 Bulan)</span>
          <span className="font-medium text-green-600">38%</span>
        </div>
      </div>
    </div>
  );
}