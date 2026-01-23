import { useNavigate } from "react-router-dom";
import type { Employee } from "../types/employeeTypes";
import EmployeeChart from "./EmployeeChart";

interface EmployeeDetailsProps {
  employee: Employee;
}

function EmployeeDetails({ employee }: EmployeeDetailsProps) {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-6">
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-4"
        >
          ← Back to Employees
        </button>
        <h1 className="text-3xl font-bold text-gray-900">{employee.name}</h1>
        <p className="text-lg text-gray-600 mt-1">{employee.role}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Employee Information
          </h2>

          <div className="space-y-3">
            <div>
              <span className="text-sm font-medium text-gray-500">
                Location
              </span>
              <p className="text-gray-900">{employee.location}</p>
            </div>

            <div>
              <span className="text-sm font-medium text-gray-500">
                Employment Type
              </span>
              <p className="text-gray-900">{employee.employmentType}</p>
            </div>

            <div>
              <span className="text-sm font-medium text-gray-500">
                Experience
              </span>
              <p className="text-gray-900">
                {employee.experience}{" "}
                {employee.experience === 1 ? "year" : "years"}
              </p>
            </div>

            <div>
              <span className="text-sm font-medium text-gray-500">Status</span>
              <p>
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
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {Array.isArray(employee.skills) && employee.skills.length > 0 ? (
              employee.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700"
                >
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-gray-500 text-sm">No skills listed</p>
            )}
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Leave Balance
        </h2>
        <div className="flex items-center justify-center">
          <EmployeeChart employee={employee} />
        </div>
      </div>
    </div>
  );
}

export default EmployeeDetails;
