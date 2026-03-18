import { Clock, Timer } from "lucide-react";
import Image from "next/image";
import React from "react";
import CountdownRing from "./countdown-ring";

const NoShowUpload = ({
  timeLeft,
  TOTAL,
}: {
  timeLeft: number;
  TOTAL: number;
}) => {
  return (
    <div className="space-y-4">
      <div className="relative mx-auto w-48 h-48 rounded-2xl bg-white border-2 border-slate-100 shadow-lg p-3 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-teal-400 to-transparent animate-[scan_2s_ease-in-out_infinite]" />
        <style>{`
                  @keyframes scan {
                    0% { top: 0; opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { top: 100%; opacity: 0; }
                  }
                `}</style>
        <Image
          src={"/qr-code.svg"}
          alt="qr code image"
          width={192}
          height={192}
        />
      </div>

      <div className="flex items-center justify-between bg-slate-50 rounded-2xl px-4 py-3 border border-slate-100">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-slate-400" />
          <div>
            <p className="text-xs font-semibold text-slate-700">
              QR expires in
            </p>
            <p className="text-[10px] text-slate-400">
              Screenshot upload unlocks after
            </p>
          </div>
        </div>
        <CountdownRing seconds={timeLeft} total={TOTAL} />
      </div>

      <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-100 rounded-xl">
        <Timer className="w-4 h-4 text-amber-500 shrink-0" />
        <p className="text-[11px] text-amber-700 font-medium">
          After payment, wait for the upload field to appear below the timer.
        </p>
      </div>
    </div>
  );
};

export default NoShowUpload;
