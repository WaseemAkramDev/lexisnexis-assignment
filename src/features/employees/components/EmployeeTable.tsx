import type { Employee } from "../types/employeeTypes";
import EmployeeRow from "./EmployeeRow";

interface EmployeeTableProps {
  employees: Employee[];
}

function EmployeeTable({ employees }: EmployeeTableProps) {
  return (
    <table className="w-full border border-red-500">
      <tbody>
        {employees.map((employee: Employee) => (
          <EmployeeRow employee={employee} />
        ))}
      </tbody>
    </table>
  );
}

export default EmployeeTable;
