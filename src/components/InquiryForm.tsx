"use client";

import { useState, FormEvent } from "react";

export function InquiryForm({
  variant = "admission",
}: {
  variant?: "admission" | "contact";
}) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClasses =
    "w-full rounded-sm border border-navy-200 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-navy-400 focus:border-gold-400 dark:border-navy-700 dark:bg-navy-800 dark:text-cream";
  const labelClasses =
    "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-600 dark:text-navy-300";

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-md border border-gold-300 bg-gold-50 p-8 text-center dark:border-gold-700 dark:bg-gold-900/20">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-400 text-navy-900">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-6 w-6">
            <path d="m5 12 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="font-display text-lg font-semibold text-navy-900 dark:text-white">
          {variant === "admission" ? "Inquiry Received" : "Message Sent"}
        </p>
        <p className="max-w-sm text-sm text-navy-600 dark:text-navy-300">
          {variant === "admission"
            ? "Thank you for your interest in Bright Future Public School & College. Our admissions office will contact you within one working day."
            : "Thank you for reaching out. A member of our team will get back to you shortly."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="parentName" className={labelClasses}>
          Parent / Guardian Name
        </label>
        <input id="parentName" name="parentName" type="text" required className={inputClasses} placeholder="e.g. Muhammad Asif" />
      </div>
      <div>
        <label htmlFor="phone" className={labelClasses}>
          Phone Number
        </label>
        <input id="phone" name="phone" type="tel" required className={inputClasses} placeholder="03XX-XXXXXXX" />
      </div>

      {variant === "admission" ? (
        <>
          <div>
            <label htmlFor="studentName" className={labelClasses}>
              Student Name
            </label>
            <input id="studentName" name="studentName" type="text" required className={inputClasses} placeholder="Student's full name" />
          </div>
          <div>
            <label htmlFor="grade" className={labelClasses}>
              Applying For Grade
            </label>
            <select id="grade" name="grade" required className={inputClasses} defaultValue="">
              <option value="" disabled>
                Select grade
              </option>
              <option>Play Group / Montessori</option>
              <option>Grade 1 – 5 (Primary)</option>
              <option>Grade 6 – 8 (Middle)</option>
              <option>Grade 9 – 10 (Matric)</option>
              <option>Grade 11 – 12 (Intermediate)</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className={labelClasses}>
              Message (Optional)
            </label>
            <textarea id="message" name="message" rows={4} className={inputClasses} placeholder="Any questions for our admissions office?" />
          </div>
        </>
      ) : (
        <>
          <div className="sm:col-span-2">
            <label htmlFor="email" className={labelClasses}>
              Email Address
            </label>
            <input id="email" name="email" type="email" required className={inputClasses} placeholder="you@example.com" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="subject" className={labelClasses}>
              Subject
            </label>
            <input id="subject" name="subject" type="text" required className={inputClasses} placeholder="How can we help?" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className={labelClasses}>
              Message
            </label>
            <textarea id="message" name="message" rows={5} required className={inputClasses} placeholder="Write your message here…" />
          </div>
        </>
      )}

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          {variant === "admission" ? "Submit Inquiry" : "Send Message"}
        </button>
        <p className="mt-3 text-xs text-navy-400">
          This is a demo form for presentation purposes; no data is
          transmitted.
        </p>
      </div>
    </form>
  );
}
