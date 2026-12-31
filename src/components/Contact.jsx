import React, { useState } from 'react';
import { Send, CheckCircle2, Mail, MapPin, Github, ArrowUpRight, RotateCcw } from 'lucide-react';
import { portfolioData } from '../portfolioData.js';

const PROJECT_TYPES = [
  'Web Application Development',
  'API & Backend Development',
  'Full Stack Collaboration',
  'General Inquiry',
];

export default function Contact() {
  const { developer } = portfolioData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: PROJECT_TYPES[0],
    message: '',
  });
  const [submittedResponse, setSubmittedResponse] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in your name, email address, and project summary.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry: ${formData.category}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nTopic: ${formData.category}\n\n${formData.message.trim()}`,
    );

    window.location.href = `mailto:${developer.email}?subject=${subject}&body=${body}`;
    setSubmittedResponse(
      'Your email application should open with this message drafted. Send the email from your client to complete delivery.',
    );
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      category: PROJECT_TYPES[0],
      message: '',
    });
    setSubmittedResponse('');
    setErrorMessage('');
  };

  const channels = [
    {
      label: 'Email',
      value: developer.email,
      href: `mailto:${developer.email}`,
      icon: Mail,
      external: false,
    },
    developer.socials.github && {
      label: 'GitHub',
      value: developer.socials.github.replace('https://', ''),
      href: developer.socials.github,
      icon: Github,
      external: true,
    },
    developer.socials.linkedin && {
      label: 'LinkedIn',
      value: developer.socials.linkedin.replace('https://', ''),
      href: developer.socials.linkedin,
      icon: ArrowUpRight,
      external: true,
    },
    developer.socials.twitter && {
      label: 'Twitter',
      value: developer.socials.twitter.replace('https://', ''),
      href: developer.socials.twitter,
      icon: ArrowUpRight,
      external: true,
    },
  ].filter(Boolean);

  return (
    <section id="contact" className="scroll-mt-20 bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div className="rounded-[20px] border border-border bg-background p-6 sm:p-10">
          <div className="mb-8 max-w-[56ch]">
            <h2 className="font-display text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-foreground sm:text-[36px]">
              Let&apos;s build something meaningful.
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-text-secondary sm:text-[17px]">
              Open to software developer roles, product work, and technical conversations. Reach out directly by email or draft a message below.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Contact form */}
            <div className="rounded-[14px] border border-border bg-surface p-5 sm:p-7 lg:col-span-7">
              {submittedResponse ? (
                <div className="flex flex-col items-start gap-4 py-4" role="status" aria-live="polite">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[20px] font-semibold text-foreground">
                      Message drafted
                    </h3>
                    <p className="mt-2 max-w-[48ch] text-sm leading-relaxed text-text-secondary">
                      {submittedResponse}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[10px] border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-secondary"
                  >
                    <RotateCcw className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>Write another message</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" id="contact-form" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-foreground"
                      >
                        Full name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(event) =>
                          setFormData({ ...formData, name: event.target.value })
                        }
                        className="w-full min-h-[44px] rounded-[10px] border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-text-muted transition-colors focus:border-primary focus:bg-surface focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-foreground"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(event) =>
                          setFormData({ ...formData, email: event.target.value })
                        }
                        className="w-full min-h-[44px] rounded-[10px] border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-text-muted transition-colors focus:border-primary focus:bg-surface focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-category"
                      className="block text-sm font-medium text-foreground"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-category"
                      name="category"
                      value={formData.category}
                      onChange={(event) =>
                        setFormData({ ...formData, category: event.target.value })
                      }
                      className="w-full min-h-[44px] cursor-pointer rounded-[10px] border border-border bg-background px-3.5 py-2.5 text-sm text-foreground transition-colors focus:border-primary focus:bg-surface focus:outline-none"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-foreground"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Share details about the role, project scope, or timeline."
                      value={formData.message}
                      onChange={(event) =>
                        setFormData({ ...formData, message: event.target.value })
                      }
                      className="w-full resize-y rounded-[10px] border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-text-muted transition-colors focus:border-primary focus:bg-surface focus:outline-none"
                    />
                  </div>

                  {errorMessage && (
                    <p
                      role="alert"
                      aria-live="polite"
                      className="rounded-[10px] border border-primary/25 bg-primary-soft px-3.5 py-2.5 text-sm font-medium text-on-primary-soft"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-primary-hover sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </button>
                </form>
              )}
            </div>

            {/* Direct channels */}
            <aside className="flex flex-col justify-between gap-6 rounded-[14px] border border-border bg-surface p-5 sm:p-7 lg:col-span-5">
              <div className="space-y-4">
                <h3 className="font-display text-[18px] font-semibold text-foreground">
                  Direct channels
                </h3>
                <div className="flex flex-col gap-2.5">
                  {channels.map((channel) => {
                    const Icon = channel.icon;
                    return (
                      <a
                        key={channel.label}
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={channel.external ? 'noopener noreferrer' : undefined}
                        className="flex min-h-[52px] items-center justify-between gap-3 rounded-[10px] border border-border bg-background px-4 py-2.5 transition-colors duration-150 hover:border-primary hover:bg-primary-soft/50"
                      >
                        <span className="inline-flex shrink-0 items-center gap-2.5">
                          <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                          <span className="text-sm font-medium text-foreground">
                            {channel.label}
                          </span>
                        </span>
                        <span className="truncate font-mono text-xs text-text-secondary">
                          {channel.value}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 border-t border-border pt-5 text-sm text-text-secondary">
                <div className="inline-flex items-center gap-2 text-foreground font-medium">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>{developer.contactLocation}</span>
                </div>
                <p className="leading-relaxed">
                  Messages open in your default email client addressed to {developer.email}.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
