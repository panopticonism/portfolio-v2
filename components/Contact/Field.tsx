import type { ComponentProps } from "react";
import { ValidationError, type ValidationErrorProps } from "@formspree/react";
import styles from "./Contact.module.css";

type FieldProps = ComponentProps<"input"> & {
  name: string;
  label: string;
  errors: ValidationErrorProps<Record<string, string>>["errors"];
  multiline?: boolean;
};

/** A labelled input. Screen readers read its error together with the label. */
const Field = ({ name, label, errors, multiline, ...input }: FieldProps) => {
  const errorId = `${name}-error`;
  const Input = (multiline ? "textarea" : "input") as "input";
  const isInvalid = Boolean(errors?.getFieldErrors(name).length);

  return (
    <div className={styles.field}>
      <label htmlFor={name}>
        {label}
        {input.required && (
          <span className={styles.required} aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>
      <Input
        {...input}
        id={name}
        name={name}
        aria-invalid={isInvalid || undefined}
        aria-describedby={isInvalid ? errorId : undefined}
      />
      <ValidationError
        id={errorId}
        className={styles.error}
        role="alert"
        prefix={label}
        field={name}
        errors={errors}
      />
    </div>
  );
};

export default Field;
