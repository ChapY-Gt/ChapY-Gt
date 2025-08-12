import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

const Chatbot = () => {
    const [messages, setMessages] = useState([]);
    const [userInput, setUserInput] = useState('');

    const handleUserInput = (e) => {
        setUserInput(e.target.value);
    };

    const handleSendMessage = () => {
        if (userInput.trim() === '') return;

        const newMessages = [...messages, { text: userInput, sender: 'user' }];
        setMessages(newMessages);
        setUserInput('');

        // Simple hardcoded bot response
        setTimeout(() => {
            const botResponse = { text: `You said: "${userInput}"`, sender: 'bot' };
            setMessages(prevMessages => [...prevMessages, botResponse]);
        }, 500);
    };

    return (
        <Container>
            <Row className="justify-content-md-center">
                <Col md="8" lg="6">
                    <Card>
                        <Card.Header>Chatbot</Card.Header>
                        <Card.Body className="chat-window">
                            {messages.map((message, index) => (
                                <div key={index} className={`message ${message.sender}`}>
                                    {message.text}
                                </div>
                            ))}
                        </Card.Body>
                        <Card.Footer>
                            <Form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}>
                                <Row>
                                    <Col>
                                        <Form.Control type="text" placeholder="Type a message..." value={userInput} onChange={handleUserInput} />
                                    </Col>
                                    <Col xs="auto">
                                        <Button variant="primary" type="submit">Send</Button>
                                    </Col>
                                </Row>
                            </Form>
                        </Card.Footer>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Chatbot;
