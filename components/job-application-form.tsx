"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

// ─── Zod Schema ────────────────────────────────────────────────────────────────
const jobApplicationSchema = z.object({
  fullName: z
    .string()
    .min(3, "Full name must be at least 3 characters")
    .max(60, "Full name must be under 60 characters")
    .regex(/^[a-zA-Z\s]+$/, "Name should only contain letters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  phone: z
    .string()
    .length(10, "Phone number must be exactly 10 digits")
    .regex(/^[6-9]\d{9}$/, "Enter a valid Indian mobile number"),
  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required")
    .refine((dob) => {
      const age = new Date().getFullYear() - new Date(dob).getFullYear();
      return age >= 17 && age <= 25;
    }, "Age must be between 17 and 25 years"),
  gender: z.enum(["male", "female", "other"], {
    required_error: "Please select your gender",
  }),
  positionApplied: z.string().min(1, "Please select the position"),
  twelfthBoard: z.string().min(1, "Board name is required"),
  twelfthSchool: z.string().min(3, "School/College name is required"),
  twelfthPassingYear: z.string().min(1, "Passing year is required"),
  twelfthStream: z.enum(["science", "commerce", "arts", "other"], {
    required_error: "Please select your stream",
  }),
  twelfthPercentage: z.string().refine((val) => {
    const n = parseFloat(val);
    return !isNaN(n) && n >= 33 && n <= 100;
  }, "Percentage must be between 33 and 100"),
  twelfthRollNumber: z.string().min(3, "Roll number is required"),
  address: z.string().min(10, "Address must be at least 10 characters"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(1, "Please select your state"),
  pincode: z
    .string()
    .length(6, "Pincode must be 6 digits")
    .regex(/^\d{6}$/, "Pincode must be numeric"),
  marksheetFile: z
    .any()
    .refine((f) => f && f.length > 0, "12th Marksheet is required")
    .refine(
      (f) =>
        f &&
        f[0] &&
        ["application/pdf", "image/jpeg", "image/png"].includes(f[0].type),
      "Only PDF, JPG or PNG allowed",
    )
    .refine(
      (f) => f && f[0] && f[0].size <= 2 * 1024 * 1024,
      "File must be under 2MB",
    ),
  photo: z
    .any()
    .refine((f) => f && f.length > 0, "Passport photo is required")
    .refine(
      (f) => f && f[0] && ["image/jpeg", "image/png"].includes(f[0].type),
      "Only JPG or PNG allowed",
    )
    .refine(
      (f) => f && f[0] && f[0].size <= 500 * 1024,
      "Photo must be under 500KB",
    ),
  declaration: z
    .boolean()
    .refine((v) => v === true, "You must accept the declaration"),
});

type FormValues = z.infer<typeof jobApplicationSchema>;

const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

const steps = ["Personal Info", "Academic Details", "Address", "Documents"];

const stepFields: (keyof FormValues)[][] = [
  ["fullName", "email", "phone", "dateOfBirth", "gender", "positionApplied"],
  [
    "twelfthBoard",
    "twelfthSchool",
    "twelfthPassingYear",
    "twelfthStream",
    "twelfthPercentage",
    "twelfthRollNumber",
  ],
  ["address", "city", "state", "pincode"],
  ["marksheetFile", "photo", "declaration"],
];

export default function JobApplicationForm() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [marksheetName, setMarksheetName] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(jobApplicationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      dateOfBirth: "",
      gender: undefined,
      positionApplied: "",
      twelfthBoard: "",
      twelfthSchool: "",
      twelfthPassingYear: "",
      twelfthStream: undefined,
      twelfthPercentage: "",
      twelfthRollNumber: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      marksheetFile: undefined,
      photo: undefined,
      declaration: false,
    },
    mode: "onChange",
  });

  const nextStep = async () => {
    const valid = await form.trigger(stepFields[step]);
    if (valid) setStep((s) => Math.min(s + 1, 3));
  };

  const onSubmit = (data: FormValues) => {
    console.log("Submitted:", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-100 p-4"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        <Card className="w-full max-w-md text-center shadow-2xl">
          <CardContent className="pt-10 pb-10 px-8">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-10 h-10 text-emerald-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Application Submitted!
            </h2>
            <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
              Your application has been received. We will review your 12th
              marksheet and contact you within 5–7 working days.
            </p>
            <span className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-xs font-semibold">
              Application ID:{" "}
              {Math.random().toString(36).substring(2, 10).toUpperCase()}
            </span>
            <Button
              className="mt-8 w-full"
              onClick={() => {
                setSubmitted(false);
                form.reset();
                setStep(0);
              }}
            >
              Submit Another Application
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-10 px-4"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs font-semibold mb-3">
            ✓ FRESHERS WELCOME
          </span>
          <h1 className="text-3xl font-extrabold text-foreground tracking-tight">
            Job Application Form
          </h1>
          <p className="text-muted-foreground mt-1.5 text-sm">
            For 12th Pass Candidates · Fill all details carefully
          </p>
        </div>

        {/* Step Progress */}
        <div className="flex items-center justify-between mb-8 px-2">
          {steps.map((label, i) => (
            <div key={i} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-1">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                    i < step
                      ? "bg-blue-600 text-white"
                      : i === step
                        ? "bg-white border-2 border-blue-600 text-blue-600 shadow-lg"
                        : "bg-gray-100 text-gray-400 border border-gray-200"
                  }`}
                >
                  {i < step ? "✓" : i + 1}
                </div>
                <span
                  className={`text-[10px] font-medium hidden sm:block ${i === step ? "text-blue-600" : "text-gray-400"}`}
                >
                  {label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`h-0.5 flex-1 mx-2 mt-[-14px] transition-all ${i < step ? "bg-blue-600" : "bg-gray-200"}`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Card */}
        <Card className="shadow-xl">
          <CardHeader className="pb-4 border-b">
            <CardTitle className="text-lg">{steps[step]}</CardTitle>
            <CardDescription className="text-xs">
              Step {step + 1} of {steps.length}
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-5"
              >
                {/* ── STEP 0: Personal Info ── */}
                {step === 0 && (
                  <div className="space-y-5">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            Full Name{" "}
                            <span className="text-destructive">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g. Rahul Kumar Sharma"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Email Address{" "}
                              <span className="text-destructive">*</span>
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="rahul@example.com"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Mobile Number{" "}
                              <span className="text-destructive">*</span>
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="9876543210"
                                maxLength={10}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="dateOfBirth"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Date of Birth{" "}
                              <span className="text-destructive">*</span>
                            </FormLabel>
                            <FormControl>
                              <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="gender"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Gender <span className="text-destructive">*</span>
                            </FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select gender" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="male">Male</SelectItem>
                                <SelectItem value="female">Female</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="positionApplied"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            Position Applied For{" "}
                            <span className="text-destructive">*</span>
                          </FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a position" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="data_entry">
                                Data Entry Operator
                              </SelectItem>
                              <SelectItem value="office_assistant">
                                Office Assistant
                              </SelectItem>
                              <SelectItem value="field_executive">
                                Field Executive
                              </SelectItem>
                              <SelectItem value="customer_support">
                                Customer Support
                              </SelectItem>
                              <SelectItem value="sales_executive">
                                Sales Executive
                              </SelectItem>
                              <SelectItem value="store_assistant">
                                Store Assistant
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {/* ── STEP 1: Academic Details ── */}
                {step === 1 && (
                  <div className="space-y-5">
                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 text-xs text-blue-700">
                      ℹ️ Enter your Class 12th details exactly as on your
                      marksheet.
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="twelfthBoard"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Board Name{" "}
                              <span className="text-destructive">*</span>
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="e.g. CBSE / HBSE / UP Board"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="twelfthStream"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Stream <span className="text-destructive">*</span>
                            </FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select stream" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="science">
                                  Science (PCM/PCB)
                                </SelectItem>
                                <SelectItem value="commerce">
                                  Commerce
                                </SelectItem>
                                <SelectItem value="arts">
                                  Arts / Humanities
                                </SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="twelfthSchool"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            School / College Name{" "}
                            <span className="text-destructive">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g. Govt. Sr. Sec. School, Rohtak"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <FormField
                        control={form.control}
                        name="twelfthPassingYear"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Passing Year{" "}
                              <span className="text-destructive">*</span>
                            </FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Year" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {[
                                  2025, 2024, 2023, 2022, 2021, 2020, 2019,
                                  2018,
                                ].map((y) => (
                                  <SelectItem key={y} value={String(y)}>
                                    {y}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="twelfthPercentage"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Percentage (%){" "}
                              <span className="text-destructive">*</span>
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. 75.5" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="twelfthRollNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Roll Number{" "}
                              <span className="text-destructive">*</span>
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. 1234567" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                )}

                {/* ── STEP 2: Address ── */}
                {step === 2 && (
                  <div className="space-y-5">
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            Full Address{" "}
                            <span className="text-destructive">*</span>
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="House No., Street, Mohalla / Colony..."
                              className="resize-none min-h-[90px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              City / District{" "}
                              <span className="text-destructive">*</span>
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. Rohtak" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="pincode"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              PIN Code{" "}
                              <span className="text-destructive">*</span>
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="e.g. 124001"
                                maxLength={6}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="state"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            State <span className="text-destructive">*</span>
                          </FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select your state" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="max-h-60">
                              {indianStates.map((s) => (
                                <SelectItem key={s} value={s}>
                                  {s}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {/* ── STEP 3: Documents ── */}
                {step === 3 && (
                  <div className="space-y-6">
                    {/* Marksheet Upload */}
                    <Controller
                      control={form.control}
                      name="marksheetFile"
                      render={({
                        field: { onChange, ...rest },
                        fieldState,
                      }) => (
                        <FormItem>
                          <FormLabel>
                            12th Marksheet{" "}
                            <span className="text-destructive">*</span>
                          </FormLabel>
                          <FormControl>
                            <label
                              className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
                                fieldState.error
                                  ? "border-destructive bg-red-50"
                                  : marksheetName
                                    ? "border-blue-400 bg-blue-50"
                                    : "border-border bg-muted hover:border-blue-400 hover:bg-blue-50"
                              }`}
                            >
                              <div className="flex flex-col items-center gap-1.5">
                                {marksheetName ? (
                                  <>
                                    <span className="text-xl">✅</span>
                                    <span className="text-xs font-medium text-blue-700 truncate max-w-xs px-4">
                                      {marksheetName}
                                    </span>
                                    <span className="text-[10px] text-blue-400">
                                      Click to change
                                    </span>
                                  </>
                                ) : (
                                  <>
                                    <span className="text-2xl">📄</span>
                                    <span className="text-xs font-medium text-muted-foreground">
                                      Upload Marksheet
                                    </span>
                                    <span className="text-[10px] text-muted-foreground">
                                      PDF, JPG or PNG · Max 2MB
                                    </span>
                                  </>
                                )}
                              </div>
                              <input
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                className="hidden"
                                onChange={(e) => {
                                  onChange(e.target.files);
                                  setMarksheetName(
                                    e.target.files?.[0]?.name || "",
                                  );
                                }}
                                {...rest}
                              />
                            </label>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Photo Upload */}
                    <Controller
                      control={form.control}
                      name="photo"
                      render={({
                        field: { onChange, ...rest },
                        fieldState,
                      }) => (
                        <FormItem>
                          <FormLabel>
                            Passport Size Photo{" "}
                            <span className="text-destructive">*</span>
                          </FormLabel>
                          <FormControl>
                            <label
                              className={`flex items-center gap-4 w-full p-4 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
                                fieldState.error
                                  ? "border-destructive bg-red-50"
                                  : photoPreview
                                    ? "border-blue-400 bg-blue-50"
                                    : "border-border bg-muted hover:border-blue-400 hover:bg-blue-50"
                              }`}
                            >
                              {photoPreview ? (
                                <img
                                  src={photoPreview}
                                  alt="Preview"
                                  className="w-16 h-16 rounded-lg object-cover border-2 border-white shadow"
                                />
                              ) : (
                                <div className="w-16 h-16 rounded-lg bg-background border border-border flex items-center justify-center text-2xl">
                                  👤
                                </div>
                              )}
                              <div>
                                <p className="text-xs font-semibold text-foreground">
                                  {photoName || "Upload Passport Photo"}
                                </p>
                                <p className="text-[10px] text-muted-foreground mt-0.5">
                                  JPG or PNG · Max 500KB · White background
                                  preferred
                                </p>
                                {photoPreview && (
                                  <p className="text-[10px] text-blue-500 mt-1">
                                    Click to change
                                  </p>
                                )}
                              </div>
                              <input
                                type="file"
                                accept=".jpg,.jpeg,.png"
                                className="hidden"
                                onChange={(e) => {
                                  onChange(e.target.files);
                                  setPhotoName(e.target.files?.[0]?.name || "");
                                  if (e.target.files?.[0]) {
                                    const reader = new FileReader();
                                    reader.onload = (ev) =>
                                      setPhotoPreview(
                                        ev.target?.result as string,
                                      );
                                    reader.readAsDataURL(e.target.files[0]);
                                  }
                                }}
                                {...rest}
                              />
                            </label>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Separator />

                    {/* Declaration */}
                    <Controller
                      control={form.control}
                      name="declaration"
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <div
                            className={`p-4 rounded-xl border ${fieldState.error ? "border-destructive bg-red-50" : "border-border bg-muted"}`}
                          >
                            <div className="flex gap-3 items-start">
                              <input
                                id="declaration"
                                type="checkbox"
                                checked={field.value}
                                onChange={(e) =>
                                  field.onChange(e.target.checked)
                                }
                                className="mt-0.5 w-4 h-4 cursor-pointer accent-blue-600"
                              />
                              <label
                                htmlFor="declaration"
                                className="text-xs text-muted-foreground cursor-pointer leading-relaxed"
                              >
                                I hereby declare that all information furnished
                                above is true, complete, and correct to the best
                                of my knowledge. I understand that any false
                                information may result in rejection of my
                                application.
                              </label>
                            </div>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {/* Navigation */}
                <div className="flex justify-between pt-4 border-t border-border">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep((s) => Math.max(s - 1, 0))}
                    disabled={step === 0}
                  >
                    ← Previous
                  </Button>
                  {step < 3 ? (
                    <Button type="button" onClick={nextStep}>
                      Next Step →
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white"
                    >
                      Submit Application ✓
                    </Button>
                  )}
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground mt-5">
          Fields marked <span className="text-destructive">*</span> are
          mandatory · All documents are kept confidential
        </p>
      </div>
    </div>
  );
}
