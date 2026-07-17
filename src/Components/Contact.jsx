import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import useReveal from "../hooks/useReveal";

const validationSchema = Yup.object({
  name: Yup.string()
    .min(3, "Name must be at least 3 characters")
    .required("Name is required"),

  phone: Yup.string()
    .matches(/^[0-9]{10}$/, "Enter a valid 10-digit phone number")
    .required("Phone is required"),

  date: Yup.date().required("Please select a date"),

  guests: Yup.number()
    .min(1, "Minimum 1 guest")
    .max(20, "Maximum 20 guests")
    .required("Guests are required"),
});

export default function Contact() {
  const [ref, visible] = useReveal();

  return (
    <section id="contact" className="px-6 py-20">
      <div
        ref={ref}
        className={`reveal mx-auto grid max-w-6xl gap-10 md:grid-cols-2 ${
          visible ? "is-visible" : ""
        }`}
      >
        {/* Left Side */}
        <div className="text-left">
          <span className="stamp text-xs text-gold">Reserve</span>

          <h2 className="font-display mt-3 text-4xl text-paper md:text-5xl">
            Book your table
          </h2>

          <p className="mt-4 text-paper-dim">
            Tell us how many kitchens you're planning to raid tonight.
          </p>

          <div className="mt-8 space-y-3 text-sm text-paper-dim">
            <p>📍 12 Riverside Lane, Ahmedabad, Gujarat</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ hello@superiaresto.com</p>
          </div>
        </div>

        {/* Form */}
        <Formik
          initialValues={{
            name: "",
            phone: "",
            date: "",
            guests: 2,
          }}
          validationSchema={validationSchema}
          onSubmit={(values, { resetForm, setSubmitting }) => {
            console.log(values);

            alert("Table requested successfully!");

            resetForm();

            setSubmitting(false);
          }}
        >
          {({ isSubmitting, isValid }) => (
            <Form className="rounded-2xl border border-paper-dim/15 bg-ink-2 p-8 text-left">
              {/* Name */}
              <label className="stamp block text-xs text-paper-dim">
                Name
              </label>

              <Field
                name="name"
                type="text"
                placeholder="Enter your name"
                className="mt-2 w-full rounded-lg border border-paper-dim/20 bg-ink px-4 py-3 font-body text-sm text-paper outline-none focus:border-gold"
              />

              <ErrorMessage
                name="name"
                component="p"
                className="mt-1 mb-5 text-xs text-red-400"
              />

              {/* Phone */}
              <label className="stamp block text-xs text-paper-dim">
                Phone
              </label>

              <Field
                name="phone"
                type="tel"
                placeholder="9876543210"
                className="mt-2 w-full rounded-lg border border-paper-dim/20 bg-ink px-4 py-3 font-body text-sm text-paper outline-none focus:border-gold"
              />

              <ErrorMessage
                name="phone"
                component="p"
                className="mt-1 mb-5 text-xs text-red-400"
              />

              {/* Date & Guests */}
              <div className="mb-5 grid grid-cols-2 gap-4">
                <div>
                  <label className="stamp block text-xs text-paper-dim">
                    Date
                  </label>

                  <Field
                    name="date"
                    type="date"
                    className="mt-2 w-full rounded-lg border border-paper-dim/20 bg-ink px-4 py-3 font-body text-sm text-paper outline-none focus:border-gold"
                  />

                  <ErrorMessage
                    name="date"
                    component="p"
                    className="mt-1 text-xs text-red-400"
                  />
                </div>

                <div>
                  <label className="stamp block text-xs text-paper-dim">
                    Guests
                  </label>

                  <Field
                    name="guests"
                    type="number"
                    min="1"
                    className="mt-2 w-full rounded-lg border border-paper-dim/20 bg-ink px-4 py-3 font-body text-sm text-paper outline-none focus:border-gold"
                  />

                  <ErrorMessage
                    name="guests"
                    component="p"
                    className="mt-1 text-xs text-red-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !isValid}
                className="w-full rounded-full bg-gold py-3 text-sm font-medium text-ink transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? "Submitting..." : "Request a Table"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </section>
  );
}