import React, { useEffect, useState } from "react";
import { Element } from "react-scroll";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import emailjs from "emailjs-com";

/* ================= TYPES ================= */

interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

/* ================= ANIMATIONS ================= */

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/* ================= VALIDATION ================= */

const ContactSchema = Yup.object({
  name: Yup.string().min(2, "Too short").required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9]{10}$/, "Enter valid phone number")
    .required("Phone is required"),
  subject: Yup.string().required("Subject is required"),
  message: Yup.string()
    .min(10, "Minimum 10 characters")
    .required("Message is required"),
});

/* ================= COMPONENT ================= */

const Contact: React.FC = () => {
  const [status, setStatus] = useState<"success" | "error" | "">("");

  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => setStatus(""), 4000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  return (
    <Element name="contact">
      <section className="px-4 py-20 ">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={containerVariants}
          className="w-full mx-auto flex flex-col items-center"
        >
          <motion.h1
            variants={fadeUp}
            className="text-center text-4xl font-bold text-white mb-4"
          >
            Contact <span className="text-cyan-400">Me</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-center text-gray-400 max-w-2xl mx-auto mb-14"
          >
            Feel free to reach out for collaborations or freelance work.
          </motion.p>

          <div className="flex flex-col md:flex-row items-center w-full md:w-[80%] relative gap-8">
            {/* ================= LEFT INFO ================= */}
            <motion.div
              variants={fadeUp}
              className="bg-linear-to-br from-cyan-400 to-blue-500 p-10 text-black
              flex flex-col justify-center items-center text-center
              md:absolute md:left-0 w-full md:w-[60%] md:min-h-[550px]"
            >
              <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
              <p className="mb-8 text-xl">
                I’m open to discussing projects or ideas.
              </p>
              <div className="space-y-3 text-lg font-medium">
                <p>📧 pratibhaguptaa09@gmail.com</p>
                <p>📍 Noida, Uttar Pradesh</p>
                <p>📞 +91 7398661842</p>
              </div>
            </motion.div>

            {/* ================= FORM ================= */}
            <motion.div
              variants={fadeUp}
              className="bg-black backdrop-blur-xl p-8 md:p-10 w-full
              md:w-[50%] md:ml-auto  md:shadow-2xl  shadow-gray-900"
            >
              <Formik<ContactFormValues>
                initialValues={{
                  name: "",
                  email: "",
                  phone: "",
                  subject: "",
                  message: "",
                }}
                validationSchema={ContactSchema}
                onSubmit={(values, { resetForm, setSubmitting }) => {
                  setStatus("");
                  emailjs
                    .send(
                      import.meta.env.VITE_EMAILJS_SERVICE_ID,
                      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                      {...values},
                      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
                    )
                    .then(() => {
                      setStatus("success");
                      resetForm();
                    })
                    .catch(() => setStatus("error"))
                    .finally(() => setSubmitting(false));
                }}
              >
                {({ isSubmitting }) => (
                  <Form className="space-y-5 md:h-[440px]">
                    {/* INPUTS */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {[
                        { name: "name", placeholder: "Full Name" },
                        { name: "email", placeholder: "Email Address" },
                        { name: "phone", placeholder: "Phone Number" },
                        { name: "subject", placeholder: "Subject" },
                      ].map((field) => (
                        <div key={field.name} className="relative pb-5">
                          <Field
                            name={field.name}
                            placeholder={field.placeholder}
                            className="w-full bg-transparent border border-gray-500/40
                            p-3 rounded-xl text-white placeholder-gray-400
                            focus:border-cyan-400 outline-none"
                          />
                          <div className="absolute left-0 bottom-0 h-4">
                            <ErrorMessage
                              name={field.name}
                              component="p"
                              className="text-red-400 text-xs"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* MESSAGE */}
                    <div className="relative pb-5">
                      <Field
                        as="textarea"
                        name="message"
                        placeholder="Your Message"
                        className="w-full bg-transparent border border-gray-500/40
                        p-3 rounded-xl text-white placeholder-gray-400
                        min-h-[140px] resize-none
                        focus:border-cyan-400 outline-none"
                      />
                      <div className="absolute left-0 bottom-0 h-4">
                        <ErrorMessage
                          name="message"
                          component="p"
                          className="text-red-400 text-xs"
                        />
                      </div>
                    </div>

                    {/* BUTTON */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 rounded-xl font-semibold text-black
                      bg-linear-to-br from-cyan-400 to-blue-500
                      hover:opacity-90 transition disabled:opacity-60"
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </button>

                    {/* STATUS */}
                    {status && (
                     <div className="w-full h-5 flex justify-center">
  {status && (
    <p
      className={`text-sm ${
        status === "success" ? "text-green-400" : "text-red-400"
      }`}
    >
      {status === "success"
        ? "✅ Message sent successfully!"
        : "❌ Something went wrong."}
    </p>
  )}
</div>

                    )}
                  </Form>
                )}
              </Formik>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </Element>
  );
};

export default Contact;
