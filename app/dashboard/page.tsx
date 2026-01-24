"use client";
import { useState } from "react";
import { salesData, SalesData } from "../../data/sales";
import { SalesChart } from "../../components/organisms/SalesChart";
import { SalesFilter } from "../../components//molecules/SalesFilter";
import { Button } from "../../components/atoms/Button";



const Dashboard = () => {
  const [threshold, setThreshold] = useState("");
  const [chartType, setChartType] = useState<"bar" | "line" | "pie">("bar");

  const filteredData: SalesData[] = threshold
    ? salesData.filter((d: { sales: number; }) => d.sales >= parseInt(threshold))
    : salesData;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Sales Dashboard</h1>

      <SalesFilter threshold={threshold} setThreshold={setThreshold} />

      <div className="mb-4 space-x-2">
        <Button onClick={() => setChartType("bar")}>Bar Chart</Button>
        <Button onClick={() => setChartType("line")}>Line Chart</Button>
        <Button onClick={() => setChartType("pie")}>Pie Chart</Button>
      </div>

      <SalesChart data={filteredData} chartType={chartType} />
    </div>
  );
};

export default Dashboard;
