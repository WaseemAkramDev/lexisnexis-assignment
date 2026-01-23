import { useNavigate } from "react-router-dom";
import { useCallback } from "react";
import type { Employee } from "../types/employeeTypes";

interface EmployeeRowProps {
  employee: Employee;
}

function EmployeeRow({ employee }: EmployeeRowProps) {
  const navigate = useNavigate();

  const handleNavigate = useCallback(() => {
    navigate(`/employees/${employee.id}`);
  }, [navigate, employee.id]);

  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-6 py-4 text-sm font-medium text-gray-900">
        {employee.name}
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">{employee.role}</td>
      <td className="px-6 py-4 text-sm text-gray-600">{employee.location}</td>
      <td className="px-6 py-4 text-sm">
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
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
          {employee.skills.length > 0 ? (
            employee.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700"
              >
                {skill}
              </span>
            ))
          ) : (
            <span className="text-gray-400 text-xs">No skills listed</span>
          )}
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">
        {employee.experience} {employee.experience === 1 ? "yr" : "yrs"}
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">
        <span className="font-medium text-gray-900">
          {employee.leaves.availed}
        </span>
        {" / "}
        <span className="text-gray-500">
          {employee.leaves.availed + employee.leaves.available}
        </span>
      </td>
      <td className="px-6 py-4 text-sm">
        <button
          onClick={handleNavigate}
          className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          aria-label={`View details for ${employee.name}`}
        >
          View Details
        </button>
      </td>
    </tr>
  );
}

export default EmployeeRow;
