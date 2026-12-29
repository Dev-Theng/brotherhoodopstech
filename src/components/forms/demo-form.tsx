"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Input, NativeSelect, Textarea } from "@/components/ui/field";
import { demoSchema, timeSlots, todayInCambodia, type DemoValues } from "@/lib/validation";
import { Field, SolutionOptions, SubmitRow, Success, useSubmission } from "./form-kit";

export function DemoForm({ defaultSolution = "" }: { defaultSolution?: string }) {
  const t = useTranslations("forms");
  const { send, done, error, trap, reset } = useSubmission("/api/demo", t("successDemo"));
  const [minDate] = useState(() => todayInCambodia());
  const form = useForm<DemoValues>({
    resolver: zodResolver(demoSchema),
    defaultValues: { fullName: "", companyName: "", phone: "", telegram: "", email: "", solution: defaultSolution, date: "", time: "" as DemoValues["time"], requirements: "" },
  });
  const { register, handleSubmit, formState: { errors, isSubmitting } } = form;

  if (done) return <Success message={t("successDemo")} onReset={reset} />;

  return (
    <form noValidate onSubmit={handleSubmit(async (values) => { if (await send(values)) form.reset(); })} className="grid gap-4 sm:grid-cols-2">
      {trap}
      <Field label={t("fullName")} error={errors.fullName?.message}>{(p) => <Input autoComplete="name" {...p} {...register("fullName")} />}</Field>
      <Field label={t("companyName")} optional error={errors.companyName?.message}>{(p) => <Input autoComplete="organization" {...p} {...register("companyName")} />}</Field>
      <Field label={t("phone")} error={errors.phone?.message}>{(p) => <Input type="tel" autoComplete="tel" {...p} {...register("phone")} />}</Field>
      <Field label={t("telegram")} optional error={errors.telegram?.message}>{(p) => <Input placeholder="@username" {...p} {...register("telegram")} />}</Field>
      <Field label={t("email")} error={errors.email?.message}>{(p) => <Input type="email" autoComplete="email" {...p} {...register("email")} />}</Field>
      <Field label={t("selectSolution")} error={errors.solution?.message}>{(p) => <NativeSelect {...p} {...register("solution")}><SolutionOptions /></NativeSelect>}</Field>
      <Field label={t("date")} error={errors.date?.message}>{(p) => <Input type="date" min={minDate} suppressHydrationWarning {...p} {...register("date")} />}</Field>
      <Field label={t("time")} error={errors.time?.message}>
        {(p) => (
          <NativeSelect {...p} {...register("time")}>
            <option value="">{t("choose")}</option>
            {timeSlots.map((s) => <option key={s} value={s}>{s}</option>)}
          </NativeSelect>
        )}
      </Field>
      <Field label={t("requirements")} optional error={errors.requirements?.message} className="sm:col-span-2">{(p) => <Textarea {...p} {...register("requirements")} />}</Field>
      <SubmitRow pending={isSubmitting} label={t("submitDemo")} error={error} />
    </form>
  );
}
