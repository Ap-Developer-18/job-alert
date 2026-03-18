import { Building2, ShieldCheck } from "lucide-react";
import Image from "next/image";

export const Header = () => {
  return (
    <div className="w-full mb-6 flex justify-center">
      <div>
        <div className="flex items-center justify-center">
          <div className="inline-flex text-center border border-black/5 items-center gap-2 bg-teal-50 text-teal-700 px-2 py-1.5 rounded-full text-xs font-semibold tracking-wide mb-1">
            <Image
              src={"/main-logo.svg"}
              alt="logo png"
              height={24}
              width={24}
            />
            Official Career Portal
          </div>
        </div>
        <h1 className="text-2xl sm:text-4xl text-center font-bold text-slate-900 tracking-tight">
          Join our Kaushal Bharat Team
        </h1>
        <p className="mt-1 text-xs sm:text-base text-center text-slate-600 max-w-lg mx-auto">
          Help us build the future of technology. Your data is encrypted and
          handled with 100% privacy.
        </p>
      </div>
    </div>
  );
};
