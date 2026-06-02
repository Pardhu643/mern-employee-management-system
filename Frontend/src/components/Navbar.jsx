import { Navbar, Container } from "react-bootstrap";

export default function NavbarComp() {
  return (
    <Navbar
      bg="white"
      className="shadow-sm mb-4 rounded"
    >
      <Container fluid>
        <Navbar.Brand>
          Employee Management System
        </Navbar.Brand>

        <div>
          👤 Admin
        </div>
      </Container>
    </Navbar>
  );
}