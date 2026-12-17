import { Button, Card, Col, Form, ListGroup, Row } from 'react-bootstrap'
import solar from '../assets/solar.jpg'
import robots from '../assets/robots.jpg'
import mars from '../assets/mars.jpg'

const latest = [
  { category: 'Global Health Crisis', title: 'New Pandemic Strain Emerges' },
  { category: 'Tech', title: 'Industry Giants Face Antitrust Probe Over Market Dominance' },
  { category: 'LIVE', title: 'Electric Flying Cars Set to Take to the Skies', live: true },
  { category: 'Climate', title: 'Environmental Activists Rally Against Amazon Rainforest Deforestation', time: '3 min.' },
]

const trending = [
  { category: 'Medical', title: 'Gene Therapy Offers Hope for Incurable Diseases' },
  { category: 'Tech', title: 'Emerging Cybersecurity Threats Highlighted in International Conference' },
  { category: 'Science', title: 'Submersible Mission Uncovers Hidden Ecosystems in Mariana Trench' },
]

function Home() {
  return (
    <Row className="g-3">
      <Col lg={8}>
        <Card className="mb-3">
          <Card.Img variant="top" src={solar} alt="Zonnepanelen" />
          <Card.Body>
            <Card.Title>Breakthrough in Renewable Energy: Solar Panels Now 50% More Efficient!</Card.Title>
            <Card.Text>
              Scientists at the forefront of renewable energy research have announced a groundbreaking
              advancement in solar panel technology. The new panels boast a remarkable 50% increase...
            </Card.Text>
            <Button variant="primary" className="w-100">Read more</Button>
          </Card.Body>
        </Card>

        <Row xs={1} md={2} className="g-3">
          <Col>
            <Card className="h-100">
              <Card.Img variant="top" src={robots} alt="Robots" />
              <Card.Body className="d-flex flex-column">
                <Card.Title>Researchers Develop Self-Learning Robots Capable of Human-like Adaptation</Card.Title>
                <Card.Text>In a significant leap forward for artificial intelligence, researchers have unveiled...</Card.Text>
                <Button variant="primary" className="w-100 mt-auto">Read more</Button>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card className="h-100">
              <Card.Img variant="top" src={mars} alt="Mars" />
              <Card.Body className="d-flex flex-column">
                <Card.Title>Astronauts Successfully Establish Permanent Colony on Mars</Card.Title>
                <Card.Text>Some quick example text to build on the card title and make up the bulk of the card's content.</Card.Text>
                <Button variant="primary" className="w-100 mt-auto">Read more</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Col>

      <Col lg={4}>
        <h5>Catch up on the latest global news</h5>
        <ListGroup variant="flush" className="mb-3">
          {latest.map((item) => (
            <ListGroup.Item key={item.title}>
              <strong className={item.live ? 'text-danger' : undefined}>{item.category}:</strong> {item.title}
              {item.time && <span className="text-muted"> ({item.time})</span>}
            </ListGroup.Item>
          ))}
        </ListGroup>

        <Card className="mb-3">
          <Card.Body>
            <Form>
              <Card.Title as="h6">Stay up-to-date with the latest news.</Card.Title>
              <Form.Group className="mb-3" controlId="newsletterEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control type="email" placeholder="Enter email" />
              </Form.Group>
              <Button variant="secondary" type="submit" className="w-100">Sign me up</Button>
            </Form>
          </Card.Body>
        </Card>

        <h5>Trending articles</h5>
        <ListGroup variant="flush">
          {trending.map((item) => (
            <ListGroup.Item key={item.title}>
              <strong>{item.category}:</strong> {item.title}
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Col>
    </Row>
  )
}

export default Home
