import { Check } from "lucide-react";

export function SuccessScreen({ onReset }: { onReset: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-sm text-center">
        <div className="w-20 h-20 bg-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-teal-500/20">
          <Check className="text-white w-10 h-10" strokeWidth={2.5} />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
          Application Submitted
        </h2>
        <p className="text-slate-500 mt-2 text-sm leading-relaxed max-w-xs mx-auto">
          Thank you for applying. Our team will review your application and
          contact you within 3–5 business days.
        </p>

        <div className="mt-6 p-4 rounded-xl bg-white border border-slate-100 text-left space-y-2">
          {[
            "Application received & logged",
            "Document verification in progress",
            "Interview scheduling (if shortlisted)",
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-3">
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center shrink ${i === 0 ? "bg-teal-500" : "bg-slate-100"}`}
              >
                {i === 0 ? (
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                ) : (
                  <span className="text-xs text-slate-400 font-medium">
                    {i + 1}
                  </span>
                )}
              </div>
              <p
                className={`text-xs ${i === 0 ? "text-slate-700 font-medium" : "text-slate-400"}`}
              >
                {step}
              </p>
            </div>
          ))}
        </div>

        <button
          onClick={onReset}
          className="mt-6 w-full h-11 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
        >
          Submit Another Application
        </button>
      </div>
    </div>
  );
}
