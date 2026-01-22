import { employeesList } from "../data/employeeData";
import type { Employee } from "../types/employeeTypes";

export const getEmployees = async (): Promise<Employee[]> =>
  new Promise((res) =>
    setTimeout(() => {
      res(employeesList);
    }, 500),
  );

export const getEmployeeDetails = async (
  id: string,
): Promise<Employee | null> => {
  const details = employeesList.find((emp) => emp.id.toString() == id);
  return new Promise((res, rej) =>
    setTimeout(() => {
      if (!details) {
        rej(new Error("no Details Found"));
        return;
      }
      res(details);
    }, 500),
  );
};
