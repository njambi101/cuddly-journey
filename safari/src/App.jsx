import  Button  from 'react-bootstrap/Button';
import { Container, Navbar,Form, Stack } from 'react-bootstrap';
import { NavBar } from '../navbar';
import './App.css'

function App() {
    return (
      <>
        <Navbar bg="danger" expand="sm" variant="light" sticky="top">
          <Container fluid>
            <Navbar.Brand href='#'>Safari</Navbar.Brand>

            <Stack direction="horizontal" gap={3}>
              <div className="p-3" href='#'>Home</div>
              <div className="p-3">Latest</div>
              <div className="p-3">Complete</div>
            </Stack>
            <Form className="d-flex">
              <Form.Control
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
              />
              <Button variant="outline-success">Search</Button>
            </Form>
          </Container>
        </Navbar>

        <div className="d-flex gap-2 mb-4 p-3" >
          <Button variant="primary" size="lg">
            Primary
          </Button>
          <Button variant="secondary" active>
            Secondary
          </Button>
          <Button variant="success">Success</Button>
        </div>
        <div className="gap-2 mb-4 d-flex">
          <Button variant="warning">Warning</Button>
          <Button variant="danger" disabled>
            Danger
          </Button>
          <Button variant="info">Info</Button>
          <Button variant="light">Light</Button>
        </div>
        <Button variant="dark">Dark</Button>
        <Button variant="link">Link</Button>
        <NavBar />
      </>
    );
}

export default App
