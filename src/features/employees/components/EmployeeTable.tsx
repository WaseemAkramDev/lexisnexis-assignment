import { useState } from "react";
import { sortColumns, type Employee } from "../types/employeeTypes";
import EmployeeRow from "./EmployeeRow";
import EmployeeSearchBar from "./EmployeeSearchBar";

type Props = {
  employees: Employee[];
  setSortKey: (columnName: sortColumns) => void;
  setSearch: (query: string) => void;
};

const sortableColumns: sortColumns[] = [
  sortColumns.NAME,
  sortColumns.ROLE,
  sortColumns.LOCATION,
  sortColumns.STATUS,
];

const nonSortableColumns = ["Skills", "Experience", "Leaves"] as const;

export function EmployeeTable({ employees, setSortKey, setSearch }: Props) {
  const [activeSortColumn, setActiveSortColumn] = useState<sortColumns>(
    sortColumns.NAME,
  );

  const handleSort = (column: sortColumns) => {
    setActiveSortColumn(column);
    setSortKey(column);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Employees</h2>
          <p className="text-sm text-gray-500">
            A list of employees with role, skills, location, and leave details.
          </p>
        </div>
        <EmployeeSearchBar setSearch={setSearch} />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              {sortableColumns.map((column) => (
                <th
                  key={column}
                  onClick={() => handleSort(column)}
                  className={`px-6 py-3 text-left text-sm font-semibold cursor-pointer transition-colors ${
                    activeSortColumn === column
                      ? "text-indigo-600"
                      : "text-gray-900 hover:text-indigo-600"
                  }`}
                  role="button"
                  aria-label={`Sort by ${column}`}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleSort(column);
                    }
                  }}
                >
                  <div className="flex items-center gap-2">
                    {column}
                    {activeSortColumn === column && (
                      <span className="text-indigo-600">↓</span>
                    )}
                  </div>
                </th>
              ))}
              {nonSortableColumns.map((column) => (
                <th
                  key={column}
                  className="px-6 py-3 text-left text-sm font-semibold text-gray-900"
                >
                  {column}
                </th>
              ))}
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {employees.length === 0 ? (
              <tr>
                <td
                  colSpan={
                    sortableColumns.length + nonSortableColumns.length + 1
                  }
                  className="px-6 py-12 text-center text-gray-500"
                >
                  No employees match your search criteria
                </td>
              </tr>
            ) : (
              employees.map((emp) => (
                <EmployeeRow key={emp.id} employee={emp} />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
