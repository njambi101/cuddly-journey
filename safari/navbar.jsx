import { Container, Row, Col } from "react-bootstrap"


export function NavBar (){
    return (
      <Container fluide className="mb-3"> 
        <Row>
          <Col>111</Col>
          <Col>112</Col>
          <Col>1 of 3</Col>
          <Col>2 of 3</Col>
          <Col>3 of 3</Col>
        </Row>
        <Row>
          <Col>1 of 3</Col>
          <Col>2 of 3</Col>
          <Col>3 of 3</Col>
          <Col>111</Col>
          <Col>112</Col>
        </Row>
      </Container>
    );
   
}