import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import Alert from "../components/ui/Alert";
import { Particles } from "../components/animations/Particles";
import { profile } from "../constants";

const Contact = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const alertTimer = useRef(null);

  useEffect(() => () => clearTimeout(alertTimer.current), []);

  const showAlertMessage = (type, text) => {
    clearTimeout(alertTimer.current);
    setAlert({ type, text });
    alertTimer.current = setTimeout(() => setAlert(null), 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setIsLoading(true);

    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        "service_wvmgzcn",
        "template_dzqkgi6",
        {
          from_name: data.get("name"),
          to_name: "kunal",
          from_email: data.get("email"),
          to_email: profile.email,
          message: data.get("message"),
        },
        "8ITQSNcU9WaHduHQT"
      );
      form.reset();
      showAlertMessage("success", "Your message has been sent!");
    } catch (error) {
      console.error("Contact form failed:", error);
      showAlertMessage("danger", "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative flex items-center c-space section-spacing">
      <Particles
        className="absolute inset-0 -z-50"
        quantity={200}
        ease={80}
        color={"#ffffff"}
      />
      <AnimatePresence>{alert && <Alert type={alert.type} text={alert.text} />}</AnimatePresence>
      <div className="flex flex-col items-center justify-center max-w-md p-5 mx-auto border border-white/10 rounded-2xl bg-primary">
        <div className="flex flex-col items-start w-full gap-5 mb-10">
          <h2 id="contact-heading" className="text-heading">Let's Talk</h2>
          <p className="font-normal text-neutral-400">
            Whether you're looking to build a new website, improve your existing
            platform, or bring a unique project to life, I'm here to help.
          </p>
        </div>
        <form
          className="w-full"
          method="post"
          onSubmit={handleSubmit}
          toolname="contact_kunal"
          tooldescription="Send a message to Kunal Vishwakarma about a website, Shopify store, or web development project."
        >
          {/* Name Input */}
          <div className="mb-5">
            <label htmlFor="name" className="field-label">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className="field-input field-input-focus"
              placeholder="John Doe"
              autoComplete="name"
              toolparamdescription="Full name of the person sending the message"
              required
            />
          </div>

          {/* Email Input */}
          <div className="mb-5">
            <label htmlFor="email" className="field-label">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="field-input field-input-focus"
              placeholder="JohnDoe@email.com"
              autoComplete="email"
              toolparamdescription="Email address Kunal should reply to"
              required
            />
          </div>

          {/* Message Textarea */}
          <div className="mb-5">
            <label htmlFor="message" className="field-label">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              className="field-input field-input-focus"
              placeholder="Share your thoughts..."
              toolparamdescription="What the sender needs: project type, goals, and any timeline"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full px-1 py-3 text-lg text-center rounded-md cursor-pointer bg-radial from-lavender to-royal hover-animation"
            disabled={isLoading}
          >
            {!isLoading ? "Send" : "Sending..."}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
