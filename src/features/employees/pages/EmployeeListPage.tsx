import { useQuery } from "@tanstack/react-query";
import { getEmployees } from "../services/employeeService";
import EmployeeListSkeleton from "../skeletons/EmployeeListSkeleton";
import { useMobile } from "../hooks/useMobile";
import EmployeeCardWrapper from "../components/EmployeeCardWrapper";
import { EmployeeTable } from "../components/EmployeeTable";
import { useEmployeeFilters } from "../hooks/useEmployeefilters";

function EmployeeListPage() {
  const isMobile = useMobile();
  const { data = [], isLoading } = useQuery({
    queryKey: ["employeesList"],
    queryFn: getEmployees,
  });
  const { filteredEmployees, setSearch, setSortKey } = useEmployeeFilters(data);

  if (isLoading) {
    return <EmployeeListSkeleton />;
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
