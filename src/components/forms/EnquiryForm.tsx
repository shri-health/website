"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useRef, type ReactNode } from "react";
import { submitEnquiry } from "@/actions/enquiry";
import { site } from "@/config/site";
import { Button, ButtonLink } from "@/components/ui/Button";
import { enquiryFor, type EnquiryField, type EnquiryState } from "@/lib/enquiry";
import { cn } from "@/lib/cn";
import { useEnquiryTopic } from "@/lib/useEnquiryTopic";

const initial: EnquiryState = { status: "idle" };

/**
 * The callback form: labelled fields in one column. Works without
 * JavaScript (plain form post to a server action); with JavaScript it shows
 * errors next to each field and a confirmation without reloading.
 */
export function EnquiryForm({ source }: { source: string }) {
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const statusRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const topic = useEnquiryTopic();

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  if (state.status === "success" && state.whatsappHref) {
    return (
      <div ref={statusRef} tabIndex={-1} role="status">
        <h3 className="type-h3">Almost done, {state.name}.</h3>
        <p className="mt-3 text-ink-soft">Send us your details on WhatsApp and a Health Manager will call you back.</p>
        <ButtonLink href={state.whatsappHref} size="lg" className="mt-6">
          Send on WhatsApp
        </ButtonLink>
      </div>
    );
  }

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status">
        <h3 className="type-h3">Thank you, {state.name}.</h3>
        <p className="mt-3 text-ink-soft">
          A Health Manager will call you back{state.phone ? ` on ${state.phone.replace(/(\d{5})(\d{5})/, "$1 $2")}` : ""}. If it is urgent, call us on{" "}
          <a href={site.contact.phoneHref} className="link whitespace-nowrap">
            {site.contact.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  const err = state.status === "error" ? state.fieldErrors : {};
  const val = state.status === "error" ? state.values : {};
  const id = (f: EnquiryField) => `${uid}-${f}`;
  const describe = (f: EnquiryField) => (err[f] ? `${id(f)}-error` : undefined);

  return (
    <form action={action} noValidate className="grid gap-5">
      <h3 className="type-h3">Request a callback</h3>
      {state.status === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-md bg-alert-bg p-3 text-sm text-alert">
          {state.message}
        </div>
      )}

      <input type="hidden" name="source" value={source} />
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field id={id("name")} label="Your name" error={err.name}>
        <input id={id("name")} name="name" type="text" autoComplete="name" required defaultValue={val.name} aria-invalid={!!err.name} aria-describedby={describe("name")} className={inputCls(!!err.name)} />
      </Field>

      <Field id={id("phone")} label="Mobile number" error={err.phone}>
        <div className="flex">
          <span className="grid place-items-center rounded-l-md border border-r-0 border-line bg-ivory px-3 text-[15px] text-ink-soft">+91</span>
          <input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel-national" required defaultValue={val.phone} aria-invalid={!!err.phone} aria-describedby={describe("phone")} className={cn(inputCls(!!err.phone), "rounded-l-none")} />
        </div>
      </Field>

      <Field id={id("forWhom")} label="Who is the membership for?" error={err.forWhom}>
        <select id={id("forWhom")} name="forWhom" defaultValue={val.forWhom ?? enquiryFor[0]} aria-invalid={!!err.forWhom} aria-describedby={describe("forWhom")} className={cn(inputCls(!!err.forWhom), "appearance-auto")}>
          {enquiryFor.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </Field>

      <Field id={id("message")} label="Anything we should know (optional)" error={err.message}>
        <textarea key={topic?.message} id={id("message")} name="message" rows={3} defaultValue={val.message ?? topic?.message} aria-invalid={!!err.message} aria-describedby={describe("message")} className={inputCls(!!err.message)} />
      </Field>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input type="checkbox" name="consent" required defaultChecked={val.consent === "on"} aria-invalid={!!err.consent} aria-describedby={describe("consent")} className="mt-0.5 size-4 shrink-0 accent-[var(--color-green-700)]" />
          <span className="text-sm text-ink-soft">
            I agree that {site.legalName} may call me about this request, as explained in the{" "}
            <Link href="/privacy" className="link">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {err.consent && <ErrorText id={`${id("consent")}-error`}>{err.consent}</ErrorText>}
      </div>

      <Button type="submit" size="lg" disabled={pending} className="w-full">
        {pending ? "Sending your request…" : "Request a callback"}
      </Button>
    </form>
  );
}

function inputCls(invalid: boolean) {
  return cn(
    "block w-full min-h-11 rounded-md border bg-surface px-3 py-2 text-[15px] text-ink transition-colors",
    "focus:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-100",
    invalid ? "border-alert" : "border-line",
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-ink">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && <ErrorText id={`${id}-error`}>{error}</ErrorText>}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-sm text-alert">
      {children}
    </p>
  );
}
