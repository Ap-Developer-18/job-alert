"use client";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { CheckCircle2, Mail, ShieldCheck, Sparkles } from "lucide-react";

const Success = ({
  open,
  setOpen,
  handleOpen,
}: {
  open: boolean;
  setOpen: (o: boolean) => void;
  handleOpen: (o: boolean) => void;
}) => {
  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      <DialogContent className="sm:max-w-sm rounded-2xl border-0 shadow-2xl p-0 overflow-hidden">
        <div className="bg-linear-to-br from-emerald-50 to-teal-50 px-6 py-10 flex flex-col items-center text-center gap-4">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center animate-[ping_1s_ease-out_1]">
              <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            </div>
            <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">
              Payment Under Review
            </h3>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              Your screenshot has been received. Our team will verify and
              confirm your payment shortly.
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-emerald-100 p-4 w-full flex items-start gap-3 text-left shadow-sm">
            <div className="p-2 bg-teal-100 rounded-xl shrink-0">
              <Mail className="w-4 h-4 text-teal-600" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-700">
                Email Confirmation
              </p>
              <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                We'll send a confirmation to your registered email once your
                payment is approved.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Secured · Usually confirmed within 24 hrs
          </div>
          <DialogClose>
            <Button
              className="w-full rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold shadow-sm shadow-teal-500/20"
              onClick={() => setOpen(false)}
            >
              Done
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default Success;
