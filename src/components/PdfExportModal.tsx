import React, { useState } from 'react';
import { Download, CheckCircle, FileText, X, Sparkles, Loader2, AlertCircle, ExternalLink, FileType } from 'lucide-react';
import { pdf } from '@react-pdf/renderer';
import { ProposalPdfDocument } from './ProposalPdfDocument';
import { generateAndDownloadDocx } from '../utils/docxGenerator';

interface PdfExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PdfExportModal: React.FC<PdfExportModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedFormat, setSelectedFormat] = useState<'pdf' | 'docx'>('pdf');
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleDownload = async () => {
    setIsGenerating(true);
    setDownloadSuccess(false);
    setErrorMessage(null);
    setDownloadUrl(null);

    try {
      if (selectedFormat === 'docx') {
        // Generate native Microsoft Word .docx file
        await generateAndDownloadDocx();
        setDownloadSuccess(true);
      } else {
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
      }
    } catch (err: any) {
      console.error('Export Generation Error:', err);
      setErrorMessage(
        err?.message || `Failed to generate ${selectedFormat.toUpperCase()} document. Please try again.`
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const currentFilename =
    selectedFormat === 'pdf'
      ? 'AI-Revenue-Recovery-Platform-Proposal.pdf'
      : 'AI-Revenue-Recovery-Platform-Proposal.docx';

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
              Export Proposal Document
            </h3>
          </div>
        </div>

        {/* Export Format Selector Tabs */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <FileType className="w-3.5 h-3.5 text-amber-400" />
            Select Export Format:
          </label>
          <div className="grid grid-cols-2 gap-3 p-1 bg-slate-950 border border-slate-800 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setSelectedFormat('pdf');
                setDownloadSuccess(false);
                setErrorMessage(null);
              }}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedFormat === 'pdf'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>PDF (.pdf)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedFormat('docx');
                setDownloadSuccess(false);
                setErrorMessage(null);
              }}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedFormat === 'docx'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <FileType className="w-4 h-4" />
              <span>MS Word (.docx)</span>
            </button>
          </div>
        </div>

        {/* Specs Box - Download Filename */}
        <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800/80 text-xs text-slate-300">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 font-medium">Download Filename:</span>
            <span className="font-mono text-xs text-amber-400 font-bold bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">
              {currentFilename}
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col gap-3 pt-1">
          <button
            onClick={handleDownload}
            disabled={isGenerating}
            className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:opacity-50 text-slate-950 font-bold text-sm px-6 py-3.5 rounded-xl shadow-xl shadow-amber-500/15 transition-all cursor-pointer"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                <span>Generating {selectedFormat.toUpperCase()} Document...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download Executive Proposal {selectedFormat.toUpperCase()}</span>
              </>
            )}
          </button>

          {downloadSuccess && (
            <div className="flex flex-col gap-2 p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs font-medium animate-fadeIn">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>{selectedFormat.toUpperCase()} generated successfully!</span>
              </div>
              {downloadUrl && selectedFormat === 'pdf' && (
                <>
                  <p className="text-[11px] text-emerald-300/80 pl-6">
                    If the file did not download automatically, click below to open/download directly:
                  </p>
                  <a
                    href={downloadUrl}
                    download={currentFilename}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-6 inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 underline font-semibold mt-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Direct Download Link
                  </a>
                </>
              )}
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
