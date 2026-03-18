import { AlertCircle } from "lucide-react";

const Field = ({
  label,
  error,
  children,
  required,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  required?: boolean;
}) => {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-slate-500 capitalize tracking-wide">
        {label}
        {required && <span className="text-rose-400 ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <div className="flex items-center gap-1.5 mt-0.5">
          <AlertCircle className="w-3.5 h-3.5 text-rose-500 shrink" />
          <p className="text-xs text-rose-500">{error}</p>
        </div>
      )}
    </div>
  );
};

export default Field;
