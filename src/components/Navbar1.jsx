import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import {Routes, Route, Link, NavLink} from "react-router-dom";
function Navbar1() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWbIAXjkb5gktuttDNqxS5ubaH_OpXMPhoSmIWQmF0NQ&s=10" width="90" height="80" alt="" />
        <Navbar.Brand href="#"></Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="mx-auto p-2" style="width: 200px"
            style={{ maxHeight: '100px' }}
            
          >
           <nav> 
      <Link id="navbar-nav" to="/">Home</Link>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <Link id="navbar-nav" to="/Blog">Blog</Link>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <Link id="navbar-nav" to="/Contact">Contact</Link>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <Link id="navbar-nav" to="/Pages">Pages</Link>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <Link id="navbar-nav" to="/Products">Products</Link>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <Link id="navbar-nav" to="/Shop">Shop</Link>
</nav>
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
          
        </Navbar.Collapse>
        
      </Container>
      
    </Navbar>
    
  );
}

export default Navbar1;