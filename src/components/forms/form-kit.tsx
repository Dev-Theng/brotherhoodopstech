"use client";

import { CircleCheck, LoaderCircle, TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { solutions } from "@/data/solutions";
import { cn } from "@/lib/utils";

export function Field({
  label, error, optional, className, children,
}: {
  label: string; error?: string; optional?: boolean; className?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string; "aria-required": boolean }) => ReactNode;
}) {
  const t = useTranslations("forms");
  const id = useId();
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
        {optional ? <span className="font-normal text-muted"> ({t("optional")})</span> : <span aria-hidden className="text-red-500"> *</span>}
      </label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": error ? `${id}-error` : undefined, "aria-required": !optional })}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600 dark:text-red-400">{t(`errors.${error}`)}</p>}
    </div>
  );
}

export function SolutionOptions() {
  const t = useTranslations("solutions.items");
  const forms = useTranslations("forms");
  return (
    <>
      <option value="">{forms("choose")}</option>
      {solutions.map((s) => <option key={s.slug} value={s.slug}>{t(`${s.key}.name`)}</option>)}
      <option value="other">{forms("other")}</option>
    </>
  );
}

/** Honeypot, timing, request and result state shared by both forms. */
export function useSubmission(endpoint: string, successMessage: string) {
  const t = useTranslations("forms");
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mountedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);

  useEffect(() => {
    mountedAt.current = Date.now();
  }, [done]);

  async function send(values: object) {
    setError(null);
    let code = "network";
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot.current?.value ?? "", elapsed: Date.now() - mountedAt.current }),
      });
      const json = (await res.json()) as { ok: boolean; code?: string };
      if (json.ok) {
        setDone(true);
        toast.success(successMessage);
        return true;
      }
      code = json.code ?? "delivery";
    } catch {
      // network failure: keep the default code
    }
    setError(code);
    toast.error(t(`errors.${code}`));
    return false;
  }

  const trap = (
    <div aria-hidden className="absolute -left-[9999px]">
      <label>Website<input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );

  return { send, done, error, trap, reset: () => setDone(false) };
}

export function SubmitRow({ pending, label, error }: { pending: boolean; label: string; error: string | null }) {
  const t = useTranslations("forms");
  return (
    <div className="space-y-3 sm:col-span-2">
      {error && (
        <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm">
          <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-red-500" />
          {t(`errors.${error}`)}
        </p>
      )}
      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending && <LoaderCircle aria-hidden className="animate-spin" />}
        {pending ? t("sending") : label}
      </Button>
      <p className="text-center text-xs text-muted">{t("privacy")}</p>
    </div>
  );
}

export function Success({ message, onReset }: { message: string; onReset: () => void }) {
  const t = useTranslations("forms");
  return (
    <div role="status" className="py-10 text-center">
      <CircleCheck aria-hidden className="mx-auto size-14 text-emerald-500" />
      <p className="mt-4 text-2xl font-bold">{t("successTitle")}</p>
      <p className="mx-auto mt-2 max-w-sm text-muted">{message}</p>
      <Button variant="outline" className="mt-6" onClick={onReset}>{t("another")}</Button>
    </div>
  );
}
