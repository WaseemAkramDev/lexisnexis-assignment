import { useQuery } from "@tanstack/react-query";
import { getEmployeeDetails } from "../services/employeeService";
import { useParams } from "react-router-dom";
import EmployeeDetails from "../components/EmployeeDetails";

function EmployeeDetailPage() {
  const { id = "" } = useParams();
  const {
    data: employee = null,
    isLoading,
    isError,
  } = useQuery({
    queryKey: [id],
    queryFn: () => getEmployeeDetails(id),
    enabled: !!id,
  });

  if (isLoading || !employee) {
    return <div>loading...</div>;
  }

  if (isError) {
    return <div>error</div>;
  }

  return <EmployeeDetails employee={employee} />;
}

export default EmployeeDetailPage;
