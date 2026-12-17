import { useState } from "react";
import emailjs from "@emailjs/browser";
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_ef63j7i";
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const contactEmail = "abhiramsanthosh2@gmail.com";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const handleChange = (e) => {
    setFeedback(null);
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const showAlertMessage = (type, message) => setFeedback({ type, message });
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;
    if (!templateId || !publicKey) {
      showAlertMessage("danger", "The contact form is temporarily unavailable.");
      return;
    }
    setFeedback(null);
    setIsLoading(true);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          ...formData,
          title: "Portfolio inquiry",
          time: new Date().toISOString(),
          from_name: formData.name,
          to_name: "Abhiram",
          from_email: formData.email,
          to_email: contactEmail,
        },
        { publicKey }
      );
      setFormData({ name: "", email: "", message: "" });
      showAlertMessage("success", "Your message has been sent!");
    } catch {
      showAlertMessage("danger", "Your message could not be sent. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <section id="contact" className="c-space my-20 md:my-28" aria-labelledby="contact-title">
      <div className="grid gap-8 rounded-3xl border border-cyan-200/15 bg-[radial-gradient(ellipse_at_top_left,#123447,transparent_60%)] bg-midnight p-5 sm:p-9 lg:grid-cols-[2fr_3fr] lg:gap-14 lg:p-12">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-200">
            <span className="text-orange-300" aria-hidden="true">{"// "}</span>
            Contact
          </p>
          <h2 id="contact-title" className="mt-4 text-5xl font-bold tracking-tight lg:text-6xl">
            Let’s talk<span className="text-orange-300">.</span>
          </h2>
          <p className="mt-4 max-w-sm text-lg leading-relaxed text-slate-300">
            Have a project in mind or a role you’d like to discuss? Tell me a
            little about it and I’ll get back to you by email.
          </p>
        </div>
        <form className="grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
          <label className="field-label">
            Your name
            <input name="name" autoComplete="name" className="field-input"
              placeholder="Full name" value={formData.name} onChange={handleChange} disabled={isLoading} required />
          </label>
          <label className="field-label">
            Email address
            <input name="email" type="email" autoComplete="email" className="field-input"
              placeholder="you@example.com" value={formData.email} onChange={handleChange} disabled={isLoading} required />
          </label>
          <label className="field-label sm:col-span-2">
            Message
            <textarea name="message" rows={5} className="field-input resize-y"
              placeholder="What would you like to work on?" value={formData.message} onChange={handleChange} disabled={isLoading} required />
          </label>
          <div className="flex flex-col-reverse gap-4 sm:col-span-2 sm:flex-row sm:items-center">
            <p role="status" className={`text-sm sm:flex-1 ${feedback?.type === "danger" ? "text-orange-200" : "text-cyan-200"}`}>
              {feedback?.message}
            </p>
            <button disabled={isLoading} type="submit"
              className="cursor-pointer rounded-full bg-cyan-200 px-6 py-3 font-semibold text-primary transition-colors hover:bg-orange-200 focus-visible:outline-white disabled:cursor-wait disabled:opacity-70">
              {isLoading ? "Sending…" : "Send message ↗"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
