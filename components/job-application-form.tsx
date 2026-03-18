"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormField, FormItem } from "@/components/ui/form";
import { Check, FileText, AlertCircle, User, CheckCircle2 } from "lucide-react";
import SectionHeader from "./job-details/section-header";
import { FormValues, jobSchema } from "@/app/schema/job-portal";
import Field from "./job-details/field";
import { FileUploader } from "./job-details/file-uploader";
import { Header } from "./job-details/header";
import { Card, CardContent, CardFooter } from "./ui/card";
import { StyledInput } from "./job-details/styled-input";
import { Payment } from "./payments/payments";

export default function JobApplicationForm() {
  const [submitStatus, setSubmitStatus] = useState("");
  const [_errorMessage, setErrorMessage] = useState("");
  const [open, setOpen] = useState(false);
  const [applicationId, setApplicationId] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(jobSchema),
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      pinCode: "",
      city: "",
      state: "",
      status: "pending",
      higherQualification: "",
      declaration: false,
    },
  });

  const {
    formState: { errors, isSubmitting },
  } = form;

  const onSubmit = async (data: FormValues) => {
    setSubmitStatus("loading");
    setErrorMessage("");
    setOpen(true);

    try {
      const formData = new FormData();
      formData.append("fullName", data.fullName);
      formData.append("email", data.email);
      formData.append("phone", data.phone);
      formData.append("pinCode", data.pinCode);
      formData.append("higherQualification", data.higherQualification);
      formData.append("address", data.address);
      formData.append("city", data.city);
      formData.append("state", data.state);
      formData.append("declaration", String(data.declaration));
      formData.append("status", data.status || "pending");

      if (data.resume && data.resume[0]) {
        formData.append("resume", data.resume[0]);
      }

      const res = await fetch("/api/job-application", {
        method: "POST",
        body: formData,
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.message ?? "Submission failed");
      }

      setSubmitStatus("success");
      setOpen(true);
      setApplicationId(json.id);
      setOpen(true);
      form.reset();
    } catch (err: unknown) {
      setOpen(false);
      setSubmitStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong.",
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10 px-4">
      <Header />
      <Card className="max-w-3xl mx-auto rounded-xl">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
            <CardContent>
              <SectionHeader
                icon={User}
                title="Personal Information"
                subtitle="As per your official government ID"
              />
              <div className="space-y-5">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <Field
                      label="Full Legal Name"
                      error={errors.fullName?.message}
                      required
                    >
                      <StyledInput
                        {...field}
                        placeholder="e.g. Priya Sharma"
                        error={errors.fullName}
                      />
                    </Field>
                  )}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <Field
                        label="Email Address"
                        error={errors.email?.message}
                        required
                      >
                        <StyledInput
                          {...field}
                          type="email"
                          placeholder="name@example.com"
                          error={errors.email}
                        />
                      </Field>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <Field
                        label="Mobile Number"
                        error={errors.phone?.message}
                        required
                      >
                        <StyledInput
                          {...field}
                          type="tel"
                          placeholder="e.g. +91 98765 43210"
                          error={errors.phone}
                        />
                      </Field>
                    )}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="higherQualification"
                    render={({ field }) => (
                      <Field
                        label="Higher Qualifications"
                        error={errors.higherQualification?.message}
                        required
                      >
                        <StyledInput
                          {...field}
                          type="higherQualification"
                          placeholder="Enter your highest qualification"
                          error={errors.higherQualification}
                        />
                      </Field>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="pinCode"
                    render={({ field }) => (
                      <Field
                        label="Pin Code"
                        error={errors.pinCode?.message}
                        required
                      >
                        <StyledInput
                          {...field}
                          type="pinCode"
                          placeholder="e.g. 110001"
                          error={errors.pinCode}
                        />
                      </Field>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <Field
                      label="Address"
                      error={errors.address?.message}
                      required
                    >
                      <StyledInput
                        {...field}
                        type="address"
                        placeholder="Enter your full address"
                        error={errors.address}
                      />
                    </Field>
                  )}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <Field label="City" error={errors.city?.message} required>
                        <StyledInput
                          {...field}
                          type="city"
                          placeholder="Enter your city"
                          error={errors.city}
                        />
                      </Field>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="state"
                    render={({ field }) => (
                      <Field
                        label="State"
                        error={errors.state?.message}
                        required
                      >
                        <StyledInput
                          {...field}
                          type="state"
                          placeholder="Enter your state"
                          error={errors.state}
                        />
                      </Field>
                    )}
                  />
                </div>
              </div>
              <div className="mt-4">
                <SectionHeader
                  icon={FileText}
                  title="Documents & Declaration"
                  subtitle="Upload supporting documents (optional)"
                />
                <div className="space-y-6">
                  <FormField
                    control={form.control}
                    name="resume"
                    render={({ field }) => (
                      <Field label="Resume/CV">
                        <FileUploader onChange={field.onChange} />
                      </Field>
                    )}
                  />

                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
                    <p className="text-xs font-semibold text-amber-800 mb-1">
                      Before you submit
                    </p>
                    <p className="text-xs text-amber-700">
                      Ensure all information matches your official documents.
                      Incorrect details may lead to disqualification.
                    </p>
                  </div>

                  <FormField
                    control={form.control}
                    name="declaration"
                    render={({ field }) => (
                      <FormItem>
                        <label
                          className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all
                      ${errors.declaration ? "border-rose-200 bg-rose-50/30" : "border-slate-200 hover:border-teal-200 hover:bg-teal-50/20"}`}
                        >
                          <div className="relative mt-0.5 shrink">
                            <input
                              type="checkbox"
                              checked={field.value}
                              onChange={field.onChange}
                              className="sr-only"
                            />
                            <div
                              className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all
                          ${field.value ? "bg-teal-500 border-teal-500" : "bg-white border-slate-300"}`}
                            >
                              {field.value && (
                                <Check
                                  className="w-3 h-3 text-white"
                                  strokeWidth={3}
                                />
                              )}
                            </div>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-700">
                              I confirm the accuracy of this application
                            </p>
                            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                              I confirm that the information provided is
                              accurate and complete.
                            </p>
                          </div>
                        </label>
                        {errors.declaration && (
                          <div className="flex items-center gap-1.5 mt-2">
                            <AlertCircle className="w-3.5 h-3.5 text-rose-500 shrink" />
                            <p className="text-xs text-rose-500">
                              {errors.declaration.message}
                            </p>
                          </div>
                        )}
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="mt-6">
              <div className="bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
                <p className="text-xs text-slate-400 text-center sm:text-left text-wrap">
                  Fields marked are required. All data is handled per our
                  Privacy Policy.
                </p>
                <div className="grid w-full grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => form.reset()}
                    className="flex-1 sm:flex-none h-11 px-4 lg:px-6 rounded-xl border border-slate-200 text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-100 transition-all"
                  >
                    Clear Form
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`flex-1 sm:flex-none h-11 rounded-xl text-xs sm:text-sm font-semibold text-white transition-all flex items-center justify-center gap-2
                    ${
                      isSubmitting
                        ? "bg-teal-400 cursor-not-allowed"
                        : "bg-teal-600 hover:bg-teal-700 shadow-sm shadow-teal-500/20"
                    }`}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Application"}
                  </button>
                </div>
              </div>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {open && (
        <Payment open={open} setOpen={setOpen} applicationId={applicationId} />
      )}

      <p className="mt-6 text-center text-[10px] text-slate-300 uppercase tracking-[0.25em] font-medium">
        Secured by Rylix Secure Cloud · ISO 27001 · GDPR Compliant
      </p>
    </div>
  );
}
