import {
  Container,
  Row,
  Col,
  Card,
} from "react-bootstrap";

import {
  FaUsers,
  FaBuilding,
  FaMoneyBillWave,
  FaTrophy,
} from "react-icons/fa";

export default function Reports({ employees }) {
  const totalEmployees = employees.length;

  const totalDepartments = new Set(
    employees.map((e) => e.department)
  ).size;

  const averageSalary =
    employees.length > 0
      ? Math.round(
          employees.reduce(
            (sum, emp) =>
              sum + Number(emp.salary || 0),
            0
          ) / employees.length
        )
      : 0;

  const highestSalary =
    employees.length > 0
      ? Math.max(
          ...employees.map((emp) =>
            Number(emp.salary || 0)
          )
        )
      : 0;

  return (
    <Container fluid>

      {/* Hero Banner */}

      <Card
        className="border-0 shadow-lg mb-4"
        style={{
          background:
            "linear-gradient(135deg,#ff6b6b,#ee0979)",
          color: "white",
          borderRadius: "20px",
        }}
      >
        <Card.Body className="p-4">
          <h2>📊 Reports & Analytics</h2>

          <p className="mb-0">
            Monitor employee statistics,
            salary insights and department
            performance in real-time.
          </p>
        </Card.Body>
      </Card>

      {/* Statistics Cards */}

      <Row className="g-4">

        <Col md={3}>
          <Card className="dashboard-card card-1">
            <Card.Body>
              <FaUsers size={35} />
              <h5 className="mt-3">
                Employees
              </h5>
              <h2>{totalEmployees}</h2>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="dashboard-card card-2">
            <Card.Body>
              <FaBuilding size={35} />
              <h5 className="mt-3">
                Departments
              </h5>
              <h2>{totalDepartments}</h2>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="dashboard-card card-3">
            <Card.Body>
              <FaMoneyBillWave size={35} />
              <h5 className="mt-3">
                Avg Salary
              </h5>
              <h2>
                ₹
                {averageSalary.toLocaleString()}
              </h2>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="dashboard-card card-4">
            <Card.Body>
              <FaTrophy size={35} />
              <h5 className="mt-3">
                Highest Salary
              </h5>
              <h2>
                ₹
                {highestSalary.toLocaleString()}
              </h2>
            </Card.Body>
          </Card>
        </Col>

      </Row>

      {/* Insights Section */}

      <Row className="mt-4">

        <Col md={12}>
          <Card className="shadow border-0">
            <Card.Body>
              <h4>
                💡 Business Insights
              </h4>

              <ul>
                <li>
                  Total workforce:
                  <strong>
                    {" "}
                    {totalEmployees}
                  </strong>
                </li>

                <li>
                  Organization has
                  <strong>
                    {" "}
                    {totalDepartments}
                  </strong>{" "}
                  departments.
                </li>

                <li>
                  Average employee salary:
                  <strong>
                    {" "}
                    ₹
                    {averageSalary.toLocaleString()}
                  </strong>
                </li>

                <li>
                  Highest salary paid:
                  <strong>
                    {" "}
                    ₹
                    {highestSalary.toLocaleString()}
                  </strong>
                </li>
              </ul>
            </Card.Body>
          </Card>
        </Col>

      </Row>

    </Container>
  );
}