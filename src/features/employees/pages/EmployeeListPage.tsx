import { useQuery } from "@tanstack/react-query";
import { getEmployees } from "../services/employeeService";
import EmployeeListSkeleton from "../skeletons/EmployeeListSkeleton";
import { useMobile } from "../hooks/useMobile";
import EmployeeCardWrapper from "../components/EmployeeCardWrapper";
import { EmployeeTable } from "../components/EmployeeTable";
import { useEmployeeFilters } from "../hooks/useEmployeefilters";

function EmployeeListPage() {
  const isMobile = useMobile();

  const {
    data = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["employeesList"],
    queryFn: getEmployees,
  });

  const { filteredEmployees, setSearch, setSortKey } = useEmployeeFilters(data);

  if (isLoading) {
    return <EmployeeListSkeleton />;
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-100 p-6">
        <p className="text-red-600 text-lg font-semibold mb-2">
          Failed to load employees
        </p>
        <p className="text-gray-600 text-sm">
          {error?.message || "Please try again later"}
        </p>
      </div>
    );
  }

  if (filteredEmployees.length === 0 && data.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-100 p-6">
        <p className="text-gray-600 text-lg">No employees found</p>
      </div>
    );
  }

  if (isMobile) {
    return <EmployeeCardWrapper employees={filteredEmployees} />;
  }

  return (
    <EmployeeTable
      employees={filteredEmployees}
      setSearch={setSearch}
      setSortKey={setSortKey}
    />
  );
}

export default EmployeeListPage;
