"use client";

import { useState, type FormEvent } from "react";
import { portfolioData } from "@/data/portfolio";
import {
  AlertCircleIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./Icons";
import { SectionHeading } from "./SectionHeading";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const { profile, socialLinks } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus("error");
      setErrorMessage("Please fill in your name, email address, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${trimmedName}`
    );
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    const mailtoUrl = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    try {
      window.location.href = mailtoUrl;
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(
        `Unable to open your email app automatically. Please email ${profile.email} directly.`
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Get in Touch"
          description="Open to entry-level roles, internships, and conversations around SQL and Data Science."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                Direct Contact Details
              </h3>

              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <div>
                      <p className="text-xs font-medium text-[var(--text-muted)] uppercase">
                        Email
                      </p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="font-medium break-all text-[var(--text-primary)] hover:text-[var(--accent-text)] hover:underline"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                  >
                    {copied ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </li>

                <li className="flex items-start gap-3">
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div>
                    <p className="text-xs font-medium text-[var(--text-muted)] uppercase">
                      Phone
                    </p>
                    <a
                      href={`tel:${profile.phone}`}
                      className="font-medium text-[var(--text-primary)] hover:text-[var(--accent-text)] hover:underline"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div>
                    <p className="text-xs font-medium text-[var(--text-muted)] uppercase">
                      Location
                    </p>
                    <p className="font-medium text-[var(--text-primary)]">
                      {profile.location}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <h4 className="text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  Social Links
                </h4>
                <div className="mt-3 flex flex-col gap-2.5">
                  {socialLinks.map((social) => {
                    const hasUrl = Boolean(social.href && social.href.trim());
                    if (hasUrl) {
                      return (
                        <a
                          key={social.id}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                        >
                          <span>{social.label}</span>
                          <ArrowUpRightIcon className="h-4 w-4 text-[var(--accent)]" />
                        </a>
                      );
                    }

                    return (
                      <div
                        key={social.id}
                        className="flex items-center justify-between rounded-lg border border-dashed border-[var(--border-subtle)] px-3.5 py-2 text-xs text-[var(--text-muted)]"
                      >
                        <span className="font-medium text-[var(--text-secondary)]">
                          {social.label}
                        </span>
                        <span>
                          {social.placeholderNote ?? "Placeholder — add URL"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
            >
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Compose a message below to open a pre-filled draft in your email client.
              </p>

              <div className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter or Hiring Manager"
                      className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about the role, team, or opportunity..."
                    className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                </div>
              </div>

              {status === "error" && errorMessage ? (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2 rounded-lg border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-800 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200"
                >
                  <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              ) : null}

              {status === "success" ? (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)]/50 px-3.5 py-2.5 text-xs text-[var(--accent-text)]"
                >
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Email draft prepared for {profile.email}. If your mail client did not open,
                    you can copy the email address on the left.
                  </span>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60 motion-reduce:transition-none"
                >
                  <MailIcon className="h-4 w-4" />
                  <span>
                    {status === "submitting" ? "Opening Draft..." : "Open Email Draft"}
                  </span>
                </button>

                <span className="text-xs text-[var(--text-muted)]">
                  Direct mailto · No third-party tracking
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
