export function StyledInput({ error, ...props }: any) {
  return (
    <input
      {...props}
      className={`w-full h-11 px-3.5 rounded-lg border text-sm text-slate-800 bg-white outline-none transition-all
        placeholder:text-slate-300
        focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500
        ${error ? "border-rose-300 bg-rose-50/30 focus:ring-rose-500/20 focus:border-rose-400" : "border-slate-200 hover:border-slate-300"}
      `}
    />
  );
}
