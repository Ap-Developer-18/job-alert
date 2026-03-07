import { Separator } from "../ui/separator";

const SectionHeader = ({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: any;
  title: string;
  subtitle?: string;
}) => {
  return (
    <div>
      <div className="flex items-start gap-3 border-slate-100">
        <div className="w-9 h-9 rounded-lg bg-teal-50 flex items-center justify-center shrink mt-0.5">
          <Icon className="w-4 h-4 text-teal-600" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-800 tracking-tight">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>
      <Separator className={"mb-4 mt-3"} />
    </div>
  );
};

export default SectionHeader;
