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

const nonSortableColumns = ["skills", "experience", "leaves"] as const;

export function EmployeeTable({ employees, setSortKey, setSearch }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Employees</h2>
          <p className="text-sm text-gray-500">
            A list of employees with role, skills, location, and leave details.
          </p>
        </div>
        <EmployeeSearchBar setSearch={setSearch} />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border-t border-gray-200">
          <thead>
            <tr>
              {sortableColumns.map((column) => (
                <th
                  key={column}
                  onClick={() => setSortKey(column)}
                  className="px-6 py-3 text-left text-sm font-semibold text-gray-900 cursor-pointer hover:text-indigo-600"
                >
                  {column}
                </th>
              ))}
              {nonSortableColumns.map((column) => (
                <th
                  key={column}
                  className="px-6 py-3 text-left text-sm font-semibold text-gray-400 cursor-default"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {employees.map((emp) => (
              <EmployeeRow key={emp.id} employee={emp} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
