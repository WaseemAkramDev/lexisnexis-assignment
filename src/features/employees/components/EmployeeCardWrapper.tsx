import type { Employee } from "../types/employeeTypes";
import EmployeeCard from "./EmployeeCard";

function EmployeeCardWrapper({ employees }: { employees: Employee[] }) {
  return (
    <div className="p-2">
      {employees.map((employee: Employee) => (
        <EmployeeCard employee={employee} key={employee.id} />
      ))}
    </div>
  );
}

export default EmployeeCardWrapper;
