import { Header } from "./components/Header";
import { BalanceCard } from "./components/BalanceCard";
import { QuickActions } from "./components/QuickActions";
import { RecentTransactions } from "./components/RecentTransactions";
import { ServicesGrid } from "./components/ServicesGrid";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />
      
      {/* Balance Card */}
      <BalanceCard />
      
      {/* Quick Actions */}
      <QuickActions />
      
      {/* Recent Transactions */}
      <RecentTransactions />
      
      {/* Services Grid */}
      <ServicesGrid />
    </div>
  );
}