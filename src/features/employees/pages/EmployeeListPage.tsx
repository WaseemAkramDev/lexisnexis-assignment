import { useQuery } from "@tanstack/react-query";
import { getEmployees } from "../services/employeeService";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeListSkeleton from "../skeletons/EmployeeListSkeleton";

function EmployeeListPage() {
  const { data = [], isLoading } = useQuery({
    queryKey: ["employeesList"],
    queryFn: getEmployees,
  });

  if (isLoading) {
    return <EmployeeListSkeleton />;
  }

  return <EmployeeTable employees={data} />;
}

export default EmployeeListPage;
