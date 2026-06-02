import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
} from "react-bootstrap";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaBell,
} from "react-icons/fa";

export default function Settings() {
  return (
    <Container fluid>
      <h2 className="mb-4">
        ⚙️ Settings
      </h2>

      <Row>
        <Col md={8}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <h4 className="mb-4">
                Profile Information
              </h4>

              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>
                    <FaUser /> Full Name
                  </Form.Label>

                  <Form.Control
                    type="text"
                    defaultValue="Administrator"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    <FaEnvelope /> Email
                  </Form.Label>

                  <Form.Control
                    type="email"
                    defaultValue="admin@company.com"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    <FaLock /> Password
                  </Form.Label>

                  <Form.Control
                    type="password"
                    placeholder="********"
                  />
                </Form.Group>

                <Button variant="primary">
                  Save Changes
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <h4>
                Notifications
              </h4>

              <Form.Check
                type="switch"
                label="Email Alerts"
                defaultChecked
                className="mb-3"
              />

              <Form.Check
                type="switch"
                label="System Updates"
                defaultChecked
                className="mb-3"
              />

              <Form.Check
                type="switch"
                label="Employee Reports"
              />
            </Card.Body>
          </Card>

          <Card className="shadow-sm border-0 mt-4">
            <Card.Body>
              <h4>Account</h4>

              <p>
                Role: Admin
              </p>

              <p>
                Status: Active
              </p>

              <Button
                variant="danger"
                className="w-100"
              >
                Logout
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}