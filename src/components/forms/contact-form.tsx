"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { Input, NativeSelect, Textarea } from "@/components/ui/field";
import { budgets, contactSchema, type ContactValues } from "@/lib/validation";
import { Field, SolutionOptions, SubmitRow, Success, useSubmission } from "./form-kit";

export function ContactForm({ defaultSolution = "" }: { defaultSolution?: string }) {
  const t = useTranslations("forms");
  const { send, done, error, trap, reset } = useSubmission("/api/contact", t("successContact"));
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { fullName: "", companyName: "", phone: "", email: "", telegram: "", solution: defaultSolution, budget: "undecided", message: "" },
  });
  const { register, handleSubmit, formState: { errors, isSubmitting } } = form;

  if (done) return <Success message={t("successContact")} onReset={reset} />;

  return (
    <form noValidate onSubmit={handleSubmit(async (values) => { if (await send(values)) form.reset(); })} className="grid gap-4 sm:grid-cols-2">
      {trap}
      <Field label={t("fullName")} error={errors.fullName?.message}>{(p) => <Input autoComplete="name" {...p} {...register("fullName")} />}</Field>
      <Field label={t("companyName")} optional error={errors.companyName?.message}>{(p) => <Input autoComplete="organization" {...p} {...register("companyName")} />}</Field>
      <Field label={t("phone")} error={errors.phone?.message}>{(p) => <Input type="tel" autoComplete="tel" {...p} {...register("phone")} />}</Field>
      <Field label={t("email")} error={errors.email?.message}>{(p) => <Input type="email" autoComplete="email" {...p} {...register("email")} />}</Field>
      <Field label={t("telegram")} optional error={errors.telegram?.message}>{(p) => <Input placeholder="@username" {...p} {...register("telegram")} />}</Field>
      <Field label={t("solution")} error={errors.solution?.message}>{(p) => <NativeSelect {...p} {...register("solution")}><SolutionOptions /></NativeSelect>}</Field>
      <Field label={t("budget")} error={errors.budget?.message} className="sm:col-span-2">
        {(p) => <NativeSelect {...p} {...register("budget")}>{budgets.map((b) => <option key={b} value={b}>{t(`budgets.${b}`)}</option>)}</NativeSelect>}
      </Field>
      <Field label={t("message")} error={errors.message?.message} className="sm:col-span-2">{(p) => <Textarea {...p} {...register("message")} />}</Field>
      <SubmitRow pending={isSubmitting} label={t("submit")} error={error} />
    </form>
  );
}
