import { Container, Row, Col, Card } from "react-bootstrap";
import DashboardCards from "../components/DashboardCards";

export default function Dashboard({ employees }) {
  return (
    <Container fluid>
      <h2 className="mb-4">Dashboard</h2>

      <DashboardCards employees={employees} />

      <Row className="mt-4">
        <Col md={12}>
          <Card>
            <Card.Body>
              <h4>Welcome Admin 👋</h4>

              <p>
                Manage employees, monitor departments,
                and view company statistics from this dashboard.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}