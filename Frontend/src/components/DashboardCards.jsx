import { Row, Col, Card } from "react-bootstrap";
import {
  FaUsers,
  FaBuilding,
  FaMoneyBillWave,
  FaChartLine,
} from "react-icons/fa";

export default function DashboardCards({ employees }) {
  const totalEmployees = employees.length;

  const totalDepartments = new Set(
    employees.map((e) => e.department)
  ).size;

  const avgSalary =
    employees.length > 0
      ? Math.round(
          employees.reduce(
            (sum, e) =>
              sum + Number(e.salary),
            0
          ) / employees.length
        )
      : 0;

  return (
    <Row className="g-4">
      <Col md={3}>
        <Card className="dashboard-card card-1">
          <Card.Body>
            <FaUsers size={35} />
            <h5>Total Employees</h5>
            <h2>{totalEmployees}</h2>
          </Card.Body>
        </Card>
      </Col>

      <Col md={3}>
        <Card className="dashboard-card card-2">
          <Card.Body>
            <FaBuilding size={35} />
            <h5>Departments</h5>
            <h2>{totalDepartments}</h2>
          </Card.Body>
        </Card>
      </Col>

      <Col md={3}>
        <Card className="dashboard-card card-3">
          <Card.Body>
            <FaMoneyBillWave size={35} />
            <h5>Avg Salary</h5>
            <h2>₹{avgSalary}</h2>
          </Card.Body>
        </Card>
      </Col>

      <Col md={3}>
        <Card className="dashboard-card card-4">
          <Card.Body>
            <FaChartLine size={35} />
            <h5>Growth</h5>
            <h2>92%</h2>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}