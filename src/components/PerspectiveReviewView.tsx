import React, { useState } from 'react';
import { PERSPECTIVE_REVIEWS } from '../data/perspectiveReviews';
import {
  Users,
  CheckCircle,
  HelpCircle,
  ShieldAlert,
  ArrowRight,
  Award,
  Sparkles,
} from 'lucide-react';

export const PerspectiveReviewView: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('founder');

  const selectedReview =
    PERSPECTIVE_REVIEWS.find((r) => r.id === selectedId) ||
    PERSPECTIVE_REVIEWS[0];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-8 relative overflow-hidden">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Users className="w-3.5 h-3.5" />
            Senior Partner Multi-Perspective Governance
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
            Four-Perspective Executive Evaluation & Risk Matrix
          </h2>
          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
            To ensure complete alignment and eliminate blind spots, this
            proposal was subjected to a rigorous four-perspective audit: Founder
            Commercial Strategy, CTO System Architecture, Product Manager
            Workflows, and Investor Enterprise Valuation.
          </p>
        </div>
      </div>

      {/* Perspective Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PERSPECTIVE_REVIEWS.map((review) => {
          const isSelected = selectedId === review.id;
          return (
            <button
              key={review.id}
              onClick={() => setSelectedId(review.id)}
              className={`p-5 rounded-xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                isSelected
                  ? 'bg-slate-900 border-amber-500/50 ring-1 ring-amber-500 shadow-xl'
                  : 'bg-slate-900/50 border-slate-800 hover:border-slate-700 hover:bg-slate-900/80'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{review.avatar}</span>
                <div className="flex items-center gap-1 bg-amber-500/10 px-2 py-0.5 rounded text-[11px] font-mono font-bold text-amber-400 border border-amber-500/20">
                  <span>{review.confidenceScore}%</span>
                  <span className="text-[9px] text-slate-400 font-normal">
                    Conf.
                  </span>
                </div>
              </div>

              <h3 className="text-base font-serif font-bold text-slate-100">
                {review.title}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5 font-medium">
                {review.role}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Perspective Detail View */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <span className="text-4xl p-3 bg-slate-950 rounded-xl border border-slate-800">
              {selectedReview.avatar}
            </span>
            <div>
              <span className="text-xs font-mono font-semibold text-amber-400 uppercase tracking-wider">
                Senior Partner Review Perspective
              </span>
              <h3 className="text-2xl font-serif font-bold text-slate-100">
                {selectedReview.title}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Focus Area: {selectedReview.role}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-950 px-4 py-3 rounded-xl border border-slate-800 shrink-0">
            <Award className="w-5 h-5 text-amber-400" />
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Perspective Score
              </span>
              <span className="text-lg font-bold text-slate-100">
                {selectedReview.confidenceScore}% Alignment Confidence
              </span>
            </div>
          </div>
        </div>

        {/* Executive Summary */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Executive Perspective Assessment
          </h4>
          <p className="text-sm text-slate-200 bg-slate-950 p-4 rounded-lg border border-slate-800 leading-relaxed">
            "{selectedReview.summary}"
          </p>
        </div>

        {/* 3 Grid Sections: Key Wins, Unanswered Questions, Mitigations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Column 1: Key Strategic Wins */}
          <div className="space-y-3 bg-emerald-950/10 border border-emerald-900/30 rounded-xl p-5">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
              <CheckCircle className="w-4 h-4" />
              <span>Key Proposal Wins</span>
            </div>
            <ul className="space-y-2.5 pt-2">
              {selectedReview.keyWins.map((win, idx) => (
                <li
                  key={idx}
                  className="text-xs text-slate-300 leading-relaxed flex items-start gap-2"
                >
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>{win}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Unanswered Questions & Risks */}
          <div className="space-y-3 bg-amber-950/10 border border-amber-900/30 rounded-xl p-5">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
              <HelpCircle className="w-4 h-4" />
              <span>Identified Uncertainties</span>
            </div>
            <ul className="space-y-2.5 pt-2">
              {selectedReview.unansweredQuestions.map((q, idx) => (
                <li
                  key={idx}
                  className="text-xs text-slate-300 leading-relaxed flex items-start gap-2"
                >
                  <span className="text-amber-400 font-bold">•</span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Recommended Mitigations */}
          <div className="space-y-3 bg-blue-950/10 border border-blue-900/30 rounded-xl p-5">
            <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4" />
              <span>Recommended Mitigations</span>
            </div>
            <ul className="space-y-2.5 pt-2">
              {selectedReview.strategicMitigations.map((m, idx) => (
                <li
                  key={idx}
                  className="text-xs text-slate-300 leading-relaxed flex items-start gap-2"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
