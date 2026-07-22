import React, { useState } from 'react';
import {
  Download,
  CheckCircle,
  FileText,
  X,
  Sparkles,
  Loader2,
  AlertCircle,
  Printer,
  Eye,
  FileType,
  BookOpen,
  ArrowRight,
  Shield,
  Building2,
  Check,
} from 'lucide-react';
import { generateAndDownloadDocx } from '../utils/docxGenerator';
import { PROPOSAL_METADATA, PROPOSAL_SECTIONS } from '../data/proposalData';

interface PdfExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PdfExportModal: React.FC<PdfExportModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedOption, setSelectedOption] = useState<'docx' | 'pdf' | 'browser'>('browser');
  const [isGenerating, setIsGenerating] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isReaderModeOpen, setIsReaderModeOpen] = useState(false);

  if (!isOpen) return null;

  const handleDocxDownload = async () => {
    setIsGenerating(true);
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      await generateAndDownloadDocx();
      setSuccessMessage('Word Document (.docx) generated and downloaded successfully!');
    } catch (err: any) {
      console.error('Docx generation error:', err);
      setErrorMessage(err?.message || 'Failed to generate Word document. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePdfPrint = () => {
    setSuccessMessage(null);
    setErrorMessage(null);
    onClose();
    setTimeout(() => {
      window.print();
    }, 200);
  };

  const handleOpenReaderMode = () => {
    setIsReaderModeOpen(true);
  };

  return (
    <>
      {/* EXPORT & REVIEW MODAL */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-all cursor-pointer z-10"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Modal Header */}
          <div className="flex items-center gap-3.5 border-b border-slate-800/80 pb-5">
            <div className="p-3 bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/30 rounded-xl text-amber-400">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" /> Senior Partner Deliverable Export
              </span>
              <h3 className="text-xl font-bold text-slate-100 tracking-tight">
                Choose Proposal Format
              </h3>
            </div>
          </div>

          {/* Document Ref & Filename Banner */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-semibold text-slate-300">Proposal Title:</span>
              <span className="text-amber-400 font-mono font-bold">SD-AIRR-2026-V2</span>
            </div>
            <p className="text-sm font-semibold text-slate-200">
              {PROPOSAL_METADATA.title}
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400 pt-1 border-t border-slate-900">
              <span>Prepared for: <strong className="text-slate-300">{PROPOSAL_METADATA.preparedFor}</strong></span>
              <span>•</span>
              <span>Prepared by: <strong className="text-slate-300">{PROPOSAL_METADATA.preparedBy}</strong></span>
            </div>
          </div>

          {/* Export Options Grid */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <FileType className="w-3.5 h-3.5 text-amber-400" />
              Select Format / Review Mode:
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Option 1: Interactive Proposal */}
              <button
                type="button"
                onClick={() => setSelectedOption('browser')}
                className={`flex flex-col p-4 rounded-xl text-left border transition-all cursor-pointer relative ${
                  selectedOption === 'browser'
                    ? 'bg-amber-500/10 border-amber-500/60 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-950'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                    <Eye className="w-5 h-5" />
                  </div>
                  {selectedOption === 'browser' && (
                    <Check className="w-4 h-4 text-amber-400" />
                  )}
                </div>
                <span className="text-xs font-bold text-slate-100">Interactive Proposal</span>
                <span className="text-[10px] font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full inline-block mt-1.5 w-fit">
                  Always up to date
                </span>
                <span className="text-[11px] text-slate-400 mt-1 leading-snug">
                  Interactive online document reader for clients
                </span>
              </button>

              {/* Option 2: Editable Word Document */}
              <button
                type="button"
                onClick={() => setSelectedOption('docx')}
                className={`flex flex-col p-4 rounded-xl text-left border transition-all cursor-pointer relative ${
                  selectedOption === 'docx'
                    ? 'bg-amber-500/10 border-amber-500/60 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-950'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                    <FileType className="w-5 h-5" />
                  </div>
                  {selectedOption === 'docx' && (
                    <Check className="w-4 h-4 text-amber-400" />
                  )}
                </div>
                <span className="text-xs font-bold text-slate-100">Editable Word Document</span>
                <span className="text-[10px] font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full inline-block mt-1.5 w-fit">
                  ~900 KB
                </span>
                <span className="text-[11px] text-slate-400 mt-1 leading-snug">
                  Editable Word file with headers & tables
                </span>
              </button>

              {/* Option 3: Client Presentation PDF */}
              <button
                type="button"
                onClick={() => setSelectedOption('pdf')}
                className={`flex flex-col p-4 rounded-xl text-left border transition-all cursor-pointer relative ${
                  selectedOption === 'pdf'
                    ? 'bg-amber-500/10 border-amber-500/60 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-950'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                    <Printer className="w-5 h-5" />
                  </div>
                  {selectedOption === 'pdf' && (
                    <Check className="w-4 h-4 text-amber-400" />
                  )}
                </div>
                <span className="text-xs font-bold text-slate-100">Client Presentation PDF</span>
                <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full inline-block mt-1.5 w-fit">
                  ~2.3 MB
                </span>
                <span className="text-[11px] text-slate-400 mt-1 leading-snug">
                  Vector PDF printout via browser engine
                </span>
              </button>
            </div>
          </div>

          {/* Action Button Based on Selection */}
          <div className="space-y-3 pt-2 border-t border-slate-800/80">
            {selectedOption === 'browser' && (
              <button
                onClick={handleOpenReaderMode}
                className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-sm px-6 py-3.5 rounded-xl shadow-xl shadow-amber-500/15 transition-all cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Open Full Interactive Proposal in Browser</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {selectedOption === 'docx' && (
              <button
                onClick={handleDocxDownload}
                disabled={isGenerating}
                className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-xl shadow-blue-500/15 transition-all cursor-pointer"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Generating Word Document (.docx)...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download Word Document (.docx)</span>
                  </>
                )}
              </button>
            )}

            {selectedOption === 'pdf' && (
              <button
                onClick={handlePdfPrint}
                className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-slate-950 font-bold text-sm px-6 py-3.5 rounded-xl shadow-xl shadow-emerald-500/15 transition-all cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save as PDF (Vector PDF)</span>
              </button>
            )}

            {/* Status Messages */}
            {successMessage && (
              <div className="flex items-center gap-2 p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs font-medium animate-fadeIn">
                <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>{successMessage}</span>
              </div>
            )}

            {errorMessage && (
              <div className="flex items-center gap-2 p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs animate-fadeIn">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
              <span>Shine Dezign Infonet (P) Ltd.</span>
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-slate-200 transition-colors py-1 px-2"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* IN-BROWSER INTERACTIVE PROPOSAL READER OVERLAY */}
      {isReaderModeOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col text-slate-100 overflow-hidden animate-fadeIn">
          {/* Reader Top Bar */}
          <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between shrink-0 shadow-lg">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">
                  Interactive Browser Proposal Reader
                </span>
                <h2 className="text-sm font-bold text-slate-100">
                  {PROPOSAL_METADATA.title}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleDocxDownload}
                disabled={isGenerating}
                className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3.5 py-2 rounded-lg transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Download DOCX</span>
              </button>

              <button
                onClick={handlePdfPrint}
                className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-3.5 py-2 rounded-lg transition-all cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Print / Save PDF</span>
              </button>

              <div className="h-5 w-px bg-slate-800 mx-1" />

              <button
                onClick={() => setIsReaderModeOpen(false)}
                className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold px-3 py-2 rounded-lg transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>Close Reader</span>
              </button>
            </div>
          </div>

          {/* Reader Content Body with Sidebar Navigation */}
          <div className="flex-1 flex overflow-hidden">
            {/* Sidebar TOC */}
            <div className="w-72 bg-slate-900/60 border-r border-slate-800/80 p-4 overflow-y-auto hidden md:block shrink-0 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 block mb-2">
                Proposal Sections ({PROPOSAL_SECTIONS.length})
              </span>
              {PROPOSAL_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#reader-${sec.id}`}
                  className="flex items-start gap-2.5 p-2.5 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800/80 hover:text-amber-400 transition-all block"
                >
                  <span className="text-amber-400 font-mono font-bold shrink-0">{sec.number}</span>
                  <span className="line-clamp-1">{sec.title}</span>
                </a>
              ))}
            </div>

            {/* Document Reader Main Canvas */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-12 space-y-12 max-w-4xl mx-auto">
              {/* Document Header Metadata */}
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                    Shine Dezign Infonet (P) Ltd.
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Doc Ref: SD-AIRR-2026-V2</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
                  {PROPOSAL_METADATA.title}
                </h1>
                <p className="text-sm text-slate-300 font-medium">{PROPOSAL_METADATA.subtitle}</p>
                <div className="italic bg-slate-950 p-4 rounded-xl border-l-4 border-l-amber-500 text-xs text-slate-300">
                  "{PROPOSAL_METADATA.executiveQuote}"
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs pt-4 border-t border-slate-800">
                  <div>
                    <span className="text-slate-400 block mb-0.5">Prepared For:</span>
                    <span className="font-bold text-slate-200">{PROPOSAL_METADATA.preparedFor}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">Prepared By:</span>
                    <span className="font-bold text-slate-200">{PROPOSAL_METADATA.preparedBy}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">Division:</span>
                    <span className="font-bold text-slate-200">{PROPOSAL_METADATA.division}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">Date & Release:</span>
                    <span className="font-bold text-slate-200">{PROPOSAL_METADATA.date}</span>
                  </div>
                </div>
              </div>

              {/* Sections Render */}
              {PROPOSAL_SECTIONS.map((sec) => (
                <div
                  key={sec.id}
                  id={`reader-${sec.id}`}
                  className="bg-slate-900 border border-slate-800/90 rounded-2xl p-6 sm:p-8 space-y-6 scroll-mt-6"
                >
                  {/* Section Title */}
                  <div className="border-b border-slate-800 pb-4">
                    <span className="text-amber-400 font-mono font-bold text-sm block mb-1">
                      SECTION {sec.number}
                    </span>
                    <h2 className="text-xl font-bold text-slate-100">{sec.title}</h2>
                    {sec.subtitle && (
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">
                        {sec.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Strategic Observation */}
                  {sec.executiveObservation && (
                    <div className="bg-amber-500/10 border-l-4 border-l-amber-500 border border-amber-500/20 p-4 rounded-xl text-xs text-amber-200 leading-relaxed">
                      <strong className="text-amber-400 uppercase tracking-wider block mb-1">
                        Strategic Observation
                      </strong>
                      {sec.executiveObservation}
                    </div>
                  )}

                  {/* Assessment */}
                  {sec.assessment && (
                    <div className="space-y-3">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Strategic Assessment
                      </h3>
                      {sec.assessment.split('\n\n').map((p, pIdx) => (
                        <p key={pIdx} className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {p}
                        </p>
                      ))}
                    </div>
                  )}

                  {/* Callout Box */}
                  {sec.calloutBox && (
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 border-l-4 border-l-amber-500 space-y-1 text-xs">
                      <span className="font-bold text-amber-400">{sec.calloutBox.title}</span>
                      <p className="text-slate-300">{sec.calloutBox.text}</p>
                    </div>
                  )}

                  {/* Tables */}
                  {sec.tables &&
                    sec.tables.map((tbl, tIdx) => (
                      <div key={tIdx} className="space-y-2 pt-2">
                        {tbl.caption && (
                          <span className="text-xs font-bold text-slate-300 block">
                            {tbl.caption}
                          </span>
                        )}
                        <div className="overflow-x-auto rounded-xl border border-slate-800">
                          <table className="w-full text-xs text-left text-slate-300">
                            <thead className="bg-slate-950 text-slate-200 font-bold uppercase text-[10px] tracking-wider border-b border-slate-800">
                              <tr>
                                {tbl.headers.map((h, hIdx) => (
                                  <th key={hIdx} className="px-4 py-3">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/60 bg-slate-900/50">
                              {tbl.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-slate-800/40 transition-colors">
                                  {row.map((cell, cIdx) => (
                                    <td key={cIdx} className="px-4 py-3 text-slate-300">
                                      {cell}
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
                    <div className="space-y-1.5 pt-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Architectural Recommendation
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {sec.recommendation}
                      </p>
                    </div>
                  )}

                  {/* Business Impact */}
                  {sec.businessImpact && (
                    <div className="bg-emerald-500/10 border-l-4 border-l-emerald-500 border border-emerald-500/20 p-4 rounded-xl text-xs text-emerald-300">
                      <strong className="text-emerald-400 uppercase tracking-wider block mb-0.5">
                        Business Impact
                      </strong>
                      {sec.businessImpact}
                    </div>
                  )}

                  {/* Executive Takeaway */}
                  {sec.executiveTakeaway && (
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-200">
                      <strong className="text-amber-400 uppercase tracking-wider block mb-1">
                        Executive Takeaway
                      </strong>
                      {sec.executiveTakeaway}
                    </div>
                  )}

                  {/* Questions to validate */}
                  {sec.questionsToValidate && sec.questionsToValidate.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-slate-800/80">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                        Questions Worth Validating
                      </span>
                      <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
                        {sec.questionsToValidate.map((q, qIdx) => (
                          <li key={qIdx} className="leading-relaxed">
                            {q}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
