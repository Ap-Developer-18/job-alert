import { FileText, Upload, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";

export function FileUploader({
  onChange,
  error,
}: {
  onChange: (files: FileList | null) => void;
  error?: string;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (f: File | null) => {
      setFile(f);
      if (f) {
        const dt = new DataTransfer();
        dt.items.add(f);
        onChange(dt.files);
      } else {
        onChange(null);
      }
    },
    [onChange],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      const f = e.dataTransfer.files?.[0];
      if (f) handleFile(f);
    },
    [handleFile],
  );

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  if (file) {
    return (
      <div
        className={`rounded-xl border p-4 flex items-center gap-4 transition-all
        ${error ? "border-rose-200 bg-rose-50/40" : "border-teal-200 bg-teal-50/40"}`}
      >
        <div className="w-10 h-10 rounded-lg bg-white border border-slate-100 flex items-center justify-center shrink shadow-sm">
          <FileText className="w-5 h-5 text-teal-600" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-700 truncate">
            {file.name}
          </p>
          <p className="text-xs text-slate-400 mt-0.5">
            {formatSize(file.size)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => handleFile(null)}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragActive(true);
      }}
      onDragLeave={() => setDragActive(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={`relative rounded-xl border-2 border-dashed p-8 text-center cursor-pointer transition-all select-none
        ${dragActive ? "border-teal-400 bg-teal-50/60 scale-[1.01]" : ""}
        ${error ? "border-rose-200 bg-rose-50/20 hover:border-rose-300" : "border-slate-200 bg-slate-50/50 hover:border-teal-300 hover:bg-teal-50/20"}
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
      />
      <div
        className={`w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center transition-colors
        ${dragActive ? "bg-teal-100" : "bg-white border border-slate-100 shadow-sm"}`}
      >
        <Upload
          className={`w-5 h-5 transition-colors ${dragActive ? "text-teal-600" : "text-slate-400"}`}
        />
      </div>
      <p className="text-sm font-medium text-slate-600">
        {dragActive ? "Drop your file here" : "Click to upload or drag & drop"}
      </p>
      <p className="text-xs text-slate-400 mt-1">
        PDF, DOC, DOCX, JPG, PNG · Max 5 MB
      </p>
    </div>
  );
}
