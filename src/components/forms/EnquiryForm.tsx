"use client";

import Image from "next/image";
import Link from "next/link";
import emblem from "../../../public/brand/emblem.png";
import { useActionState, useEffect, useId, useRef, type ReactNode } from "react";
import { submitEnquiry } from "@/actions/enquiry";
import { site } from "@/config/site";
import { Button, ButtonLink } from "@/components/ui/Button";
import { enquiryFor, type EnquiryField, type EnquiryState } from "@/lib/enquiry";
import { cn } from "@/lib/cn";
import { useEnquiryTopic } from "@/lib/useEnquiryTopic";

const initial: EnquiryState = { status: "idle" };

/**
 * Enquiry form. Works without JavaScript (plain form post to a server action);
 * with JavaScript it shows inline errors and a confirmation without reloading.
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
      <div ref={statusRef} tabIndex={-1} role="status" className="py-6 text-ink">
        <h3 className="type-h2">Almost done, {state.name}.</h3>
        <p className="mt-3 text-lg">Send us your details on WhatsApp and a Health Manager will call you back.</p>
        <ButtonLink href={state.whatsappHref} size="lg" arrow className="mt-6">
          Send on WhatsApp
        </ButtonLink>
      </div>
    );
  }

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
    <form action={action} noValidate className="grid gap-5">
      <div>
        <span aria-hidden className="grid size-11 place-items-center rounded-[0.6rem] bg-green-700">
          <Image src={emblem} alt="" className="size-7 brightness-0 invert" sizes="28px" />
        </span>
        <h3 className="mt-5 text-[2rem] leading-tight tracking-[-0.02em]">Request a call back</h3>
      </div>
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
          placeholder="Name"
          aria-invalid={!!err.name}
          aria-describedby={describe("name")}
          className={inputCls(!!err.name)}
        />
      </Field>

      <Field id={id("phone")} label="Your phone" error={err.phone}>
        <div className="flex">
          <span className="grid place-items-center rounded-l-sm border border-r-0 border-line bg-ivory px-4 text-ink-soft">+91</span>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            required
            defaultValue={val.phone}
            aria-invalid={!!err.phone}
            placeholder="Mobile number"
            aria-describedby={describe("phone")}
            className={cn(inputCls(!!err.phone), "rounded-l-none")}
          />
        </div>
      </Field>

      <fieldset aria-describedby={describe("forWhom")}>
        <legend className="type-label text-green-700">Who is the care for?</legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {enquiryFor.map((opt, i) => (
            <label
              key={opt}
              className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2 transition-colors hover:border-line-strong has-[:checked]:border-green-700 has-[:checked]:bg-green-700 has-[:checked]:text-white"
            >
              <input
                type="radio"
                name="forWhom"
                value={opt}
                defaultChecked={val.forWhom ? val.forWhom === opt : i === 1}
                className="sr-only"
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
        {err.forWhom && <ErrorText id={`${id("forWhom")}-error`}>{err.forWhom}</ErrorText>}
      </fieldset>


      <Field id={id("message")} label="Your message" error={err.message}>
        <textarea key={topic?.message} id={id("message")} name="message" rows={3} placeholder="Message (optional)" defaultValue={val.message ?? topic?.message} aria-invalid={!!err.message} aria-describedby={describe("message")} className={inputCls(!!err.message)} />
      </Field>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input type="checkbox" name="consent" required defaultChecked={val.consent === "on"} aria-invalid={!!err.consent} aria-describedby={describe("consent")} className="mt-1 size-6 shrink-0 accent-[var(--color-green-700)]" />
          <span className="text-ink-soft">
            I agree that Shri Health may call me about this request, as explained in the{" "}
            <Link href="/privacy" className="link">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {err.consent && <ErrorText id={`${id("consent")}-error`}>{err.consent}</ErrorText>}
      </div>

      <Button type="submit" size="lg" arrow disabled={pending} className="mt-2 w-full">
        {pending ? "Sending your request…" : "Send request"}
      </Button>
    </form>
  );
}

function inputCls(invalid: boolean) {
  return cn(
    "block w-full min-h-14 rounded-sm border bg-surface px-5 py-3 text-base text-ink placeholder:text-ink-muted/80 transition-colors",
    "hover:border-line-strong focus:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-50",
    invalid ? "border-alert" : "border-line",
  );
}

function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="type-label text-green-700">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-ink-muted">
          {hint}
        </p>
      )}
      <div className="mt-2.5">{children}</div>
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
