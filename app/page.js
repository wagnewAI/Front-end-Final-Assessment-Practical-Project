import { SalesChart } from "@/components/organisms/SalesChart";
import { salesData } from "@/data/sales";
export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Sales Dashboard</h1>
      <SalesChart data={salesData} chartType="bar" />
    </main>
  );
}
