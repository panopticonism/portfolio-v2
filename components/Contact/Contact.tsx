import { useEffect, useRef } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { Button } from "components/Button/Button";
import Section from "components/Section/Section";
import Field from "./Field";
import styles from "./Contact.module.css";

/** Takes the focus, because the button that had it is gone with the form. */
const Thanks = () => {
  const message = useRef<HTMLParagraphElement>(null);
  useEffect(() => message.current?.focus(), []);

  return (
    <p ref={message} tabIndex={-1} className={styles.intro}>
      Thank you! Your message has been received.
    </p>
  );
};

const Contact = () => {
  const [{ errors, submitting, succeeded }, handleSubmit] = useForm("xnqwzlnb");

  return (
    <Section id="contact_me" title="Contact me">
      {succeeded ? (
        <Thanks />
      ) : (
        <div className={styles.contact}>
          <p className={styles.intro}>
            Send me a detailed message and I&apos;ll get back to you as soon as possible.
          </p>
          <form className={styles.form} onSubmit={handleSubmit}>
            <Field name="name" label="Full name" autoComplete="name" errors={errors} required />
            <Field
              name="company"
              label="Company's name"
              autoComplete="organization"
              errors={errors}
              required
            />
            <Field
              name="email"
              type="email"
              label="Email address"
              autoComplete="email"
              errors={errors}
              required
            />
            <Field
              name="phone"
              type="tel"
              label="Phone number"
              autoComplete="tel"
              errors={errors}
            />
            <Field name="message" label="Message" errors={errors} multiline required />
            <div className={styles.submit}>
              <ValidationError className={styles.error} role="alert" errors={errors} />
              <Button type="submit" variant="primary" disabled={submitting}>
                {submitting ? "Sending…" : "Send message"}
              </Button>
            </div>
          </form>
        </div>
      )}
    </Section>
  );
};

export default Contact;
