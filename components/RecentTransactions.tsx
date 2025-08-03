import { Calendar, TrendingUp } from "lucide-react";

export function RecentTransactions() {
  const monthlyReports = [
    {
      id: 1,
      month: "Bulan 1",
      subtitle: "Januari 2024",
      amount: "+Rp 950.000",
      growth: "+12%",
      status: "completed"
    },
    {
      id: 2,
      month: "Bulan 2",
      subtitle: "Februari 2024",
      amount: "+Rp 950.000",
      growth: "+15%",
      status: "completed"
    },
    {
      id: 3,
      month: "Bulan 3",
      subtitle: "Maret 2024",
      amount: "+Rp 950.000",
      growth: "+18%",
      status: "completed"
    },
    {
      id: 4,
      month: "Bulan 4",
      subtitle: "April 2024",
      amount: "+Rp 950.000",
      growth: "+14%",
      status: "completed"
    },
    {
      id: 5,
      month: "Bulan 5",
      subtitle: "Mei 2024",
      amount: "+Rp 950.000",
      growth: "+16%",
      status: "completed"
    },
    {
      id: 6,
      month: "Bulan 6",
      subtitle: "Juni 2024",
      amount: "+Rp 950.000",
      growth: "+20%",
      status: "current"
    }
  ];

  return (
    <div className="px-4 mt-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-gray-900">Laporan Bulanan</h3>
        <button className="text-green-600 text-sm font-medium">Lihat Detail</button>
      </div>
      
      <div className="bg-white rounded-xl border border-gray-100">
        {monthlyReports.map((report, index) => (
          <div
            key={report.id}
            className={`flex items-center justify-between p-4 ${
              index !== monthlyReports.length - 1 ? "border-b border-gray-50" : ""
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                report.status === 'current' 
                  ? "bg-green-100 text-green-600" 
                  : "bg-emerald-100 text-emerald-600"
              }`}>
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium text-gray-900 text-sm">{report.month}</p>
                <p className="text-gray-500 text-xs">{report.subtitle}</p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="font-medium text-sm text-green-600">
                {report.amount}
              </p>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-green-500" />
                <p className="text-green-500 text-xs">{report.growth}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}