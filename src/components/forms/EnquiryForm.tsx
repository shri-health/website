"use client";

import { useActionState, useEffect, useId, useRef, type ReactNode } from "react";
import { submitEnquiry } from "@/actions/enquiry";
import { site } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { callTimes, enquiryFor, type EnquiryField, type EnquiryState } from "@/lib/enquiry";
import { cn } from "@/lib/cn";

const initial: EnquiryState = { status: "idle" };

/**
 * Enquiry form. Works without JavaScript (plain form post to a server action);
 * with JavaScript it shows inline errors and a confirmation without reloading.
 */
export function EnquiryForm({ source }: { source: string }) {
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const statusRef = useRef<HTMLDivElement>(null);
  const uid = useId();

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="py-6 text-ink">
        <h3 className="type-h2">Thank you, {state.name}.</h3>
        <p className="mt-3 text-lg">
          A Health Manager will call you back{state.phone ? ` on ${state.phone.replace(/(\d{5})(\d{5})/, "$1 $2")}` : ""}. If it is urgent,
          call us now on{" "}
          <a href={site.contact.phoneHref} className="link font-semibold">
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
    <form action={action} noValidate className="grid gap-6">
      {state.status === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-md bg-alert-bg p-4 font-semibold text-alert">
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
        <input
          id={id("name")}
          name="name"
          type="text"
          autoComplete="name"
          required
          defaultValue={val.name}
          aria-invalid={!!err.name}
          aria-describedby={describe("name")}
          className={inputCls(!!err.name)}
        />
      </Field>

      <Field id={id("phone")} label="Mobile number" hint="We will call you on this number." error={err.phone}>
        <div className="flex">
          <span className="grid place-items-center rounded-l-md border border-r-0 border-line-strong bg-ivory px-4 font-semibold text-ink-soft">
            +91
          </span>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            required
            defaultValue={val.phone}
            aria-invalid={!!err.phone}
            aria-describedby={cn(`${id("phone")}-hint`, describe("phone"))}
            className={cn(inputCls(!!err.phone), "rounded-l-none")}
          />
        </div>
      </Field>

      <fieldset aria-describedby={describe("forWhom")}>
        <legend className="font-semibold">Who is the care for?</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {enquiryFor.map((opt, i) => (
            <label
              key={opt}
              className="flex min-h-14 cursor-pointer items-center gap-3 rounded-md border border-line-strong bg-surface px-4 py-3 transition-colors hover:border-ink-muted has-[:checked]:border-green-700 has-[:checked]:bg-green-50 has-[:checked]:ring-1 has-[:checked]:ring-green-700"
            >
              <input
                type="radio"
                name="forWhom"
                value={opt}
                defaultChecked={val.forWhom ? val.forWhom === opt : i === 1}
                className="size-5 accent-[var(--color-green-700)]"
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
        {err.forWhom && <ErrorText id={`${id("forWhom")}-error`}>{err.forWhom}</ErrorText>}
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id("city")} label="City or area (optional)" error={err.city}>
          <input id={id("city")} name="city" type="text" autoComplete="address-level2" defaultValue={val.city} className={inputCls(false)} />
        </Field>
        <Field id={id("callTime")} label="Best time to call">
          <select id={id("callTime")} name="callTime" defaultValue={val.callTime ?? callTimes[0]} className={cn(inputCls(false), "appearance-none bg-[length:1.2em] bg-[right_1rem_center] bg-no-repeat bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%230f4c49%22%20stroke-width=%222.2%22%3E%3Cpath%20d=%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')] pr-12")}>
            {callTimes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field id={id("message")} label="Anything you would like us to know? (optional)" error={err.message}>
        <textarea id={id("message")} name="message" rows={3} defaultValue={val.message} aria-invalid={!!err.message} aria-describedby={describe("message")} className={inputCls(!!err.message)} />
      </Field>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input type="checkbox" name="consent" required defaultChecked={val.consent === "on"} aria-invalid={!!err.consent} aria-describedby={describe("consent")} className="mt-1 size-6 shrink-0 accent-[var(--color-green-700)]" />
          <span>
            I agree that Shri Health may call me about this request. My details are used only for this, as explained in the{" "}
            <a href="/privacy" className="link">
              privacy policy
            </a>
            .
          </span>
        </label>
        {err.consent && <ErrorText id={`${id("consent")}-error`}>{err.consent}</ErrorText>}
      </div>

      <Button type="submit" size="lg" disabled={pending} className="w-full">
        {pending ? "Sending your request…" : "Request a call back"}
      </Button>
    </form>
  );
}

function inputCls(invalid: boolean) {
  return cn(
    "block w-full min-h-14 rounded-md border bg-surface px-4 py-3 text-base text-ink placeholder:text-ink-muted transition-colors",
    "hover:border-ink-muted focus:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-100",
    invalid ? "border-alert" : "border-line-strong",
  );
}

function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-ink-muted">
          {hint}
        </p>
      )}
      <div className="mt-2">{children}</div>
      {error && <ErrorText id={`${id}-error`}>{error}</ErrorText>}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-2 font-semibold text-alert">
      {children}
    </p>
  );
}
