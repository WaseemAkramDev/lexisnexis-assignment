import EmployeeDetailPage from "../pages/EmployeeDetailPage";
import EmployeeListPage from "../pages/EmployeeListPage";
import NotFoundPage from "../pages/NotFoundPage";

export const routes = [
  {
    path: "/",
    component: EmployeeListPage,
  },
  {
    path: "/employees/:id",
    component: EmployeeDetailPage,
  },
  {
    path: "*",
    component: NotFoundPage,
  },
];
