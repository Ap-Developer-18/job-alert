import { Building2 } from "lucide-react";

export const Header = () => {
  return (
    <div className="max-w-2xl mx-auto mb-8">
      <div className="flex items-center gap-3 mb-1">
        <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center">
          <Building2 className="w-4 h-4 text-white" />
        </div>
        <span className="text-xs font-semibold text-teal-700 uppercase tracking-widest">
          Official Application Portal
        </span>
      </div>
      <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
        Job Application Form
      </h1>
      <p className="text-sm text-slate-500 mt-1">
        Fill in all required fields carefully. Your information is encrypted and
        handled securely.
      </p>
    </div>
  );
};
