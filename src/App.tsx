import React, { useState } from 'react';
import { ActiveTab } from './types';
import { Header } from './components/Header';
import { DocumentView } from './components/DocumentView';
import { ArchitectureDiagramView } from './components/ArchitectureDiagramView';
import { PerspectiveReviewView } from './components/PerspectiveReviewView';
import { SeniorPartnerAuditView } from './components/SeniorPartnerAuditView';
import { PdfExportModal } from './components/PdfExportModal';
import { ShineDezignLogo } from './components/ShineDezignLogo';
import { Shield, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('document');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isPdfModalOpen, setIsPdfModalOpen] = useState<boolean>(false);

  const handlePrint = () => {
    // If user is on another tab when printing, switch to document tab for printing
    setActiveTab('document');
    setTimeout(() => {
      window.print();
    }, 200);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onPrint={() => setIsPdfModalOpen(true)}
      />

      {/* Main Content Viewport */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 print:p-0 print:m-0">
        {activeTab === 'document' && (
          <DocumentView searchQuery={searchQuery} />
        )}
        {activeTab === 'architecture' && <ArchitectureDiagramView />}
        {activeTab === 'reviews' && <PerspectiveReviewView />}
        {activeTab === 'audit' && <SeniorPartnerAuditView />}
      </main>

      {/* Footer (Screen only) */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-12 print:hidden mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <ShineDezignLogo height={32} />
            <div className="h-6 w-px bg-slate-800 hidden sm:block" />
            <span className="text-xs text-slate-400 hidden sm:inline">
              Enterprise Product Engineering Practice
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              Confidential Client Deliverable
            </span>
            <span>Document Ref: SD-AIRR-2026-V2</span>
            <span>© 2026 Shine Dezign Infonet (P) Ltd.</span>
          </div>
        </div>
      </footer>

      {/* PDF Print Export Modal */}
      <PdfExportModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        onConfirmPrint={handlePrint}
      />
    </div>
  );
}
