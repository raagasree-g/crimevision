import React, { useState } from 'react';
import { FileSpreadsheet, Download, FileText, Presentation, Calendar, MapPin, CheckCircle2, Sparkles } from 'lucide-react';

export const ReportGeneratorView: React.FC = () => {
  const [generatingType, setGeneratingType] = useState<string | null>(null);
  const [generatedList, setGeneratedList] = useState<string[]>([]);

  const reportTypes = [
    {
      id: 'pdf-exec',
      title: '📄 PDF Executive Brief',
      desc: 'High-level executive summary report formatted for Command Chiefs & Ministry briefing.',
      icon: FileText,
      format: 'PDF',
      color: 'text-red-400 border-red-500/30 bg-red-500/10',
    },
    {
      id: 'ppt-deck',
      title: '📊 PowerPoint (PPT) Slide Deck',
      desc: '12-slide tactical visual deck containing heatmaps, trend charts & gang node graphs.',
      icon: Presentation,
      format: 'PPTX',
      color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    },
    {
      id: 'weekly-sum',
      title: '📅 Weekly Intelligence Summary',
      desc: '7-day automated retrospective detailing incident counts, response times & ALPR stats.',
      icon: Calendar,
      format: 'PDF / CSV',
      color: 'text-[#D4D4D8] border-[#D4D4D8]/30 bg-[#D4D4D8]/10',
    },
    {
      id: 'district-analysis',
      title: '📍 District Analysis Report',
      desc: 'Micro-granular spatial crime breakdown with recommended officer force deployment.',
      icon: MapPin,
      format: 'PDF',
      color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    },
  ];

  const handleGenerate = (id: string, title: string) => {
    setGeneratingType(id);
    setTimeout(() => {
      setGeneratingType(null);
      if (!generatedList.includes(title)) {
        setGeneratedList((prev) => [title, ...prev]);
      }
    }, 1200);
  };

  return (
    <div className="space-y-6 font-mono">
      {/* Banner */}
      <div className="glass rounded-2xl p-5 border border-[#D4D4D8]/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4D4D8]/10 text-[#D4D4D8] flex items-center justify-center border border-[#D4D4D8]/30 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
            <FileSpreadsheet className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 rounded bg-[#D4D4D8]/15 text-[#D4D4D8] text-[10px] font-bold border border-[#D4D4D8]/30">
                MODULE 13
              </span>
              <h2 className="text-lg font-bold text-white tracking-wide">
                One-Click AI Report Generator
              </h2>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Automated Document Compilation — Export Executive Briefs, PPT Decks, and Spatial Intelligence
            </p>
          </div>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
          4 Instant Export Templates Ready
        </div>
      </div>

      {/* Grid of Report Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportTypes.map((rpt) => {
          const Icon = rpt.icon;
          const isGenerating = generatingType === rpt.id;

          return (
            <div key={rpt.id} className="glass rounded-2xl p-5 border border-white/10 space-y-4 hover:border-[#D4D4D8]/40 transition-all">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-xl border ${rpt.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-zinc-400 font-bold">
                  Format: {rpt.format}
                </span>
              </div>

              <h3 className="text-base font-extrabold text-white">{rpt.title}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">{rpt.desc}</p>

              <button
                type="button"
                onClick={() => handleGenerate(rpt.id, rpt.title)}
                disabled={isGenerating}
                className="w-full py-2.5 rounded-xl bg-[#D4D4D8] text-zinc-950 font-bold text-xs hover:bg-[#D4D4D8]/90 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,240,255,0.3)] disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>Compiling Report & Generating Charts...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>One-Click Generate & Export</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Recently Generated Downloads List */}
      {generatedList.length > 0 && (
        <div className="glass rounded-2xl p-5 border border-emerald-500/30 space-y-3 bg-[#000000]">
          <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Generated Ready Downloads
          </h3>

          <div className="space-y-2">
            {generatedList.map((item, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-black/40 border border-white/10 text-xs flex items-center justify-between">
                <span className="text-white font-bold">{item}</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1 cursor-pointer hover:underline">
                  <Download className="w-3.5 h-3.5" /> Download (.PDF/.PPTX)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
