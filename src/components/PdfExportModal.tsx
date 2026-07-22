import React, { useState } from 'react';
import { Download, CheckCircle, FileText, X, Sparkles, Loader2, ShieldCheck } from 'lucide-react';
import { pdf } from '@react-pdf/renderer';
import { ProposalPdfDocument } from './ProposalPdfDocument';

interface PdfExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PdfExportModal: React.FC<PdfExportModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const handleDirectPdfDownload = async () => {
    setIsGenerating(true);
    setDownloadSuccess(false);

    try {
      // Generate clean vector PDF blob via @react-pdf/renderer
      const blob = await pdf(<ProposalPdfDocument />).toBlob();
      
      // Trigger automatic browser download
      const fileName = 'AI-Revenue-Recovery-Platform-Proposal.pdf';
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setDownloadSuccess(true);
      setTimeout(() => {
        setDownloadSuccess(false);
      }, 5000);
    } catch (err) {
      console.error('PDF Generation Error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/30 rounded-xl text-amber-400">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Production PDF Engine
            </span>
            <h3 className="text-xl font-bold text-slate-100 tracking-tight">
              Export Client-Facing Document
            </h3>
          </div>
        </div>

        {/* Specs Box */}
        <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800/80 text-xs text-slate-300">
          <span className="font-bold text-slate-200 uppercase tracking-wider block mb-2 border-b border-slate-800 pb-1.5">
            Executive Deliverable Specifications
          </span>
          <div className="grid grid-cols-1 gap-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Branding & Logo:</span>
              <span className="font-semibold text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Shine Dezign Infonet (P) Ltd.
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Third-Party Watermarks:</span>
              <span className="font-semibold text-emerald-400">0% (Completely Removed)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Document Scope:</span>
              <span className="font-semibold text-slate-200">14 Proposal Sections (Proposal Content Only)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Page Layout & Margins:</span>
              <span className="font-semibold text-slate-200">A4 Standard | Fixed Header & Footers</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Download Filename:</span>
              <span className="font-mono text-[11px] text-amber-400">AI-Revenue-Recovery-Platform-Proposal.pdf</span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col gap-3 pt-2">
          <button
            onClick={handleDirectPdfDownload}
            disabled={isGenerating}
            className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:opacity-50 text-slate-950 font-bold text-sm px-6 py-3.5 rounded-xl shadow-xl shadow-amber-500/15 transition-all cursor-pointer"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                <span>Generating Executive Vector PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download Executive Proposal PDF</span>
              </>
            )}
          </button>

          {downloadSuccess && (
            <div className="flex items-center justify-center gap-2 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 text-xs font-medium animate-fadeIn">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>PDF downloaded successfully as <strong>AI-Revenue-Recovery-Platform-Proposal.pdf</strong></span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="text-xs text-slate-400 hover:text-slate-200 transition-colors py-1 px-2"
            >
              Close Window
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

