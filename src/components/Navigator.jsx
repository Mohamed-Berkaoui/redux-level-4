import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link } from 'react-router'

function Navigator() {
  return (
       <Navbar expand="lg" className="bg-primary">
      <Container>
        <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto d-flex gap-4 text-light">
            <Link to="/" className='text-light'>Home</Link>
            <Link to="/cart" className='text-light'>cart</Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Navigator