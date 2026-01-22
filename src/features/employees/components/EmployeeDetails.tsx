import type { Employee } from "../types/employeeTypes";
import EmployeeChart from "./EmployeeChart";

function EmployeeDetails({ employee }: { employee: Employee }) {
  return (
    <div>
      <div>{employee.name}</div>
      <div>{employee.role}</div>
      <div>{employee.skills}</div>
      <div>{employee.location}</div>
      <div>{employee.employmentType}</div>
      <div>{employee.experience}</div>
      <div>{employee.status}</div>
      <EmployeeChart employee={employee} />
    </div>
  );
}

export default EmployeeDetails;
