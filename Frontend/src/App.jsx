import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import NavbarComp from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

import { getEmployees } from "./services/employeeService";

import "./App.css";

function App() {
  const [employees, setEmployees] =
    useState([]);

  const loadEmployees =
    async () => {
      try {
        const response =
          await getEmployees();

        setEmployees(
          response.data
        );
      } catch (error) {
        console.error(error);
      }
    };

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />

        <div className="main-content">
          <NavbarComp />

          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                  employees={employees}
                />
              }
            />

            <Route
              path="/employees"
              element={
                <Employees
                  employees={employees}
                  loadEmployees={loadEmployees}
                />
              }
            />

            <Route
  path="/reports"
  element={
    <Reports
      employees={employees}
    />
  }
/>

            <Route
              path="/settings"
              element={<Settings />}
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;