import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import Projects from "./pages/Projects/Projects";
import Predictive from "./pages/Predictive/Predictive";
import Layout from "./components/layout/Layout";

// Guard sencillo: redirige a /login si no hay token en localStorage
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/"        element={<Navigate to="/login" replace />} />
        <Route path="/login"   element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Rutas protegidas */}
        <Route path="/dashboard" element={
          <ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>
        }/>
        <Route path="/projects" element={
          <ProtectedRoute><Layout><Projects /></Layout></ProtectedRoute>
        }/>
        <Route path="/predictive" element={
          <ProtectedRoute><Layout><Predictive /></Layout></ProtectedRoute>
        }/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
