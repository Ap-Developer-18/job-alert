"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { QrCode, Upload } from "lucide-react";
import Success from "./success";
import NoShowUpload from "./no-show-upload";
import ShowUpload from "./show-upload";

export function Payment({
  open,
  setOpen,
  applicationId,
}: {
  open: boolean;
  setOpen: (o: boolean) => void;
  applicationId: string | null;
}) {
  const TOTAL = 59;
  const [timeLeft, setTimeLeft] = useState(TOTAL);
  const [showUpload, setShowUpload] = useState(false);
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [done, setDone] = useState(false);
  const [fileError, setFileError] = useState("");
  const fileRef = useRef<HTMLInputElement | null>(null);
  console.log("id is", applicationId);

  const handleOpen = (o: boolean) => {
    setOpen(o);
    if (o) {
      setTimeLeft(TOTAL);
      setShowUpload(false);
      setScreenshot(null);
      setPreview(null);
      setDone(false);
      setFileError("");
    }
  };

  useEffect(() => {
    if (!open || showUpload || done) return;

    if (timeLeft <= 0) {
      setShowUpload(true);
      return;
    }

    const t = setInterval(() => {
      setTimeLeft((p) => p - 1);
    }, 1000);

    return () => clearInterval(t);
  }, [open, timeLeft, showUpload, done]);

  useEffect(() => {
    if (!open || showUpload) return;
    if (timeLeft <= 0) {
      setShowUpload(true);
      return;
    }
    const t = setTimeout(() => setTimeLeft((p) => p - 1), 1000);
    return () => clearTimeout(t);
  }, [open, timeLeft, showUpload]);

  const handleFile = (file: File) => {
    setFileError("");
    if (!file.type.startsWith("image/")) {
      setFileError("Only image files are allowed.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFileError("File must be under 5MB.");
      return;
    }
    setScreenshot(file);
    setPreview(URL.createObjectURL(file));
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }, []);

  const handleSubmit = async () => {
    if (!screenshot) {
      setFileError("Please upload your payment screenshot.");
      return;
    }
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("screenshot", screenshot);
      formData.append("applicationId", applicationId ?? "");

      const res = await fetch("/api/job-application/payment", {
        method: "POST",
        body: formData,
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.message ?? "Upload failed");
      }

      setDone(true);
    } catch (err) {
      setFileError(
        err instanceof Error ? err.message : "Something went wrong.",
      );
    } finally {
      setUploading(false);
    }
  };

  if (done) {
    return <Success open={open} setOpen={setOpen} handleOpen={handleOpen} />;
  }

  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      <DialogContent className="sm:max-w-sm gap-0 rounded-2xl border-0 shadow-2xl p-0 overflow-hidden">
        <div className="bg-primary px-6 pt-6 pb-4 text-white relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none" />
          <DialogHeader>
            <DialogTitle className="text-white text-lg font-bold tracking-tight flex items-center gap-2">
              <div className="p-1.5 bg-teal-500/20 rounded-lg">
                <QrCode className="w-4 h-4 text-teal-400" />
              </div>
              Complete Your Payment
            </DialogTitle>
            <DialogDescription className="text-white text-xs mt-1">
              Scan the QR code below using any UPI app to pay
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="px-4 py-4 space-y-4 bg-white">
          {!showUpload && <NoShowUpload timeLeft={timeLeft} TOTAL={TOTAL} />}

          {showUpload && (
            <ShowUpload
              fileError=""
              preview={preview}
              screenshot={screenshot}
              fileRef={fileRef}
              setScreenshot={setScreenshot}
              setPreview={setPreview}
              onDrop={onDrop}
              handleFile={handleFile}
            />
          )}
        </div>
        <div className="p-4 bg-white">
          <DialogFooter className="pt-0 border-0 bg-white flex-col gap-2">
            {showUpload ? (
              <div
                onClick={handleSubmit}
                className={`flex-1 sm:flex-none h-11 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white transition-all flex items-center justify-center gap-2
                ${
                  uploading || !screenshot
                    ? "bg-teal-400 cursor-not-allowed"
                    : "bg-teal-600 hover:bg-teal-700 shadow-sm shadow-teal-500/20"
                }`}
              >
                {uploading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    Submit Screenshot
                  </>
                )}
              </div>
            ) : (
              <p className="text-[10px] text-center text-slate-400 w-full">
                Upload option will appear once the countdown ends
              </p>
            )}
            <DialogClose
              className={
                "w-full h-10 px-6 rounded-xl text-sm font-medium text-slate-500 border border-slate-200 hover:bg-slate-50 transition-all"
              }
            >
              Cancel
            </DialogClose>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
