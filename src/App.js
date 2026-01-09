import {
  Button,
  Card,
  Container,
  Nav,
  NavDropdown,
  Navbar,
} from "react-bootstrap";
import "./App.css";
import { AiOutlineIdcard } from "react-icons/ai";
import {
  FaInstagram,
  FaFacebook,
  FaReact,
  FaTwitter,
  FaArrowCircleRight,
} from "react-icons/fa";
import ReactStars from "react-stars";
import React from "react";

/*This is a comment JS */
function App() {
  return (
    <>
      <div className="App">
        {/* Navbar jsx */}
        <Navbar
          expand="lg"
          className="bg-body-tertiary"
          bg="dark"
          data-bs-theme="dark"
        >
          <Container>
            <Navbar.Brand
              className="d-flex align-items-center gap-2"
              href="#home"
            >
              <FaReact style={{ fontSize: "2rem" }} />
              <span>React-Bootstrap</span>
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#link">Link</Nav.Link>
                <NavDropdown title="Dropdown" id="basic-nav-dropdown">
                  <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
                  <NavDropdown.Item href="#action/3.2">
                    Another action
                  </NavDropdown.Item>
                  <NavDropdown.Item href="#action/3.3">
                    Something
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item href="#action/3.4">
                    Separated link
                  </NavDropdown.Item>
                </NavDropdown>

                <Nav.Link target="_blank" href="https://www.instagram.com/">
                  <FaInstagram />
                </Nav.Link>
                <Nav.Link target="_blank" href="https://www.instagram.com/">
                  <FaFacebook />
                </Nav.Link>
                <Nav.Link target="_blank" href="https://www.instagram.com/">
                  <FaTwitter />
                </Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
        {/* Title hero */}
        <div className="container py-3 my-5 border rounded-3 bg-light text-center">
          <h1>
            Bootstrap Cards <AiOutlineIdcard />
          </h1>
        </div>
        {/* Cards container */}
        <div className="container d-flex justify-content-center gap-5 flex-wrap">
          <Card style={{ width: "18rem" }}>
            <Card.Img
              variant="top"
              style={{ height: "200px", objectFit: "cover" }}
              src="https://shapebootstrap.net/wp-content/uploads/2023/06/image-5.jpeg"
            />
            <Card.Body>
              <Card.Title>Card Title</Card.Title>
              <Card.Text>
                Some quick example text to build on the card title and make up
                the bulk of the card's content.
              </Card.Text>
              <ReactStars
                count={5}
                size={24}
                color2={"#ffd700"}
                value={3}
                half={false}
                edit={false}
                className="mb-3 d-flex justify-content-center"
              />
              <Button className="d-block mx-auto" variant="dark">
                Go somewhere <FaArrowCircleRight />
              </Button>
            </Card.Body>
          </Card>
          <Card style={{ width: "18rem" }}>
            <Card.Img
              variant="top"
              style={{ height: "200px", objectFit: "cover" }}
              src="https://shapebootstrap.net/wp-content/uploads/2023/06/image-5.jpeg"
            />
            <Card.Body>
              <Card.Title>Card Title</Card.Title>
              <Card.Text>
                Some quick example text to build on the card title and make up
                the bulk of the card's content.
              </Card.Text>
              <ReactStars
                count={5}
                size={24}
                color2={"#ffd700"}
                value={3}
                half={false}
                className="mb-3 d-flex justify-content-center"
              />
              <Button className="d-block mx-auto" variant="dark">
                Go somewhere <FaArrowCircleRight />
              </Button>
            </Card.Body>
          </Card>
          <Card style={{ width: "18rem" }}>
            <Card.Img
              variant="top"
              style={{ height: "200px", objectFit: "cover" }}
              src="https://shapebootstrap.net/wp-content/uploads/2023/06/image-5.jpeg"
            />
            <Card.Body>
              <Card.Title>Card Title</Card.Title>
              <Card.Text>
                Some quick example text to build on the card title and make up
                the bulk of the card's content.
              </Card.Text>
              <ReactStars
                count={5}
                size={24}
                color2={"#ffd700"}
                value={3}
                half={false}
                className="mb-3 d-flex justify-content-center"
              />
              <Button className="d-block mx-auto" variant="dark">
                Go somewhere <FaArrowCircleRight />
              </Button>
            </Card.Body>
          </Card>
        </div>
      </div>
    </>
  );
}

export default App;
