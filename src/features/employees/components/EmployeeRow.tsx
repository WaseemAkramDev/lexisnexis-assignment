import { useNavigate } from "react-router-dom";
import type { Employee } from "../types/employeeTypes";

interface EmployeeRowProps {
  employee: Employee;
}

function EmployeeRow({ employee }: EmployeeRowProps) {
  const navigate = useNavigate();

  const handleNavigate = (id: number) => {
    navigate(`/employees/${id}`);
  };

  return (
    <tr>
      <td>{employee.name}</td>
      <td>{employee.role}</td>
      <td>{employee.skills}</td>
      <td>{employee.location}</td>
      <td>{employee.employmentType}</td>
      <td>{employee.experience}</td>
      <td>{employee.status}</td>
      <td>
        <button onClick={() => handleNavigate(employee.id)}>
          View Details
        </button>
      </td>
    </tr>
  );
}

export default EmployeeRow;
