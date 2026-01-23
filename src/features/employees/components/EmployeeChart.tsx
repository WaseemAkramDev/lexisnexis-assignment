import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { Employee } from "../types/employeeTypes";

interface EmployeeChartProps {
  employee: Employee;
}

const COLORS = {
  availed: "#ef4444", // red
  available: "#10b981", // green
};

export default function EmployeeChart({ employee }: EmployeeChartProps) {
  const data = [
    { name: "Availed", value: employee.leaves.availed },
    { name: "Available", value: employee.leaves.available },
  ];

  const totalLeaves = employee.leaves.availed + employee.leaves.available;

  return (
    <div className="w-full">
      <div className="text-center mb-4">
        <p className="text-2xl font-bold text-gray-900">
          {employee.leaves.availed}
        </p>
        <p className="text-sm text-gray-600">of {totalLeaves} leaves used</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label={({ name, value }) => `${name}: ${value}`}
          >
            <Cell fill={COLORS.availed} />
            <Cell fill={COLORS.available} />
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "0.5rem",
              padding: "0.5rem",
            }}
          />
          <Legend verticalAlign="bottom" height={36} iconType="circle" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
