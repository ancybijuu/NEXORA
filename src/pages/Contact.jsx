
import { useState } from "react";
import {
  Send,
  ArrowUpRight,
  Globe,
  Sparkles,
  MessageSquare,
  CheckCircle2,
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    // Front-end confirmation only.
    // Connect an email service or backend to deliver messages.
    setSubmitted(true);
  }

  return (
    <div className="nexora-contact">

      {/* CONTACT HERO */}
      <section className="contact-hero" id="contact">

        <span className="page-label">
          NEXORA / GET IN TOUCH
        </span>

        <div className="contact-hero-orbit">
          <Sparkles size={24} />
        </div>

        <h1>
          Let's create
          <br />
          something <span>extraordinary.</span>
        </h1>

        <p>
          Every great idea begins with a conversation.
          Have a question, an idea or a collaboration in mind?
          Let's make something remarkable together.
        </p>

        <div className="contact-hero-bottom">
          <span>CONNECT WITH NEXORA</span>
          <span className="contact-line" />
          <span>BEYOND ORDINARY</span>
        </div>

      </section>


      {/* CONTACT CONTENT */}
      <section className="contact-section">

        {/* LEFT INFORMATION PANEL */}
        <div className="contact-info">

          <div className="contact-info-icon">
            <MessageSquare size={25} />
          </div>

          <span className="page-label">
            01 / START A CONVERSATION
          </span>

          <h2>
            Let's talk about
            <br />
            <span>possibilities.</span>
          </h2>

          <p className="contact-description">
            Have something interesting in mind?
            Share your thoughts with us. We're always
            open to exploring new ideas and possibilities.
          </p>

          <div className="contact-detail">
            <div className="contact-detail-icon">
              <Globe size={19} />
            </div>

            <div>
              <span>PROJECT</span>
              <strong>NEXORA / DIGITAL UNIVERSE</strong>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-detail-icon">
              <Sparkles size={19} />
            </div>

            <div>
              <span>AVAILABILITY</span>
              <strong>OPEN FOR COLLABORATION</strong>
            </div>
          </div>

          <div className="contact-info-footer">
            <span>HAVE AN IDEA?</span>
            <span>LET'S BUILD IT.</span>
          </div>

        </div>


        {/* RIGHT CONTACT FORM */}
        <div className="contact-form-wrapper">

          <div className="contact-form-heading">
            <span className="page-label">
              02 / SEND A MESSAGE
            </span>

            <h3>
              Your message<span>.</span>
            </h3>

            <p>
              Fill in the details below and tell us what
              you have in mind.
            </p>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <div className="contact-input-group">
              <label htmlFor="contact-name">
                YOUR NAME
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>


            <div className="contact-input-group">
              <label htmlFor="contact-email">
                EMAIL ADDRESS
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>


            <div className="contact-input-group">
              <label htmlFor="contact-subject">
                SUBJECT
              </label>

              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="What would you like to discuss?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>


            <div className="contact-input-group">
              <label htmlFor="contact-message">
                YOUR MESSAGE
              </label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Write your message here..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>


            <button
              type="submit"
              className="contact-submit-button"
            >
              SEND MESSAGE
              <Send size={17} />
            </button>


            {submitted && (
              <div
                className="contact-success"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 size={20} />

                <div>
                  <strong>Thank you for reaching out!</strong>
                  <p>
                    Your details have been entered successfully.
                    This demo form is not connected to an email service yet.
                  </p>
                </div>
              </div>
            )}

          </form>

        </div>

      </section>


      {/* CONTACT FOOTER */}
      <section className="contact-footer">

        <div>
          <span className="page-label">
            END OF TRANSMISSION
          </span>

          <h2>
            NEXORA <span>—</span> BEYOND ORDINARY
          </h2>
        </div>

        <button
          type="button"
          className="contact-top-button"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          aria-label="Back to top"
        >
          <ArrowUpRight size={22} />
        </button>

      </section>

    </div>
  );
}

export default Contact;
