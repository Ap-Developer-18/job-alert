"use client";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, ChevronRight } from "lucide-react";
import { Application } from "@/types/applications";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const columns: ColumnDef<Application>[] = [
  {
    accessorKey: "fullName",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Name <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => (
      <span className="font-medium text-foreground">
        {row.getValue("fullName")}
      </span>
    ),
  },
  {
    accessorKey: "email",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Email <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: "phone",
    header: "Phone",
    cell: ({ row }) => <span>+91 {row.getValue("phone")}</span>,
  },
  {
    accessorKey: "higherQualification",
    header: "Qualification",
  },
  {
    accessorKey: "pinCode",
    header: "Pin Code",
  },
  {
    accessorKey: "address",
    header: "Address",
    cell: ({ row }) => (
      <span className="max-w-40 truncate block">{row.getValue("address")}</span>
    ),
  },
  {
    accessorKey: "resume",
    header: "Resume",
    cell: ({ row }) => {
      const resume = row.original.resume;
      return resume?.asset?.url ? (
        <a
          href={resume.asset.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline underline-offset-2 text-xs hover:text-primary/80"
        >
          View
        </a>
      ) : (
        <span className="text-muted-foreground text-xs">—</span>
      );
    },
  },
  {
    accessorKey: "city",
    header: "City",
  },
  {
    accessorKey: "state",
    header: "State",
  },
  {
    accessorKey: "paymentStatus",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("paymentStatus") as string;
      const color =
        status === "pending"
          ? "text-yellow-600 bg-yellow-100"
          : status === "approved"
            ? "text-green-600 bg-green-100"
            : "text-blue-600 bg-blue-100";
      return (
        <span className={`${color} px-2 py-1 rounded-full text-xs font-medium`}>
          {status || "null"}
        </span>
      );
    },
  },

  {
    accessorKey: "submittedAt",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Submitted <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const date = row.getValue("submittedAt") as string;
      return date
        ? new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
        : "—";
    },
  },
  {
    accessorKey: "details",
    header: "Details",
    cell: ({ row }) => {
      const application = row.original;
      return (
        <Link
          className="flex items-center gap-1 text-blue-700 font-semibold text-sm"
          href={{
            pathname: `/admin/applications/${application._id}`,
            query: {
              data: JSON.stringify(application),
            },
          }}
        >
          view <ChevronRight size={18} />
        </Link>
      );
    },
  },
];
