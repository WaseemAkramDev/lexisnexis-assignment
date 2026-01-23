import type { Employee } from "../types/employeeTypes";

function EmployeeCard({ employee }: { employee: Employee }) {
  const isOnline = employee.status === "Active";

  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-100">
      <div className="flex items-center gap-4">
        <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-600"></div>
        <div>
          <p className="font-medium text-gray-900">{employee.name}</p>
          <p className="text-sm text-gray-500">
            {employee.location} · {employee.leaves.available} leaves left
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-medium text-gray-900">{employee.role}</p>
        <div className="flex items-center justify-end gap-2 mt-1 text-sm text-gray-500">
          {isOnline && <span className="h-2 w-2 rounded-full bg-emerald-500" />}
          <span>{isOnline ? "Active" : employee.status}</span>
        </div>
      </div>
    </div>
  );
}
export default EmployeeCard;
