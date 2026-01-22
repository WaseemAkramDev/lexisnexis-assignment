import { lazy } from "react";

const EmployeeListPage = lazy(() => import("../pages/EmployeeListPage"));
const EmployeeDetailPage = lazy(() => import("../pages/EmployeeDetailPage"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));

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
