import * as Yup from "yup";

const contactValidation = Yup.object({
  fullname: Yup.string()
    .min(8, "Name must be atleast 8 characters")
    .max(30, "Name cannot be more than 30 characters")
    .required("Full name is required."),

  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email is a required field."),

  purpose: Yup.string()
    .min(5, "Please select a valid option")
    .required("Select a purpose for your inquiry"),

  age: Yup.number()
    .typeError("Age must be a number")
    .min(18, "Age must be greater than 18.")
    .required("Please enter your age."),

  acceptedTerms: Yup.boolean()
    .oneOf([true], "You must accept the terms and conditions.")
    .required("You must accept the terms and conditions."),
});

const initialContactValues = {
  fullname: "",
  email: "",
  purpose: "",
  age: "",
  acceptedTerms: false,
};

export { contactValidation, initialContactValues };
