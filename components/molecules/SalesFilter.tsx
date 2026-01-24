
import { Input } from "../atoms/Input";

type SalesFilterProps = {
  threshold: string;
  setThreshold: (value: string) => void;
};

export const SalesFilter = ({ threshold, setThreshold }: SalesFilterProps) => (
  <div className="mb-4">
    <Input
      value={threshold}
      onChange={setThreshold}
      placeholder="Enter sales threshold..."
    />
  </div>
);
