
import { useState } from 'react';
import emailjs from '@emailjs/browser';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState('');
  const [isSending, setIsSending] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSending(true);
    setStatus('Sending your message...');

    try {
      await emailjs.send(
        'service_yetjpwg',
        'template_da48818',
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        {
          publicKey: 'uqxsnBX2lfdpxDdvK',
        }
      );

      setStatus('Thank you! Your message has been sent successfully.');

      setFormData({
        name: '',
        email: '',
        message: '',
      });
    } catch (error) {
      console.error('EmailJS error:', error);
      setStatus('Sorry, your message could not be sent. Please try again.');
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="section-label">05 / GET IN TOUCH</div>

      <div className="contact-layout">
        <div className="contact-info">
          <h2>Every good conversation starts somewhere.</h2>

          <p>
            Have an opportunity, an interesting idea, or simply
            want to connect? I'd love to hear from you.
          </p>

          <div className="contact-links">
            <a href="mailto:brijitjoy14@gmail.com">
              Email ↗
            </a>

            <a
              href="https://www.linkedin.com/in/brijit-joy-caroline-a-521398301/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com/brijitjoy14-09"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Your email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Your message</label>
          <textarea
            id="message"
            name="message"
            rows="10"
            placeholder="Write your message..."
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="contact-submit"
            disabled={isSending}
          >
            {isSending ? 'Sending...' : 'Send a message ↗'}
          </button>

          <p className="form-status" aria-live="polite">
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}

export default Contact;
