import { Container } from "react-bootstrap";
import EmployeeTable from "../components/EmployeeTable";

export default function Employees({
  employees,
  loadEmployees,
}) {
  return (
    <Container fluid>
      <h2 className="mb-4">
        Employee Management
      </h2>

      <EmployeeTable
        employees={employees}
        loadEmployees={loadEmployees}
      />
    </Container>
  );
}