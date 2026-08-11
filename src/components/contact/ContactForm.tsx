"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  details: z.string().min(10, "Please describe what you need a quotation for"),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm({ phone }: { phone: string }) {
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setSubmitError(null);
    try {
      const response = await fetch("/api/quotations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Request failed");
      setSent(true);
      reset();
    } catch {
      setSubmitError(
        "Something went wrong sending your quotation request. Please call us instead.",
      );
    }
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
          Quotation Request
        </label>
        <textarea
          {...register("details")}
          rows={5}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
          placeholder="Tell us about your PEB, fabrication, material supply, or warehousing leasing requirement so we can prepare a quotation"
        />
        {errors.details ? (
          <p className="mt-1 text-xs text-red-600">{errors.details.message}</p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-orange-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700 disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" />
        {isSubmitting ? "Sending…" : "Request a Quotation"}
      </button>

      {sent ? (
        <p className="text-sm font-medium text-green-700">
          Thanks — your quotation request has been received. Our team will
          get back to you shortly. Prefer to talk now? Call us directly at{" "}
          {phone}.
        </p>
      ) : null}

      {submitError ? (
        <p className="text-sm font-medium text-red-600">{submitError}</p>
      ) : null}
    </form>
  );
}
