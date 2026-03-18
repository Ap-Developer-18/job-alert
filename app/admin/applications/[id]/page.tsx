"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  FileText,
  Calendar,
  CheckCircle2,
  Clock,
  Trophy,
  ExternalLink,
  Copy,
  AlertCircle,
  ImageIcon,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Download from "yet-another-react-lightbox/plugins/download";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useParams, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { StatusType } from "@/types/applications";

const STATUS_CONFIG: Record<StatusType, any> = {
  pending: {
    label: "Pending",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    icon: <Clock className="w-4 h-4" />,
  },
  payment_submitted: {
    label: "Payment Submitted",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    icon: <CheckCircle2 className="w-4 h-4" />,
  },
  approved: {
    label: "Approved",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    icon: <Trophy className="w-4 h-4" />,
  },
  successful: {
    label: "Successful",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    icon: <Trophy className="w-4 h-4" />,
  },
};

function StatusBadge({ status }: { status: StatusType }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${cfg.color} ${cfg.bg} ${cfg.border}`}
    >
      {cfg.icon}
      {cfg.label}
    </span>
  );
}

function InfoRow({
  icon,
  label,
  value,
  copyable = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  copyable?: boolean;
}) {
  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    toast.success(`${label} copied!`);
  };

  return (
    <div className="group flex items-start gap-4 py-4 border-b border-slate-100 last:border-0">
      <div className="p-2.5 bg-slate-50 rounded-xl text-slate-400 group-hover:bg-primary/5 group-hover:text-primary transition-colors">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">
          {label}
        </p>
        <div className="flex items-center gap-2">
          <p className="text-sm text-slate-700 font-semibold truncate">
            {value || "—"}
          </p>
          {copyable && value && (
            <button
              onClick={handleCopy}
              className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-100 rounded transition-all"
            >
              <Copy className="w-3 h-3 text-slate-400" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ApplicationDetailPage() {
  const { id } = useParams();
  const searchParams = useSearchParams();

  const rawData = searchParams.get("data");
  const application = React.useMemo(
    () => (rawData ? JSON.parse(rawData) : null),
    [rawData],
  );

  const [status, setStatus] = React.useState<StatusType>(
    application?.paymentStatus || "pending",
  );

  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    if (application?.paymentStatus) setStatus(application.paymentStatus);
  }, [application]);

  const handleStatusChange = async (newStatus: StatusType) => {
    if (newStatus === status) return;

    setSaving(true);
    const previousStatus = status;
    setStatus(newStatus);

    try {
      const res = await fetch(`/api/admin/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentStatus: newStatus }),
      });

      if (!res.ok) throw new Error("Failed to update");
      toast.success(`Status updated to ${newStatus}`);
    } catch (e) {
      setStatus(previousStatus);
      toast.error("Failed to update status. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (!application) {
    return (
      <div className="flex items-center justify-center h-screen text-slate-500">
        No application data found.
      </div>
    );
  }
  const [open, setOpen] = React.useState(false);
  const imageUrl = application.paymentScreenshot?.asset?.url;

  return (
    <div className="min-h-screen bg-[#fcfdfe] pb-20">
      <nav className="sticky top-0 z-30 border-b border-slate-200 bg-white/70 backdrop-blur-xl py-3 px-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/admin">
            <Button
              variant="ghost"
              size="sm"
              className="text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to List
            </Button>
          </Link>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400 uppercase hidden md:inline">
              Update Status:
            </span>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <StatusBadge status={status} />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-48 rounded-xl p-1.5 shadow-xl border-slate-200"
              >
                {(Object.keys(STATUS_CONFIG) as StatusType[]).map((s) => (
                  <DropdownMenuItem
                    key={s}
                    onClick={() => handleStatusChange(s)}
                    className={`flex items-center gap-2 rounded-lg cursor-pointer px-3 py-2.5 text-sm font-semibold transition-colors ${
                      status === s ? "bg-slate-50" : "hover:bg-slate-50"
                    }`}
                  >
                    <span className={STATUS_CONFIG[s].color}>
                      {STATUS_CONFIG[s].icon}
                    </span>
                    {STATUS_CONFIG[s].label}
                    {status === s && (
                      <CheckCircle2 className="w-4 h-4 ml-auto text-primary" />
                    )}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 mt-8 space-y-6">
        <Card className="border-none bg-primary shadow-sm ring-1 ring-slate-200 overflow-hidden">
          <CardContent>
            <CardTitle className="text-2xl font-semibold text-white tracking-tight leading-none">
              {application.fullName}
            </CardTitle>
            <div className="flex flex-wrap sm:items-center sm:justify-center md:justify-start gap-3 mt-3">
              <span className="flex items-center gap-1.5 text-slate-50 text-sm">
                <Mail className="w-3.5 h-3.5" /> {application.email}
              </span>
              <span className="flex sm:items-center gap-1.5 text-slate-50 text-sm">
                <Calendar className="w-3.5 h-3.5" /> Applied on{" "}
                {new Date(application.submittedAt).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="flex mt-6 w-fit flex-col sm:items-center md:items-end gap-2">
              <StatusBadge status={status} />
              {saving && (
                <span className="text-[10px] text-indigo-400 animate-pulse font-bold uppercase">
                  Saving...
                </span>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader className="border-b border-slate-50 py-4">
                <CardTitle className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" /> Candidate Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                <InfoRow
                  icon={<User className="w-4 h-4" />}
                  label="Legal Name"
                  value={application.fullName}
                />
                <InfoRow
                  icon={<GraduationCap className="w-4 h-4" />}
                  label="Education"
                  value={application.higherQualification}
                />
                <InfoRow
                  icon={<Mail className="w-4 h-4" />}
                  label="Email Address"
                  value={application.email}
                  copyable
                />
                <InfoRow
                  icon={<Phone className="w-4 h-4" />}
                  label="Contact Number"
                  value={application.phone ? `+91 ${application.phone}` : "—"}
                />
              </CardContent>
            </Card>

            <Card className="border-slate-200 shadow-sm">
              <CardHeader className="border-b border-slate-50 py-4">
                <CardTitle className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" /> Residence Details
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                <div className="md:col-span-2">
                  <InfoRow
                    icon={<MapPin className="w-4 h-4" />}
                    label="Street Address"
                    value={application.address}
                  />
                </div>
                <InfoRow
                  icon={<MapPin className="w-4 h-4" />}
                  label="City"
                  value={application.city}
                />
                <InfoRow
                  icon={<MapPin className="w-4 h-4" />}
                  label="State/Region"
                  value={application.state}
                />
                <InfoRow
                  icon={<MapPin className="w-4 h-4" />}
                  label="Postal Code"
                  value={application.pinCode}
                />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-slate-200 shadow-sm overflow-hidden bg-slate-50/30">
              <CardHeader className="border-b border-slate-100 bg-white py-4">
                <CardTitle className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-indigo-500" />
                  Verification Assets
                </CardTitle>
              </CardHeader>

              <div className="p-4 space-y-4">
                {/* --- RESUME SECTION --- */}
                <div className="group relative">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">
                    Professional Document
                  </p>
                  {application.resume?.asset?.url ? (
                    <a
                      href={application.resume.asset.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-2xl hover:border-indigo-400 hover:shadow-md hover:shadow-indigo-500/5 transition-all duration-300"
                    >
                      <div className="shrink-0 w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-800 truncate">
                          Curriculum Vitae
                        </p>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                          PDF Document <ExternalLink className="w-3 h-3" />
                        </p>
                      </div>
                      <div className="px-3 py-1 bg-slate-50 rounded-lg text-[10px] font-bold text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                        VIEW
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 p-4 bg-slate-100/50 border border-dashed border-slate-200 rounded-2xl text-slate-400">
                      <div className="w-12 h-12 rounded-xl border border-slate-200 flex items-center justify-center opacity-50">
                        <FileText className="w-6 h-6" />
                      </div>
                      <p className="text-xs font-medium italic">
                        No Resume Uploaded
                      </p>
                    </div>
                  )}
                </div>

                <div className="group relative">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">
                    Payment Proof
                  </p>
                  {imageUrl ? (
                    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 transition-all hover:border-teal-400 hover:shadow-lg">
                      <div
                        className="relative aspect-square w-full overflow-hidden rounded-xl cursor-zoom-in group/img"
                        onClick={() => setOpen(true)}
                      >
                        <img
                          src={imageUrl}
                          alt="Payment Screenshot"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover/img:scale-100"
                        />
                        <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 text-white text-xs font-bold flex items-center gap-2">
                            <Sparkles className="w-3 h-3" /> Click to Expand
                          </div>
                        </div>
                      </div>

                      <div className="mt-2 px-2 pb-1 flex justify-between items-center">
                        <span className="text-[10px] font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded">
                          VERIFICATION IMAGE
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium italic">
                          Captured by Applicant
                        </span>
                      </div>

                      <Lightbox
                        open={open}
                        close={() => setOpen(false)}
                        slides={[{ src: imageUrl }]}
                        plugins={[Zoom, Download, Fullscreen]}
                      />
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center p-8 rounded-2xl bg-slate-100/50 border border-dashed border-slate-200 text-slate-400">
                      <div className="p-3 bg-white rounded-full shadow-sm mb-2 opacity-50">
                        <ImageIcon className="w-5 h-5" />
                      </div>
                      <p className="text-xs font-medium">
                        No Screenshot Provided
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* Helpful Tip Card */}
            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex gap-3">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
              <div>
                <p className="text-xs font-bold text-amber-900 uppercase tracking-tight">
                  Admin Note
                </p>
                <p className="text-xs text-amber-700/80 mt-0.5 leading-relaxed">
                  Verify the transaction ID in the screenshot matches your
                  records before approving the application.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
