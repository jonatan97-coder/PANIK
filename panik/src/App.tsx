import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Monitoring from './Monitoring';
import Kontrol from './Kontrol';
import Tentang from './Keterangan';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Nav, Container } from 'react-bootstrap';
import './App.css';

const App: React.FC = () => {
  return (
    <Router>
      <div className="App">
        {/* Navbar Bootstrap */}
        <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
          <Container>
            <Navbar.Brand href="#">PANIK</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="ms-auto"> {/* Menu di sebelah kanan */}
                <Nav.Link as={Link} to="/">Monitoring</Nav.Link>
                <Nav.Link as={Link} to="/kontrol">Kontrol</Nav.Link>
                <Nav.Link as={Link} to="/tentang">Tentang Alat</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Routing untuk halaman-halaman */}
        <Routes>
          <Route path="/" element={<Monitoring />} />
          <Route path="/kontrol" element={<Kontrol />} />
          <Route path="/tentang" element={<Tentang />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
