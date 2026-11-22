import {Button, Container, Navbar} from "react-bootstrap";
import {Link} from "@tanstack/react-router";


export default function TopNavBar() {
  return (
    <Navbar
      className="bg-body-tertiary"
      bg="dark"
      data-bs-theme="dark"
    >
      <Container>
        <Link
          to="/"
          style={{ textDecoration: "none" }}
        >
          <Navbar.Brand>
            Cosmetic Shop
          </Navbar.Brand>
        </Link>

        <Navbar.Toggle />

        <Navbar.Collapse className="justify-content-end">
          <Button variant="light">
            Login
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
