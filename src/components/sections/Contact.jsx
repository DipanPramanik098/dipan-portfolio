import { useState } from "react";
import { ArrowUpRight, Check, Copy, LoaderCircle, Mail, MapPin, Send } from "lucide-react";
import { personal } from "../../data/personal";
import { formspreeId } from "../../data/contact";
import { draftUrl, parseFormId, submitMessage, validateMessage } from "../../services/contact";
import AvailabilityBadge from "../ui/AvailabilityBadge";
import SocialIcons from "../common/SocialIcons";
import SectionHeading from "../common/SectionHeading";
import { hasExperience } from "../../data/experience";
import { hasAchievements } from "../../data/achievements";

const inputs = [
  ["name", "Name", "Your name", 80],
  ["email", "Email", "you@example.com", 254],
  ["subject", "Subject", "What would you like to discuss?", 120],
  ["message", "Message", "Tell me a little about your project or opportunity…", 1500],
];

const feedback = {
  accepted: "Thanks! Your message was submitted.",
  draft: "Finish sending in your email app. If it didn’t open, copy my email address.",
  limited: "Too many requests. Please try again later or email me directly.",
  config: "Check the Formspree ID in src/data/contact.js. No message was sent.",
  missing: "Formspree could not find this form. Check the form ID or email me directly.",
  timeout: "The request timed out. Delivery is unconfirmed. Your message is still here.",
  network: "No response received. Check your connection or browser restrictions. Delivery is unconfirmed.",
  unconfirmed: "Unexpected response. Check Formspree submissions before resending.",
  failed: "Submission couldn’t be confirmed. Your text is still here. You can also email me directly.",
};

function EmailLink() {
  const [notice, setNotice] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setNotice("Email copied.");
    } catch {
      setNotice("Select the email address above to copy it.");
    }
  }
  return (
    <div className="my-6">
      <div className="flex items-center gap-3">
        <Mail className="shrink-0 text-primary" size={20} aria-hidden="true" />
        <a className="min-w-0 break-all font-medium text-heading hover:underline" href={"mailto:" + personal.email}>
          {personal.email}
        </a>
        <button type="button" onClick={copy} onBlur={() => setNotice("")} aria-label="Copy email address"
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl border border-default bg-card text-primary hover:border-primary">
          {notice === "Email copied." ? <Check size={17} /> : <Copy size={17} />}
        </button>
      </div>
      <p role="status" className="text-sm text-muted">{notice}</p>
    </div>
  );
}

function ContactForm() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const busy = status === "sending";
  const direct = Boolean(formspreeId.trim());

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    if (values.get("_gotcha")) return;
    const fields = Object.fromEntries(inputs.map(([key]) => [key, values.get(key).trim()]));
    const problems = validateMessage(fields);
    setErrors(problems);
    const first = Object.keys(problems)[0];
    if (first) {
      setStatus("");
      form.elements.namedItem(first).focus();
      return;
    }
    if (!direct) {
      setStatus("draft");
      window.location.href = draftUrl(personal.email, fields);
      return;
    }
    if (!parseFormId(formspreeId)) {
      setStatus("config");
      return;
    }
    setStatus("sending");
    try {
      const result = await submitMessage(formspreeId.trim(), { ...fields, _gotcha: "" });
      setStatus(result);
      if (result === "accepted") form.reset();
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Contact form"
      className="min-w-0 rounded-3xl border border-default bg-card p-5 sm:p-8">
      <fieldset disabled={busy} className="grid min-w-0 gap-5 sm:grid-cols-2">
        <input name="_gotcha" aria-hidden="true" tabIndex={-1} autoComplete="off" className="hidden" />
        {inputs.map(([name, label, placeholder, maxLength]) => {
          const control = {
            id: "contact-" + name, name, placeholder, maxLength, required: true,
            "aria-invalid": Boolean(errors[name]),
            "aria-describedby": errors[name] ? name + "-error" : undefined,
            className: "mt-2 block w-full min-w-0 rounded-xl border border-default bg-background px-4 py-3 text-base font-normal text-heading placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 aria-invalid:border-rose-500",
            onChange: () => {
              if (errors[name]) setErrors(old => ({ ...old, [name]: "" }));
              if (!busy) setStatus("");
            },
          };
          return (
            <div key={name} className={["subject","message"].includes(name) ? "sm:col-span-2" : "min-w-0"}>
              <label htmlFor={control.id} className="text-sm font-medium text-body">{label}</label>
              {name === "message" ? <textarea {...control} rows={5} minLength={10} /> :
                <input {...control} type={name === "email" ? "email" : "text"} autoComplete={name === "subject" ? "off" : name} />}
              {errors[name] && <p className="mt-1 text-sm text-heading" role="alert" id={name + "-error"}>{errors[name]}</p>}
            </div>
          );
        })}
        <button type="submit" className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-background transition-opacity hover:opacity-90 disabled:cursor-wait sm:col-span-2">
          {busy ? <><LoaderCircle size={18} className="motion-safe:animate-spin" /> Sending…</> :
            direct ? <>Send message <Send size={17} /></> : <>Open email draft <ArrowUpRight size={18} /></>}
        </button>
      </fieldset>
      <p role="status" className="mt-3 text-center text-sm leading-6 text-body">
        {status.startsWith("HTTP ") ? "Formspree response: " + status + ". Check your submission before retrying." : feedback[status] ?? (direct ? "This form sends your details through Formspree." : "Your email app opens a draft for you to review and send.")}
      </p>
    </form>
  );
}

export default function Contact() {
  const number = 6 + Number(hasExperience()) + Number(hasAchievements());
  return (
    <div className="container-custom grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div className="min-w-0 lg:pt-5">
        <SectionHeading number={String(number).padStart(2,"0")} label="Contact" title="Get in" highlight="Touch" align="left"
          description="Have a role in mind, a project idea, or a question about my work? I’d love to hear from you." />
        <AvailabilityBadge />
        <EmailLink />
        <p className="flex items-center gap-3 text-body">
          <MapPin size={20} className="text-secondary" aria-hidden="true" />
          {[personal.location.city, personal.location.country].filter(Boolean).join(", ")}
        </p>
        <SocialIcons className="mt-9" />
      </div>
      <ContactForm />
    </div>
  );
}
