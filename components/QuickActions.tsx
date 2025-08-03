import { ArrowUpRight, Plus, Video, TrendingUp, Activity, MoreHorizontal } from "lucide-react";

export function QuickActions() {
  const actions = [
    { icon: ArrowUpRight, label: "Transfer", color: "bg-blue-100 text-blue-600" },
    { icon: Plus, label: "Top Up", color: "bg-green-100 text-green-600" },
    { icon: Video, label: "CCTV", color: "bg-purple-100 text-purple-600" },
    { icon: TrendingUp, label: "Kondisi Laba", color: "bg-orange-100 text-orange-600" },
    { icon: Activity, label: "Kondisi Ternak", color: "bg-red-100 text-red-600" },
    { icon: MoreHorizontal, label: "Lainnya", color: "bg-gray-100 text-gray-600" },
  ];

  return (
    <div className="px-4 mt-6">
      <div className="grid grid-cols-3 gap-4">
        {actions.map((action, index) => (
          <button
            key={index}
            className="flex flex-col items-center p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${action.color}`}>
              <action.icon className="w-6 h-6" />
            </div>
            <span className="text-xs font-medium text-gray-700">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}