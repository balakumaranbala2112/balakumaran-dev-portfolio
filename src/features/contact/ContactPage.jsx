import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaPaperPlane,
  FaCheck,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import { PROFILE } from "@/data/profile";
import { Badge, Button } from "@/components/ui";
import { SEO } from "@/components/common/SEO";
import "./Contact.css";

const EJ_SERVICE_ID = import.meta.env.VITE_EMAIL_SERVICE_ID;
const EJ_TEMPLATE_ID = import.meta.env.VITE_EMAIL_TEMPLATE_ID;
const EJ_PUBLIC_KEY = import.meta.env.VITE_EMAIL_PUBLIC_KEY;

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.subject.trim()) errors.subject = "Subject is required.";
  if (!values.message.trim()) {
    errors.message = "Message is required.";
  } else if (values.message.trim().length < 20) {
    errors.message = "Please enter at least 20 characters.";
  }
  return errors;
}

export default function ContactPage() {
  const [fields, setFields] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const onChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const onBlur = (e) => {
    const { name } = e.target;
    const fieldErr = validateForm(fields)[name];
    if (fieldErr) {
      setErrors((prev) => ({ ...prev, [name]: fieldErr }));
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validateForm(fields);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    if (!EJ_SERVICE_ID || !EJ_TEMPLATE_ID || !EJ_PUBLIC_KEY) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      await emailjs.send(EJ_SERVICE_ID, EJ_TEMPLATE_ID, fields, EJ_PUBLIC_KEY);
      setStatus("success");
      setFields(EMPTY_FORM);
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  return (
    <main id="main-content" className="ct-page">
      <SEO
        title={`Contact | ${PROFILE.name}`}
        description="Get in touch with Balakumaran K for full-stack and backend engineering roles."
      />

      <div className="container">
        <header className="ct-head">
          <div>
            <span className="ct-head__kicker">Get in Touch</span>
            <h1 className="ct-head__title">Let&apos;s work together</h1>
          </div>
          <Badge variant="accent">{PROFILE.availability.status}</Badge>
        </header>

        <div className="ct-grid">
          <div className="ct-card">
            {status === "success" ? (
              <div role="status" aria-live="polite" style={{ paddingBlock: "2rem" }}>
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "var(--radius-full)",
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent-text)",
                    display: "grid",
                    placeItems: "center",
                    marginBottom: "var(--space-4)",
                  }}
                >
                  <FaCheck aria-hidden="true" />
                </div>
                <h2>Message sent</h2>
                <p>
                  Thank you for reaching out. I will respond within 24 hours.
                </p>
                <Button
                  variant="secondary"
                  onClick={() => setStatus("idle")}
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form className="ct-form" onSubmit={onSubmit} noValidate>
                <div className="ct-row">
                  <div className="ct-field">
                    <label htmlFor="contact-name" className="ct-label">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      className="ct-input"
                      placeholder="Your name…"
                      value={fields.name}
                      onChange={onChange}
                      onBlur={onBlur}
                    />
                    {errors.name && (
                      <span className="ct-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="ct-field">
                    <label htmlFor="contact-email" className="ct-label">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      spellCheck={false}
                      className="ct-input"
                      placeholder="you@example.com…"
                      value={fields.email}
                      onChange={onChange}
                      onBlur={onBlur}
                    />
                    {errors.email && (
                      <span className="ct-error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="ct-field">
                  <label htmlFor="contact-subject" className="ct-label">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    className="ct-input"
                    placeholder="Role, collaboration, or project inquiry…"
                    value={fields.subject}
                    onChange={onChange}
                    onBlur={onBlur}
                  />
                  {errors.subject && (
                    <span className="ct-error" role="alert">
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className="ct-field">
                  <label htmlFor="contact-message" className="ct-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="ct-textarea"
                    placeholder="Tell me about the role or project…"
                    value={fields.message}
                    onChange={onChange}
                    onBlur={onBlur}
                  />
                  {errors.message && (
                    <span className="ct-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                {status === "error" && (
                  <div className="ct-alert ct-alert--error" role="alert">
                    Unable to send via the contact service right now. Please email
                    me directly at{" "}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      style={{ textDecoration: "underline" }}
                    >
                      {PROFILE.email}
                    </a>
                    .
                  </div>
                )}

                <div>
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={status === "loading"}
                  >
                    <FaPaperPlane aria-hidden="true" />
                    {status === "loading" ? "Sending…" : "Send Message"}
                  </Button>
                </div>
              </form>
            )}
          </div>

          <aside className="ct-sidebar">
            <div className="ct-info-card">
              <div className="ct-info-item">
                <span className="ct-info-item__label">Direct Email</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="ct-info-item__val"
                  style={{ color: "var(--accent-text)" }}
                >
                  {PROFILE.email}
                </a>
              </div>
              <div className="ct-info-item">
                <span className="ct-info-item__label">Location</span>
                <span className="ct-info-item__val">{PROFILE.location}</span>
              </div>
              <div className="ct-info-item">
                <span className="ct-info-item__label">Response Time</span>
                <span className="ct-info-item__val">{PROFILE.responseTime}</span>
              </div>
            </div>

            <div className="ct-info-card">
              <span className="ct-info-item__label">Verified Profiles</span>
              {PROFILE.socials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target={s.url.startsWith("http") ? "_blank" : undefined}
                  rel={
                    s.url.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  className="ct-social-link"
                >
                  <span>
                    {s.label} — {s.handle}
                  </span>
                  <FaArrowUpRightFromSquare aria-hidden="true" />
                </a>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
