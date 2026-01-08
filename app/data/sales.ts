export type SalesData = {
  year: number;
  sales: number;
};

export const salesData: SalesData[] = [
  { year: 2022, sales: 150000 + Math.floor(Math.random() * 50000) },
  { year: 2023, sales: 200000 + Math.floor(Math.random() * 50000) },
  { year: 2024, sales: 250000 + Math.floor(Math.random() * 50000) },
];
