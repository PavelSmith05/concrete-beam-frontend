import { Navigate, createBrowserRouter, createHashRouter, RouterProvider } from "react-router-dom";
import GradeDetailPage, {
  gradeDetailLoader,
} from "../pages/GradeDetailPage.tsx";
import GradesPage from "../pages/GradesPage.tsx";
import HomePage from "../pages/HomePage.tsx";

// Detect if running in Tauri - check multiple ways
const isTauri = 
  typeof window !== "undefined" && 
  ("__TAURI__" in window || "__TAURI_INTERNALS__" in window || window.location.protocol === "tauri:");

// Debug log
console.log("App init - isTauri:", isTauri, "protocol:", window?.location?.protocol, "base:", import.meta.env.BASE_URL);

const routes = [
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/grades",
    element: <GradesPage />,
  },
  {
    path: "/grades/:gradeId",
    loader: gradeDetailLoader,
    element: <GradeDetailPage />,
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
];

// Use HashRouter for Tauri (file:// protocol), BrowserRouter for web
// Also use HashRouter if BASE_URL is "./" (Tauri build)
const useTauriRouter = isTauri || import.meta.env.BASE_URL === "./" || window?.location?.protocol === "file:";

console.log("Using HashRouter:", useTauriRouter);

const router = useTauriRouter
  ? createHashRouter(routes)
  : createBrowserRouter(routes, { basename: "/Web" });

function App() {
  return <RouterProvider router={router} />;
}

export default App;
