import React, { useState } from 'react';
import { Download, CheckCircle, FileText, X, Sparkles, Loader2, AlertCircle, ExternalLink } from 'lucide-react';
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
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleDirectPdfDownload = async () => {
    setIsGenerating(true);
    setDownloadSuccess(false);
    setErrorMessage(null);
    setDownloadUrl(null);

    try {
      // Generate clean vector PDF blob via @react-pdf/renderer
      const blob = await pdf(<ProposalPdfDocument />).toBlob();
      
      const fileName = 'AI-Revenue-Recovery-Platform-Proposal.pdf';
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);

      // Trigger automatic browser download
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadSuccess(true);
    } catch (err: any) {
      console.error('PDF Generation Error:', err);
      setErrorMessage(err?.message || 'Failed to generate PDF document. Please try again.');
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
              <Sparkles className="w-3 h-3" /> Executive Proposal Export
            </span>
            <h3 className="text-xl font-bold text-slate-100 tracking-tight">
              Download PDF Proposal
            </h3>
          </div>
        </div>

        {/* Specs Box - ONLY Download Filename */}
        <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800/80 text-xs text-slate-300">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 font-medium">Download Filename:</span>
            <span className="font-mono text-xs text-amber-400 font-bold bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">
              AI-Revenue-Recovery-Platform-Proposal.pdf
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col gap-3 pt-1">
          <button
            onClick={handleDirectPdfDownload}
            disabled={isGenerating}
            className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:opacity-50 text-slate-950 font-bold text-sm px-6 py-3.5 rounded-xl shadow-xl shadow-amber-500/15 transition-all cursor-pointer"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                <span>Generating Vector PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download Executive Proposal PDF</span>
              </>
            )}
          </button>

          {downloadSuccess && downloadUrl && (
            <div className="flex flex-col gap-2 p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs font-medium animate-fadeIn">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>PDF generated successfully!</span>
              </div>
              <p className="text-[11px] text-emerald-300/80 pl-6">
                If the file did not download automatically, click below to open/download directly:
              </p>
              <a
                href={downloadUrl}
                download="AI-Revenue-Recovery-Platform-Proposal.pdf"
                target="_blank"
                rel="noreferrer"
                className="ml-6 inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 underline font-semibold mt-1"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Direct PDF Download Link
              </a>
            </div>
          )}

          {errorMessage && (
            <div className="flex items-center gap-2 p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs animate-fadeIn">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="flex justify-end pt-1">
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

