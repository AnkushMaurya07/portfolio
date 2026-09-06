import React, { useState } from "react";
import { Mail, PhoneCall, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const CONTACT_EMAIL = "work.ankushmaurya@gmail.com";
const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const Contact = () => {
  const initialFormData = {
    name: "",
    email: "",  
    subject: "",
    message: "",
    _honey: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData._honey) {
      setStatus("success");
      setFormData(initialFormData);
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch(FORMSUBMIT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        
          _subject: `Portfolio contact from ${formData.name}`,
          _replyto: formData.email,
          _captcha: "false",
          _template: "table",
        
          _url: "https://portfolio-ankush-gamma.vercel.app/",
        }),
      });

      const data = await response.json();

      if (!response.ok || data.success !== "true") {
        throw new Error("FormSubmit request failed");
      }

      setStatus("success");
      setFormData(initialFormData);
    } catch (error) {
      setStatus("error");
    }
  };

  const isSending = status === "sending";

  return (
    <div id="contact" className="z-20">
      <h3
        className="text-white text-[30px] font-semibold uppercase text-center my-10"
        id="heading"
      >
        Get in touch
      </h3>

      <p className="text-center text-[lightgray] px-4 -mt-6 mb-4">
        I usually reply within 24 hours.
      </p>

      <div
        className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 justify-center mx-auto px-4"
        id="contacts"
      >
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-[16px] sm:text-[22px] font-medium font-[sans-serif] items-center justify-center mt-2 text-white flex break-all"
        >
          <Mail
            size={30}
            color="paleturquoise"
            id="icon"
            className="mr-2 shrink-0"
          />
          {CONTACT_EMAIL}
        </a>

        <a
          href="tel:+918819990054"
          className="text-[18px] sm:text-[24px] font-medium font-[sans-serif] items-center justify-center mt-2 sm:mt-4 text-white flex"
        >
          <PhoneCall
            color="paleturquoise"
            size={30}
            id="icon"
            className="mr-2 shrink-0"
          />
          +91-8819990054
        </a>
      </div>

      <form
        name="contact"
        onSubmit={handleSubmit}
        className="space-y-4 my-10 flex flex-col items-center"
      >
        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="company-website">Website</label>
          <input
            type="text"
            id="company-website"
            name="_honey"
            tabIndex={-1}
            autoComplete="off"
            value={formData._honey}
            onChange={handleChange}
          />
        </div>

        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-[20px] text-white font-medium"
          >
            Name:
          </label>

          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="bg-gray-800 text-white focus:border-none active:border-none rounded-md p-2 w-[min(450px,90vw)]"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-white text-[20px] font-medium"
          >
            Email:
          </label>

          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            placeholder="doe.john11@gmail.com"
            onChange={handleChange}
            className="bg-gray-800 text-white focus:border-none active:border-none rounded-md p-2 w-[min(450px,90vw)]"
            required
          />
        </div>

        {/* Subject */}
        <div>
          <label
            htmlFor="subject"
            className="block text-[20px] text-white font-medium"
          >
            Subject:
          </label>

          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            placeholder="Hey, Are you open for work?"
            onChange={handleChange}
            className="bg-gray-800 text-white focus:border-none active:border-none rounded-md p-2 w-[min(450px,90vw)]"
            required
          />
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="block text-white text-[20px] font-medium"
          >
            Message:
          </label>

          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Lets connect for a quick call @11AM tomorrow!"
            className="bg-gray-800 text-white focus:border-none active:border-none rounded-md p-2 w-[min(450px,90vw)] h-32"
            required
          />
        </div>

        {/* Modern Success Alert */}
        {status === "success" && (
          <div
            className="w-[min(450px,90vw)] flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-emerald-200 shadow-lg shadow-emerald-950/20"
            role="status"
          >
            <CheckCircle2
              size={22}
              className="mt-0.5 shrink-0 text-emerald-300"
            />

            <div>
              <p className="font-semibold text-emerald-100">
                Message sent successfully
              </p>
              <p className="mt-0.5 text-sm text-emerald-200/80">
                Thanks for reaching out. I’ll get back to you soon.
              </p>
            </div>
          </div>
        )}

        {/* Modern Error Alert */}
        {status === "error" && (
          <div
            className="w-[min(450px,90vw)] flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-red-200 shadow-lg shadow-red-950/20"
            role="alert"
          >
            <AlertCircle
              size={22}
              className="mt-0.5 shrink-0 text-red-300"
            />

            <div>
              <p className="font-semibold text-red-100">
                Something went wrong
              </p>

              <p className="mt-0.5 text-sm text-red-200/80">
                Your message couldn’t be sent.{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-white underline underline-offset-2 hover:text-red-100"
                >
                  Email me directly
                </a>
                .
              </p>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={isSending}
            className="inline-flex h-12 min-w-[130px] animate-shimmer items-center justify-center gap-2 rounded-lg bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] px-6 font-medium text-white transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
          >
            {isSending ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Sending...
              </>
            ) : (
              "Let's Talk!"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Contact;
