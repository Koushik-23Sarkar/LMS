import { Award } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";

export const StudentCerts = () => (
  <div className="p-6 space-y-6">
    <h1 className="text-2xl font-bold text-white tracking-tight">Certificates</h1>
    <div className="grid grid-cols-2 gap-4">
      <Card className="bg-gradient-to-br from-amber-600/10 to-orange-600/10 border-amber-500/20">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center flex-shrink-0">
              <Award className="h-6 w-6 text-amber-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-white mb-1">UI/UX Design Fundamentals</h3>
              <p className="text-sm text-slate-400 mb-1">Issued by Maya Patel · Feb 2026</p>
              <p className="text-xs text-slate-500 mb-4">Certificate ID: CERT-2026-UXDF-9284</p>
              <div className="flex gap-2">
                <Button size="sm" className="h-8 text-xs bg-amber-500/20 hover:bg-amber-500 text-amber-400 hover:text-black border border-amber-500/30 hover:border-transparent transition-all">
                  View Certificate
                </Button>
                <Button size="sm" variant="ghost" className="h-8 text-xs text-slate-400 hover:text-white border border-white/10">
                  Download PDF
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="bg-[#0f1420] border-white/8 border-dashed flex items-center justify-center min-h-[140px]">
        <div className="text-center">
          <Award className="h-8 w-8 text-slate-600 mx-auto mb-2" />
          <p className="text-sm text-slate-500">Complete a course to earn your next certificate</p>
        </div>
      </Card>
    </div>
  </div>
);