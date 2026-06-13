import { useContext } from "react";
import { Col, Container, Row, Image } from "react-bootstrap";
import { TodoContext } from "../contexts/TodoContext";
import TodoCard from "../components/TodoCard";
import Button from 'react-bootstrap/Button'
import { useNavigate } from "react-router-dom";
import dashboardPhoto from '../assets/dashboard_photo.png'

export default function Home() {
    const todos = useContext(TodoContext).todos;
    const navigate = useNavigate();

    const handleClick = () => {
        navigate("/add");
    };

    return (
        <Container>
            <Row>
                <Col md={12}>
                <Image
                    src={dashboardPhoto}
                    class="img-fluid"
                />
                </Col>
            </Row>
            <Row>
                <CardGroup todos={todos} />
            </Row>
            <Button 
                variant="primary"
                onClick={handleClick}
                className="position-fixed bottom-0 end-0 m-4 z-3 rounded-circle shadow-lg"
                style={{ width: '55px', height: '55px', padding: '0' }}
            >
                ✚
            </Button>
        </Container>
    );
}

function CardGroup({ todos }) {
    return todos.map((todo) => {
        return (
            <Col md={4} key={todo.id}>
                <TodoCard todo={todo} />
            </Col>
        );
    });
}