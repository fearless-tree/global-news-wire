import { Button, Card, Col, Form, Row } from 'react-bootstrap'
import logo from '../assets/logo.svg'

function Contact() {
  return (
    <>
      <h2>Get in touch</h2>
      <p>
        Welcome to Global News Wire's contact page! We value your feedback and inquiries. Whether you're a
        member of the media seeking press information, an advertiser interested in partnership opportunities,
        or an individual with questions about our subscription services, we're here to assist you. Please feel
        free to reach out to us via phone, email, or the contact form below. Our dedicated teams are ready to
        address your needs promptly and professionally. Thank you for choosing Global News Wire as your trusted
        source for reliable news and information.
      </p>

      <Row className="g-3">
        <Col md={8}>
          <Card>
            <Card.Body>
              <Form>
                <Row className="mb-3">
                  <Form.Group as={Col} sm={6} controlId="contactName" className="mb-3 mb-sm-0">
                    <Form.Label>Your name</Form.Label>
                    <Form.Control type="text" />
                  </Form.Group>
                  <Form.Group as={Col} sm={6} controlId="contactEmail">
                    <Form.Label>Your email</Form.Label>
                    <Form.Control type="email" />
                  </Form.Group>
                </Row>
                <Form.Group className="mb-3" controlId="contactMessage">
                  <Form.Label>Your message</Form.Label>
                  <Form.Control as="textarea" rows={2} />
                </Form.Group>
                <div className="text-end">
                  <Button variant="primary" type="submit">Submit</Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card>
            <Card.Body>
              <img src={logo} alt="" width="48" height="48" className="float-end" />
              <p>
                <strong>Headquarters:</strong><br />
                Global News Wire<br />
                123 Main Street<br />
                New York, NY 10001<br />
                United States
              </p>
              <p>
                Phone: +1 (555) 555-5555<br />
                Email: <a href="mailto:info@globalnewswire.com">info@globalnewswire.com</a>
              </p>
              <p>
                <strong>For Media Inquiries:</strong><br />
                Press Contact: Sarah Johnson<br />
                Email: <a href="mailto:press@globalnewswire.com">press@globalnewswire.com</a><br />
                Phone: +1 (555) 555-1234
              </p>
              <p className="mb-0">
                <strong>For Advertising Opportunities:</strong><br />
                Advertising Department<br />
                Email: <a href="mailto:advertise@globalnewswire.com">advertise@globalnewswire.com</a><br />
                Phone: +1 (555) 555-5678
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default Contact
