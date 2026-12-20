
import  Button  from 'react-bootstrap/Button';


import './App.css'

function App() {
    return (
      <>
        <div className="d-flex gap-2 mb-4">
          <Button variant="primary" size="lg">
            Primary
          </Button>
          <Button variant="secondary" active>Secondary</Button>
          <Button variant="success">Success</Button>
        </div>
        <div className="gap-2 mb-4 d-flex">
          <Button variant="warning">Warning</Button>
          <Button variant="danger" disabled>Danger</Button>
          <Button variant="info">Info</Button>
          <Button variant="light">Light</Button>
        </div>
        <Button variant="dark">Dark</Button>
        <Button variant="link">Link</Button>
      </>
    );
}

export default App
