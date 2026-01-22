import { PieChart, Pie, Tooltip } from "recharts";
import type { Employee } from "../types/employeeTypes";

export default function EmployeeChart({ employee }: { employee: Employee }) {
  const data = [
    { name: "Availed", value: employee.leaves.availed },
    { name: "Available", value: employee.leaves.available },
  ];

  return (
    <PieChart width={300} height={300}>
      <Pie data={data} dataKey="value" />
      <Tooltip />
    </PieChart>
  );
}
