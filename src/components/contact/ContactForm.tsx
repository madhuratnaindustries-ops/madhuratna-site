"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send } from "lucide-react";
import { company } from "@/data/company";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  requirement: z.string().min(10, "Please describe your requirement"),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = (values: FormValues) => {
    const subject = encodeURIComponent(`Website Enquiry from ${values.name}`);
    const body = encodeURIComponent(
      `Name: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}\n\nRequirement:\n${values.requirement}`,
    );
    window.location.assign(`mailto:${company.email}?subject=${subject}&body=${body}`);
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="mb-1.5 block text-sm font-semibold text-slate-800">
          Full Name
        </label>
        <input
          {...register("name")}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
          placeholder="Your name"
        />
        {errors.name ? (
          <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-800">
            Phone Number
          </label>
          <input
            {...register("phone")}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            placeholder="+91 00000 00000"
          />
          {errors.phone ? (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          ) : null}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-800">
            Email Address
          </label>
          <input
            {...register("email")}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            placeholder="you@company.com"
          />
          {errors.email ? (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-slate-800">
          Project Requirement
        </label>
        <textarea
          {...register("requirement")}
          rows={5}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
          placeholder="Tell us about your PEB, fabrication, material supply, or warehousing leasing requirement"
        />
        {errors.requirement ? (
          <p className="mt-1 text-xs text-red-600">
            {errors.requirement.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-orange-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700 disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" />
        Send Enquiry
      </button>

      {sent ? (
        <p className="text-sm font-medium text-green-700">
          Your email app should now be open with your enquiry pre-filled
          &mdash; just hit send. Prefer not to? Call us directly at{" "}
          {company.phones[0]}.
        </p>
      ) : null}
    </form>
  );
}
