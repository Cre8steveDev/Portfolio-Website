import React from "react";
import { Form, Field, ErrorMessage, Formik } from "formik";
import {
  contactValidation,
  initialContactValues,
} from "../schema/contactvalidation";
import "./ContactMe.css";

import { toast } from "sonner";

const ContactMe = () => {
  const handleSubmit = async (values, { resetForm }) => {
    console.log("VALUES: ", values);
    await fetch("https://dummyjson.com/quotes/random");
    resetForm();

    toast.success("Thank you for your message! I'll get back to you shortly.");
  };

  return (
    <main className="contact-page">
      <section className="contact-content" aria-labelledby="contact-title">
        <p className="contact-eyebrow">Let's work together</p>
        <h1 className="contact-title" id="contact-title">
          Get in touch
        </h1>
        <p className="contact-intro">
          Have a project in mind or a question? Share a few details so I can get
          back to you.
        </p>

        <div className="contact-form-card">
          <Formik
            validationSchema={contactValidation}
            initialValues={initialContactValues}
            onSubmit={handleSubmit}
          >
            {(options) => (
              <Form className="contact-form">
                <div className="form-group">
                  <label htmlFor="fullname">
                    Full name{" "}
                    <span className="required-mark" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <Field
                    type="text"
                    name="fullname"
                    className="form-input"
                    id="fullname"
                    placeholder="Your name"
                    autoComplete="name"
                    aria-describedby="fullname-error"
                  />
                  <ErrorMessage
                    name="fullname"
                    component="small"
                    className="form-error"
                    id="fullname-error"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">
                    Email address{" "}
                    <span className="required-mark" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <Field
                    type="email"
                    name="email"
                    className="form-input"
                    id="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-describedby="email-error"
                  />
                  <ErrorMessage
                    name="email"
                    component="small"
                    className="form-error"
                    id="email-error"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="age">
                    Age{" "}
                    <span className="required-mark" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <Field
                    type="number"
                    name="age"
                    className="form-input"
                    id="age"
                    min="0"
                    placeholder="Your age"
                    aria-describedby="age-error"
                  />
                  <ErrorMessage
                    name="age"
                    component="small"
                    className="form-error"
                    id="age-error"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="purpose">
                    What can I help with?{" "}
                    <span className="required-mark" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <Field
                    as="select"
                    name="purpose"
                    className="form-input"
                    id="purpose"
                    aria-describedby="purpose-error"
                  >
                    <option value="">Select an option</option>
                    <option value="Service Order">Service Order</option>
                    <option value="Complaints">Complaints</option>
                    <option value="General Enquiries">General Enquiries</option>
                  </Field>
                  <ErrorMessage
                    name="purpose"
                    component="small"
                    className="form-error"
                    id="purpose-error"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="acceptedTerms" className="terms-label">
                    <Field
                      type="checkbox"
                      name="acceptedTerms"
                      className="terms-checkbox"
                      id="acceptedTerms"
                      aria-describedby="acceptedTerms-error"
                    />
                    <span>
                      I accept the terms and conditions of this website.
                      <span className="required-mark" aria-hidden="true">
                        {" "}
                        *
                      </span>
                    </span>
                  </label>

                  <ErrorMessage
                    name="acceptedTerms"
                    component="small"
                    className="form-error"
                    id="acceptedTerms-error"
                  />
                </div>

                <button
                  className="contact-submit"
                  type="submit"
                  disabled={options.isSubmitting}
                >
                  {options.isSubmitting ? "Please Wait... " : "Send Message"}
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </section>
    </main>
  );
};

export default ContactMe;
