import "./App.css";
import Header from "./components/Header";
import Menu from "./components/Menu";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import AsideDerecha from "./components/AsideDerecha";
import AsideIzquierda from "./components/AsideIzquierda";
import Footer from "./components/Footer";

function App() {
  return (
    <Container className="grid-container" fluid>
      <Row>
        <Col>
          <Header />
        </Col>
      </Row>

      <Row>
        <Col>
          <Menu></Menu>
        </Col>
      </Row>

      <Row className="contenidos">
        <Col>
          <AsideIzquierda></AsideIzquierda>
        </Col>
        <Col>
          <AsideDerecha></AsideDerecha>
        </Col>
      </Row>
      <Row>
        <Col>
        <Footer/>
        </Col>
      </Row>
    </Container>
  );
}

export default App;
