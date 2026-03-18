import { defineField, defineType } from "sanity";

export const jobApplicationSchema = defineType({
  name: "jobApplication",
  title: "Job Application",
  type: "document",
  fields: [
    defineField({
      name: "fullName",
      title: "Full Legal Name",
      type: "string",
      validation: (Rule) => Rule.required().min(3),
    }),
    defineField({
      name: "email",
      title: "Email Address",
      type: "string",
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: "phone",
      title: "Mobile Number",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "pinCode",
      title: "Pin Code",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "higherQualification",
      title: "Higher Qualification",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "address",
      title: "Address",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().min(10),
    }),
    defineField({
      name: "city",
      title: "City",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "state",
      title: "State",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "resume",
      title: "Resume / CV",
      type: "file",
      options: {
        accept: ".pdf,.doc,.docx,.jpg,.jpeg,.png",
      },
    }),
    defineField({
      name: "declaration",
      title: "Declaration Accepted",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "submittedAt",
      title: "Submitted At",
      type: "datetime",
      readOnly: true,
    }),
    {
      name: "paymentStatus",
      title: "Payment Status",
      type: "string",
      options: {
        list: [
          { title: "Pending", value: "pending" },
          { title: "Submitted", value: "payment_submitted" },
          { title: "Approved", value: "approved" },
          { title: "Rejected", value: "rejected" },
        ],
      },
      initialValue: "pending",
    },
    {
      name: "paymentScreenshot",
      title: "Payment Screenshot",
      type: "image",
    },
    {
      name: "paymentSubmittedAt",
      title: "Payment Submitted At",
      type: "datetime",
    },
    {
      name: "status",
      title: "Application Status",
      type: "string",
      options: {
        list: [
          { title: "Pending", value: "pending" },
          { title: "Approved", value: "approved" },
          { title: "Successful", value: "successful" },
        ],
      },
      initialValue: "pending",
    },
  ],
  preview: {
    select: {
      title: "fullName",
      subtitle: "email",
    },
  },
});
