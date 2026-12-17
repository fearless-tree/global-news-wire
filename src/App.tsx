import { Link, NavLink, Outlet } from 'react-router-dom'
import { Container, Nav, Navbar } from 'react-bootstrap'
import logo from './assets/logo.svg'
import './App.css'

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar bg="light" expand="md" className="border-bottom">
        <Container>
          <Navbar.Brand as={Link} to="/">
            <img src={logo} alt="" width="30" height="30" className="d-inline-block align-top me-2" />
            Global News Wire
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Collapse id="main-nav">
            <Nav className="ms-auto">
              <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
              <Nav.Link as={NavLink} to="/contact">Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container as="main" className="flex-grow-1 py-3">
        <Outlet />
      </Container>

      <footer className="bg-light border-top py-2 mt-4 text-center text-muted small">
        &copy; Global News Wire | All rights reserved.
      </footer>
    </div>
  )
}

export default App
