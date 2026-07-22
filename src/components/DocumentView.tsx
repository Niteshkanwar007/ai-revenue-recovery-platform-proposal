import React, { useState } from 'react';
import {
  PROPOSAL_METADATA,
  PROPOSAL_SECTIONS,
} from '../data/proposalData';
import { ShineDezignLogo } from './ShineDezignLogo';
import {
  FileText,
  ChevronRight,
  Shield,
  Layers,
  Sparkles,
  ExternalLink,
  CheckCircle,
  HelpCircle,
  Building2,
  Table,
} from 'lucide-react';

interface DocumentViewProps {
  searchQuery: string;
}

export const DocumentView: React.FC<DocumentViewProps> = ({ searchQuery }) => {
  const [activeSectionId, setActiveSectionId] =
    useState<string>('executive-summary');

  const filteredSections = PROPOSAL_SECTIONS.filter((section) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      section.title.toLowerCase().includes(q) ||
      section.subtitle?.toLowerCase().includes(q) ||
      section.executiveObservation?.toLowerCase().includes(q) ||
      section.assessment?.toLowerCase().includes(q) ||
      section.recommendation?.toLowerCase().includes(q)
    );
  });

  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-12 max-w-5xl mx-auto">
      {/* COVER PAGE (Visible on Screen & First Page of PDF/Print) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden print:p-0 print:border-none print:shadow-none print:bg-white text-slate-100 print:text-slate-900 print:break-after-page">
        {/* Background Subtle Gradient */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none print:hidden" />

        <div className="relative z-10 space-y-12">
          {/* Header Bar on Cover */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-slate-800 print:border-slate-300">
            <ShineDezignLogo height={48} />
            <div className="text-left sm:text-right">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold block print:text-amber-700">
                Strategic Deliverable
              </span>
              <span className="text-xs text-slate-400 print:text-slate-600 font-medium">
                Document Ref: SD-AIRR-2026-V2
              </span>
            </div>
          </div>

          {/* Main Title Block */}
          <div className="space-y-4 pt-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider print:bg-amber-100 print:text-amber-800">
              <Sparkles className="w-3.5 h-3.5" />
              Executive Product Engineering & Solution Architecture
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-100 print:text-slate-900 leading-tight">
              {PROPOSAL_METADATA.title}
            </h1>
            <p className="text-lg sm:text-xl font-sans text-slate-300 print:text-slate-700 font-medium max-w-3xl">
              {PROPOSAL_METADATA.subtitle}
            </p>
          </div>

          {/* Quote Banner */}
          <div className="bg-slate-950/80 print:bg-slate-100 p-6 rounded-xl border border-slate-800 print:border-slate-300 italic text-slate-300 print:text-slate-800 text-sm leading-relaxed border-l-4 border-l-amber-500">
            "{PROPOSAL_METADATA.executiveQuote}"
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-slate-800 print:border-slate-300 text-xs">
            <div>
              <span className="text-slate-400 print:text-slate-500 uppercase tracking-wider font-semibold block mb-1">
                Prepared For
              </span>
              <span className="text-slate-200 print:text-slate-900 font-bold block">
                {PROPOSAL_METADATA.preparedFor}
              </span>
            </div>
            <div>
              <span className="text-slate-400 print:text-slate-500 uppercase tracking-wider font-semibold block mb-1">
                Prepared By
              </span>
              <span className="text-slate-200 print:text-slate-900 font-bold block">
                {PROPOSAL_METADATA.preparedBy}
              </span>
            </div>
            <div>
              <span className="text-slate-400 print:text-slate-500 uppercase tracking-wider font-semibold block mb-1">
                Release Date
              </span>
              <span className="text-slate-200 print:text-slate-900 font-bold block">
                {PROPOSAL_METADATA.date}
              </span>
            </div>
            <div>
              <span className="text-slate-400 print:text-slate-500 uppercase tracking-wider font-semibold block mb-1">
                Classification
              </span>
              <span className="text-amber-400 print:text-amber-800 font-bold block">
                Confidential Enterprise Proposal
              </span>
            </div>
          </div>

          {/* Confidentiality Notice */}
          <div className="pt-6 border-t border-slate-800/80 print:border-slate-200 text-[11px] text-slate-400 print:text-slate-600 leading-relaxed">
            <span className="font-bold text-slate-300 print:text-slate-800 block mb-1">
              Confidentiality Notice:
            </span>
            {PROPOSAL_METADATA.confidentialityNotice}
          </div>
        </div>
      </div>

      {/* TABLE OF CONTENTS (Screen & Print) */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-8 print:p-0 print:bg-white print:border-none">
        <div className="flex items-center gap-3 mb-6 pb-3 border-b border-slate-800 print:border-slate-300">
          <FileText className="w-5 h-5 text-amber-400" />
          <h2 className="text-lg font-serif font-bold text-slate-100 print:text-slate-900">
            Table of Contents
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          {PROPOSAL_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              onClick={() => scrollToSection(sec.id)}
              className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-800/60 text-left text-slate-300 hover:text-amber-400 transition-all cursor-pointer group print:hover:bg-transparent print:text-slate-800"
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-amber-400/80 font-bold group-hover:text-amber-400">
                  {sec.number}
                </span>
                <span className="font-medium">{sec.title}</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform print:hidden" />
            </button>
          ))}
        </div>
      </div>

      {/* SECTIONS LIST */}
      <div className="space-y-16">
        {filteredSections.map((sec) => (
          <section
            key={sec.id}
            id={sec.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 space-y-8 scroll-mt-28 print:p-0 print:bg-white print:border-none print:break-inside-avoid print:mb-12"
          >
            {/* Section Header */}
            <div className="pb-6 border-b border-slate-800 print:border-slate-300">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-serif font-bold text-amber-400 font-mono">
                  {sec.number}
                </span>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100 print:text-slate-900">
                    {sec.title}
                  </h2>
                  {sec.subtitle && (
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 print:text-slate-600 mt-0.5">
                      {sec.subtitle}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Strategic Observation Callout */}
            {sec.executiveObservation && (
              <div className="bg-amber-500/10 border-l-4 border-amber-500 p-5 rounded-r-xl print:bg-amber-50 print:border-amber-600 text-slate-200 print:text-slate-900 text-sm leading-relaxed font-medium">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 print:text-amber-800 block mb-1">
                  Strategic Observation
                </span>
                "{sec.executiveObservation}"
              </div>
            )}

            {/* Assessment Paragraphs */}
            {sec.assessment && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 print:text-slate-600">
                  Assessment & Strategic Analysis
                </h3>
                <div className="text-sm text-slate-300 print:text-slate-800 leading-relaxed whitespace-pre-line font-normal space-y-3">
                  {sec.assessment}
                </div>
              </div>
            )}

            {/* Callout Box if present */}
            {sec.calloutBox && (
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 print:bg-slate-100 print:border-slate-300 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 print:text-amber-800 block">
                  {sec.calloutBox.title}
                </span>
                <p className="text-xs sm:text-sm text-slate-300 print:text-slate-800 leading-relaxed whitespace-pre-line font-mono">
                  {sec.calloutBox.text}
                </p>
              </div>
            )}

            {/* Tables if present */}
            {sec.tables &&
              sec.tables.map((table, tIdx) => (
                <div key={tIdx} className="space-y-3">
                  {table.caption && (
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 print:text-slate-700 flex items-center gap-2">
                      <Table className="w-3.5 h-3.5 text-amber-400" />
                      {table.caption}
                    </span>
                  )}
                  <div className="overflow-x-auto rounded-xl border border-slate-800 print:border-slate-300">
                    <table className="w-full text-left text-xs text-slate-300 print:text-slate-900">
                      <thead className="bg-slate-950 text-slate-200 uppercase tracking-wider font-semibold print:bg-slate-100 print:text-slate-900">
                        <tr>
                          {table.headers.map((h, hIdx) => (
                            <th
                              key={hIdx}
                              className="px-4 py-3 border-b border-slate-800 print:border-slate-300"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 print:divide-slate-200">
                        {table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="hover:bg-slate-800/30 print:hover:bg-transparent"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="px-4 py-3 align-top leading-relaxed font-medium"
                              >
                                {cell.startsWith('http') ? (
                                  <a
                                    href={cell}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-amber-400 hover:underline inline-flex items-center gap-1 font-mono"
                                  >
                                    {cell}
                                    <ExternalLink className="w-3 h-3" />
                                  </a>
                                ) : (
                                  cell
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}

            {/* Recommendation */}
            {sec.recommendation && (
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 print:text-slate-600">
                  Architectural Recommendation
                </h3>
                <p className="text-sm text-slate-200 print:text-slate-900 leading-relaxed font-medium">
                  {sec.recommendation}
                </p>
              </div>
            )}

            {/* Business Impact */}
            {sec.businessImpact && (
              <div className="bg-emerald-950/20 border border-emerald-900/40 p-5 rounded-xl print:bg-emerald-50 print:border-emerald-200 space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 print:text-emerald-800 block">
                  Business Impact & Commercial Value
                </span>
                <p className="text-xs sm:text-sm text-slate-300 print:text-slate-800 leading-relaxed font-medium">
                  {sec.businessImpact}
                </p>
              </div>
            )}

            {/* Executive Takeaway */}
            {sec.executiveTakeaway && (
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 print:bg-slate-100 text-xs font-bold text-amber-400 print:text-slate-900 flex items-center gap-3">
                <Shield className="w-4 h-4 shrink-0 text-amber-400" />
                <span>Executive Takeaway: {sec.executiveTakeaway}</span>
              </div>
            )}

            {/* Questions to Validate */}
            {sec.questionsToValidate && sec.questionsToValidate.length > 0 && (
              <div className="pt-4 border-t border-slate-800/80 print:border-slate-300 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 print:text-amber-800 flex items-center gap-2">
                  <HelpCircle className="w-3.5 h-3.5" />
                  Executive Governance Questions to Validate
                </span>
                <ul className="space-y-2">
                  {sec.questionsToValidate.map((q, qIdx) => (
                    <li
                      key={qIdx}
                      className="text-xs text-slate-300 print:text-slate-800 leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
};
