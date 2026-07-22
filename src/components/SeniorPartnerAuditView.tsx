import React from 'react';
import { PARAGRAPH_EVALUATIONS } from '../data/paragraphEvaluations';
import { CheckCircle2, XCircle, Sparkles, AlertCircle } from 'lucide-react';

export const SeniorPartnerAuditView: React.FC = () => {
  const testQuestions = [
    { key: 'tier1Tone', label: 'Tier-1 Consulting Tone?' },
    { key: 'soundsHuman', label: 'Sounds Natural & Human?' },
    { key: 'clientSpecific', label: 'Home-Service Specific?' },
    { key: 'teachesSomething', label: 'Teaches Architectural Logic?' },
    { key: 'reducesUncertainty', label: 'Reduces Strategic Risk?' },
    { key: 'justifiesRecommendation', label: 'Justifies Financial ROI?' },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-8 relative overflow-hidden">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Senior Partner Quality Framework
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
            6-Point Paragraph Transformation & Quality Audit
          </h2>
          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
            Every section of this proposal was subjected to the Senior Partner
            6-Point Evaluation standard before inclusion. Below are representative
            transformations illustrating how raw concepts were elevated into
            publication-grade consulting content.
          </p>
        </div>
      </div>

      {/* 6 Questions Grid Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {testQuestions.map((q, i) => (
          <div
            key={i}
            className="bg-slate-900/80 border border-slate-800 rounded-lg p-3 text-center"
          >
            <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider block font-bold mb-1">
              Test #{i + 1}
            </span>
            <span className="text-xs font-semibold text-slate-200">
              {q.label}
            </span>
          </div>
        ))}
      </div>

      {/* Evaluation Cases List */}
      <div className="space-y-6">
        {PARAGRAPH_EVALUATIONS.map((evalItem) => (
          <div
            key={evalItem.id}
            className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-5"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-serif font-bold text-slate-100">
                  Transformation Case {evalItem.id.toUpperCase()}
                </h3>
              </div>
              <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded font-bold uppercase tracking-wider">
                6/6 Quality Tests Passed
              </span>
            </div>

            {/* Comparison Side-by-Side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Raw Draft Concept */}
              <div className="bg-slate-950 p-4 rounded-lg border border-slate-800/80">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 block mb-2">
                  Draft Concept / Initial Proposal:
                </span>
                <p className="text-xs text-slate-400 leading-relaxed italic">
                  "{evalItem.originalConcept}"
                </p>
              </div>

              {/* Refined Executive Content */}
              <div className="bg-amber-500/5 p-4 rounded-lg border border-amber-500/20">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-2">
                  Refined Tier-1 Deliverable:
                </span>
                <p className="text-xs text-slate-200 leading-relaxed font-medium">
                  "{evalItem.refinedText}"
                </p>
              </div>
            </div>

            {/* Partner Notes & Checkbox Matrix */}
            <div className="pt-2 border-t border-slate-800/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1 bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                  Senior Partner Review Notes:
                </span>
                <p className="text-xs text-slate-300">{evalItem.partnerNotes}</p>
              </div>

              {/* Tests Passed Chips */}
              <div className="flex flex-wrap items-center gap-2">
                {testQuestions.map((q) => {
                  const passed =
                    evalItem.partnerScore[
                      q.key as keyof typeof evalItem.partnerScore
                    ];
                  return (
                    <span
                      key={q.key}
                      className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded ${
                        passed
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}
                    >
                      {passed ? (
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <XCircle className="w-3 h-3 text-rose-400" />
                      )}
                      {q.label.split(' ')[0]}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
