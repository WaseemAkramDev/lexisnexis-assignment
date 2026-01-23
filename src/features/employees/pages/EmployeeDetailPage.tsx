import { useQuery } from "@tanstack/react-query";
import { getEmployeeDetails } from "../services/employeeService";
import { useParams, useNavigate } from "react-router-dom";
import EmployeeDetails from "../components/EmployeeDetails";

function EmployeeDetailPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();

  const {
    data: employee,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["employee", id],
    queryFn: () => getEmployeeDetails(id),
    enabled: !!id,
    retry: 1,
    staleTime: 5 * 60 * 1000,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-100">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-indigo-600 border-r-transparent mb-4"></div>
          <p className="text-gray-600">Loading employee details...</p>
        </div>
      </div>
    );
  }

  if (isError || !employee) {
    return (
      <div className="flex flex-col items-center justify-center min-h-100 p-6">
        <p className="text-red-600 text-lg font-semibold mb-2">
          {isError ? "Failed to load employee details" : "Employee not found"}
        </p>
        <p className="text-gray-600 text-sm mb-4">
          {error?.message || "The employee you're looking for doesn't exist"}
        </p>
        <button
          onClick={() => navigate("/employees")}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Back to Employees
        </button>
      </div>
    );
  }

  return <EmployeeDetails employee={employee} />;
}

export default EmployeeDetailPage;
