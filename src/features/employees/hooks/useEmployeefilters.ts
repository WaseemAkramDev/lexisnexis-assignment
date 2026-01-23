import { useMemo, useState } from "react";
import { sortColumns, type Employee } from "../types/employeeTypes";

export const useEmployeeFilters = (employees: Employee[]) => {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<sortColumns>(sortColumns.NAME);

  const filteredEmployees = useMemo(() => {
    return employees
      .filter((e) => e.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => a[sortKey].localeCompare(b[sortKey]));
  }, [employees, search, sortKey]);

  return { filteredEmployees, setSearch, setSortKey };
};
