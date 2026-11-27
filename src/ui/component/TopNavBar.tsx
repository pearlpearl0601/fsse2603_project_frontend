
import { Button, Container, Navbar, Spinner } from "react-bootstrap";
import { Link } from "@tanstack/react-router";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext.ts";
import { signOut } from "../../authService/FirebaseAuthServce.ts";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";

export default function TopNavBar() {
  const loginUser = useContext(UserContext);

  const renderLoginContainer = () => {
    if (loginUser) {
      return (
        <div>
          <span className="text-white">
            {loginUser.email}
          </span>

          <Link to="/shoppingcart/">
            <Button variant="warning" className="ms-2">
              <FontAwesomeIcon
                icon={faCartShopping}
                shake
                style={{ color: "rgb(223, 159, 187)" }}
              />
            </Button>
          </Link>

          <Button
            variant="secondary"
            className="ms-2"
            onClick={async () => {
              await signOut();
            }}
          >
            Logout
          </Button>
        </div>
      );
    } else if (loginUser == null) {
      return (
        <Link to="/login/login">
          <Button variant="light">
            Login
          </Button>
        </Link>
      );
    } else {
      return <Spinner variant="light" />;
    }
  };

  return (
    <Navbar
      style={{ backgroundColor: "#ec407a" }}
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
          {renderLoginContainer()}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
