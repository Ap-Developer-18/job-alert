"use client";

import React from "react";
import { ImageIcon, CheckCircle2, X } from "lucide-react";
import Field from "../job-details/field";

const ShowUpload = ({
  fileError,
  preview,
  screenshot,
  fileRef,
  setScreenshot,
  setPreview,
  onDrop,
  handleFile,
}: {
  fileError: string;
  preview: string | null;
  screenshot: File | null;
  fileRef: React.RefObject<HTMLInputElement | null>;
  setScreenshot: (f: File | null) => void;
  setPreview: (p: string | null) => void;
  onDrop: (e: React.DragEvent) => void;
  handleFile: (f: File) => void;
}) => {
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-3 duration-500">
      <div className="flex items-center gap-2 p-3 bg-teal-50 border border-teal-100 rounded-xl">
        <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
        <p className="text-[11px] text-teal-700 font-medium">
          If your Payment done Please submit your screenshot below.
        </p>
      </div>

      <Field label="Payment Screenshot" error={fileError}>
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={onDrop}
          onClick={() => fileRef.current?.click()}
          className={`relative flex flex-col items-center justify-center gap-2 p-5 rounded-xl border-2 border-dashed cursor-pointer transition-all
                    ${
                      preview
                        ? "border-teal-300 bg-teal-50"
                        : "border-slate-200 bg-slate-50 hover:border-teal-300 hover:bg-teal-50/30"
                    }`}
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />
          {preview ? (
            <>
              <img
                src={preview}
                alt="preview"
                className="max-h-28 rounded-lg object-contain shadow-sm"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setScreenshot(null);
                  setPreview(null);
                }}
                className="absolute top-2 right-2 p-1 bg-white rounded-full shadow border border-slate-100 text-slate-400 hover:text-rose-500 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              <p className="text-[11px] text-teal-600 font-medium">
                {screenshot?.name}
              </p>
            </>
          ) : (
            <>
              <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                <ImageIcon className="w-5 h-5 text-slate-400" />
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold text-slate-600">
                  Drop screenshot here or{" "}
                  <span className="text-teal-600 underline underline-offset-2">
                    browse
                  </span>
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  PNG, JPG up to 5MB
                </p>
              </div>
            </>
          )}
        </div>
      </Field>
    </div>
  );
};

export default ShowUpload;
