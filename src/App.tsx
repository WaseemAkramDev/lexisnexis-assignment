import { BrowserRouter, Routes, Route } from "react-router-dom";
import { routes } from "./features/employees/configs/routeConfig";
import { Suspense } from "react";

const Loader = () => {
  return <div>loading...</div>;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {routes.map(({ path, component: Component }) => (
          <Route
            path={path}
            element={
              <Suspense fallback={<Loader />}>
                <Component />
              </Suspense>
            }
          />
        ))}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
