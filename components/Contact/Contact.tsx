import { useForm, ValidationError } from "@formspree/react";
import { Button } from "components/Button/Button";
import Section from "components/Section/Section";
import styles from "./Contact.module.css";

const Contact = () => {
  const [state, handleSubmit] = useForm("xnqwzlnb");

  return (
    <Section id="contact_me" title="Contact me">
      {state.succeeded ? (
        <p className={styles.intro}>Thank you! Your message has been received.</p>
      ) : (
        <div className={styles.contact}>
          <p className={styles.intro}>
            Send me a detailed message and I&apos;ll get back to you as soon as possible.
          </p>
          <form className={styles.form} onSubmit={handleSubmit}>
            <fieldset>
              <div>
                <label htmlFor="full-name">Full name<span className={styles.required} aria-hidden="true"> *</span></label>
                <input id="full-name" type="text" name="name" required />
                <ValidationError
                  prefix="name"
                  field="name"
                  errors={state.errors}
                />
              </div>
              <div>
                <label htmlFor="company">Company&apos;s name<span className={styles.required} aria-hidden="true"> *</span></label>
                <input id="company" type="text" name="company" required />
                <ValidationError
                  prefix="company"
                  field="company"
                  errors={state.errors}
                />
              </div>
            </fieldset>
            <fieldset>
              <div>
                <label htmlFor="email">Email address<span className={styles.required} aria-hidden="true"> *</span></label>
                <input id="email" type="email" name="email" required />
                <ValidationError
                  prefix="Email"
                  field="email"
                  errors={state.errors}
                />
              </div>
              <div>
                <label htmlFor="phone">Phone number</label>
                <input id="phone" type="tel" name="phone" />
                <ValidationError
                  prefix="Phone"
                  field="phone"
                  errors={state.errors}
                />
              </div>
            </fieldset>
            <label htmlFor="message">Message<span className={styles.required} aria-hidden="true"> *</span></label>
            <textarea id="message" name="message" rows={4} cols={50} required />
            <ValidationError
              prefix="Message"
              field="message"
              errors={state.errors}
            />
            <div className={styles.submit}>
              <Button type="submit" variant="primary" disabled={state.submitting}>
                {state.submitting ? "Sending…" : "Send message"}
              </Button>
            </div>
          </form>
        </div>
      )}
    </Section>
  );
};

export default Contact;
