import { useMemo, useState } from "react";
import { sortColumns, type Employee } from "../types/employeeTypes";

export const useEmployeeFilters = (employees: Employee[]) => {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<sortColumns>(sortColumns.NAME);

  const filteredEmployees = useMemo(() => {
    if (!employees.length) return [];

    return employees
      .filter((e) => e.name.toLowerCase().includes(search.toLowerCase().trim()))
      .sort((a, b) => {
        const aValue = a[sortKey];
        const bValue = b[sortKey];
        if (typeof aValue === "number" && typeof bValue === "number") {
          return aValue - bValue;
        }
        return String(aValue).localeCompare(String(bValue), undefined, {
          sensitivity: "base",
          numeric: true,
        });
      });
  }, [employees, search, sortKey]);

  return { filteredEmployees, setSearch, setSortKey, search, sortKey };
};
