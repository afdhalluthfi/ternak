import { Bell, User } from "lucide-react";

export function Header() {
  return (
    <div className="flex justify-between items-center p-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
          <User className="w-5 h-5" />
        </div>
        <div>
          <p className="text-sm opacity-90">Selamat pagi,</p>
          <p className="font-medium">John Doe</p>
        </div>
      </div>
      <div className="relative">
        <Bell className="w-6 h-6" />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
      </div>
    </div>
  );
}