"use client";

import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMPTY: FormValues = { name: "", email: "", subject: "", message: "" };

function validate(values: FormValues): Partial<FormValues> {
  const errors: Partial<FormValues> = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.subject.trim()) errors.subject = "Please add a subject.";
  if (values.message.trim().length < 10) {
    errors.message = "Please write a message of at least 10 characters.";
  }
  return errors;
}

const contactDetails = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: GithubIcon, label: "GitHub", value: `github.com/${profile.githubHandle}`, href: profile.github },
  { icon: LinkedinIcon, label: "LinkedIn", value: profile.linkedin, href: profile.linkedin },
  { icon: MapPin, label: "Location", value: profile.location },
];

export function Contact() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormValues>>({});
  const [sent, setSent] = useState(false);

  /**
   * Frontend-only submission: no email service is wired up yet. The form
   * validates, then opens the visitor's mail client with the message
   * pre-filled. Swap this for an API route / email provider when ready.
   */
  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const body = `From: ${values.name} <${values.email}>\n\n${values.message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      values.subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  function bind(field: keyof FormValues) {
    return {
      value: values[field],
      onChange: (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      ) => {
        setValues((current) => ({ ...current, [field]: event.target.value }));
        setSent(false);
      },
      "aria-invalid": errors[field] ? true : undefined,
    };
  }

  const inputClass =
    "w-full rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-amber";

  return (
    <section id="contact" className="border-t border-line bg-surface/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          lede="Open to internships, junior roles, freelance projects and collaborations."
        />

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <ul className="space-y-5">
              {contactDetails.map((detail) => (
                <li key={detail.label} className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-amber">
                    <detail.icon className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-widest text-muted">
                      {detail.label}
                    </p>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        target="_blank"
                        rel="noreferrer"
                        className="break-all text-sm text-ink transition-colors hover:text-amber"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="text-sm text-ink">{detail.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    className={inputClass}
                    {...bind("name")}
                  />
                  {errors.name && <p className="mt-1 text-xs text-amber">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={inputClass}
                    {...bind("email")}
                  />
                  {errors.email && <p className="mt-1 text-xs text-amber">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="What is this about?"
                  className={inputClass}
                  {...bind("subject")}
                />
                {errors.subject && <p className="mt-1 text-xs text-amber">{errors.subject}</p>}
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about your project or opportunity…"
                  className={inputClass}
                  {...bind("message")}
                />
                {errors.message && <p className="mt-1 text-xs text-amber">{errors.message}</p>}
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-amber px-6 py-3 font-medium text-ground transition-colors hover:bg-amber-strong"
              >
                <Send className="size-4" aria-hidden />
                Send message
              </button>
              {sent && (
                <p className="text-sm text-good" role="status">
                  Your mail app should have opened with the message ready to send.
                </p>
              )}
              <p className="text-xs text-muted">
                This form opens your email client — no message content is stored on this site.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
