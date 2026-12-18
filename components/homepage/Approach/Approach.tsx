import Section from "components/Section/Section";
import styles from "./Approach.module.css";

const PRINCIPLES = [
  {
    title: "Start with the problem",
    text: "Before I build something, I want to know who it's for and what it should solve. That often leads to a smaller and better solution than the first idea.",
  },
  {
    title: "Product polyglot",
    text: "I've worked in design, product, frontend and backend, so I speak all four. That makes it easy to talk and adapt to everyone involved, and to see where problems could hide in between.",
  },
  {
    title: "Build all of it",
    text: "I work from the interface to the database, and I pick the tools to fit the job. My own projects vary with what I need, from an editor extension to an array of self-hosted applications for my home server.",
  },
];

const Approach = () => (
  <Section id="approach" title="What I bring">
    <div className={styles.principles}>
      {PRINCIPLES.map(({ title, text }) => (
        <div key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  </Section>
);

export default Approach;
