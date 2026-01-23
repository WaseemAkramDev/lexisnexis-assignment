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
    <tr key={employee.id} className="hover:bg-gray-50">
      <td className="px-6 py-4 text-sm font-medium text-gray-900">
        {employee.name}
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">{employee.role}</td>
      <td className="px-6 py-4 text-sm text-gray-600">{employee.location}</td>
      <td className="px-6 py-4 text-sm">
        <span
          className={`rounded-full px-2 py-1 text-xs font-medium ${
            employee.status === "Active"
              ? "bg-emerald-100 text-emerald-700"
              : employee.status === "On Leave"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-gray-100 text-gray-600"
          }`}
        >
          {employee.status}
        </span>
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">
        <div className="flex flex-wrap gap-1">
          {employee.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">
        {employee.experience} yrs
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">
        {employee.leaves.availed} /{" "}
        {employee.leaves.availed + employee.leaves.available}
      </td>

      <td>
        <button onClick={() => handleNavigate(employee.id)}>
          View Details
        </button>
      </td>
    </tr>
  );
}

export default EmployeeRow;
