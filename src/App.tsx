import { BrowserRouter, Routes, Route } from "react-router-dom";
import { routes } from "./configs/routeConfig";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {routes.map(({ path, component: Component }) => (
          <Route path={path} element={<Component />} />
        ))}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
