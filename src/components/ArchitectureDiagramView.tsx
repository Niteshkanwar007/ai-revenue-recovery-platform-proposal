import React, { useState } from 'react';
import {
  Layers,
  Database,
  Cpu,
  Workflow,
  Radio,
  Sliders,
  Shield,
  ArrowRight,
  CheckCircle,
  ExternalLink,
  Bot,
  RefreshCw,
} from 'lucide-react';

export const ArchitectureDiagramView: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<string>('configuration');
  const [simulationFlow, setSimulationFlow] = useState<
    'lead' | 'sync' | 'config'
  >('lead');

  const layers = [
    {
      id: 'presentation',
      number: 'Layer 1',
      name: 'Presentation & Governance Interfaces',
      icon: LayoutIcon,
      color: 'border-blue-500/50 bg-blue-950/20 text-blue-400',
      activeColor: 'ring-2 ring-blue-500 bg-blue-950/40',
      description:
        'Role-specific dashboards for Platform Super-Admins, Client Staff, and Field Technicians built with Next.js 15 & React 19.',
      components: [
        'Administrative Dashboard',
        'Visual Workflow Builder',
        'Tenant Config Portal',
        'AI Prompt Editor',
        'Recovered Revenue Analytics',
      ],
      flowMessage: 'Tenant staff configures rules; views live conversion metrics',
    },
    {
      id: 'application',
      number: 'Layer 2',
      name: 'Application & Workflow Engine',
      icon: Workflow,
      color: 'border-emerald-500/50 bg-emerald-950/20 text-emerald-400',
      activeColor: 'ring-2 ring-emerald-500 bg-emerald-950/40',
      description:
        'Asynchronous process coordinator executing business rules, event dispatches, and scheduled recovery pipelines via FastAPI & Redis.',
      components: [
        'FastAPI Worker Nodes',
        'Redis Event Streams',
        'Taskiq Async Queue',
        'Approval Policy Engine',
        'Audit Logging Manager',
      ],
      flowMessage: 'Evaluates triggers and coordinates event messaging',
    },
    {
      id: 'configuration',
      number: 'Layer 3',
      name: 'Configuration & Metadata Engine',
      icon: Sliders,
      color: 'border-amber-500/50 bg-amber-950/20 text-amber-400',
      activeColor: 'ring-2 ring-amber-500 bg-amber-950/40',
      description:
        'The strategic core isolating tenant variations into structured metadata schemas rather than hardcoded code forks.',
      components: [
        'JSONB Rule Repositories',
        'Prompt & Variable Registry',
        'CRM Schema Mapping Cache',
        'Branding & SLA Policies',
        'Tenant Feature Flags',
      ],
      flowMessage: 'Supplies tenant-specific rules without code execution',
    },
    {
      id: 'ai-orchestration',
      number: 'Layer 4',
      name: 'AI Agent & Model Gateway',
      icon: Bot,
      color: 'border-purple-500/50 bg-purple-950/20 text-purple-400',
      activeColor: 'ring-2 ring-purple-500 bg-purple-950/40',
      description:
        'Model-agnostic Gateway routing requests across OpenAI, Claude, and Gemini with prompt versioning and confidence scoring.',
      components: [
        'Unified AI Gateway',
        'OpenAI Agents SDK',
        'Model Context Protocol (MCP)',
        'Human Review Queue',
        'Sentiment & Intent Parser',
      ],
      flowMessage: 'Parses intent, generates re-engagement response',
    },
    {
      id: 'integration',
      number: 'Layer 5',
      name: 'Integration Gateway & Adapters',
      icon: Radio,
      color: 'border-cyan-500/50 bg-cyan-950/20 text-cyan-400',
      activeColor: 'ring-2 ring-cyan-500 bg-cyan-950/40',
      description:
        'Standardized adapter suite connecting field CRMs (ServiceTitan, Housecall Pro, Jobber) and SMS/Voice channels cleanly.',
      components: [
        'ServiceTitan Adapter',
        'Housecall Pro Adapter',
        'Jobber & Salesforce Connectors',
        'Twilio SMS Gateway',
        'SendGrid Email Engine',
      ],
      flowMessage: 'Syncs data with external field software & messaging APIs',
    },
    {
      id: 'data',
      number: 'Layer 6',
      name: 'Data & Knowledge Store',
      icon: Database,
      color: 'border-indigo-500/50 bg-indigo-950/20 text-indigo-400',
      activeColor: 'ring-2 ring-indigo-500 bg-indigo-950/40',
      description:
        'Enterprise data layer with Row-Level Security (RLS) partition, pgvector semantic search, and encrypted audit trails.',
      components: [
        'PostgreSQL 16 Engine',
        'pgvector Embeddings',
        'Redis Cache Cluster',
        'Azure Blob Store',
        'Tenant-Keyed Encryption',
      ],
      flowMessage: 'Stores transactional logs, vectors, and security audit logs',
    },
  ];

  const currentLayer = layers.find((l) => l.id === activeLayer) || layers[2];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Layers className="w-3.5 h-3.5" />
              6-Layer Architecture Blueprint
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
              Multi-Tenant Architecture & Data Flow Explorer
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Explore the modular micro-services architecture. Click any layer
              to inspect core components, tenant isolation mechanisms, and
              inter-service communication paths.
            </p>
          </div>

          {/* Flow Selector */}
          <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800 shrink-0">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Trace Execution Workflow:
            </span>
            <div className="flex flex-col gap-1.5">
              <button
                onClick={() => setSimulationFlow('lead')}
                className={`text-left text-xs px-3 py-1.5 rounded transition-all flex items-center justify-between gap-3 ${
                  simulationFlow === 'lead'
                    ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30'
                    : 'text-slate-400 hover:bg-slate-800/60'
                }`}
              >
                <span>1. Unclosed Estimate Recovery</span>
                <ArrowRight className="w-3 h-3 text-amber-400" />
              </button>
              <button
                onClick={() => setSimulationFlow('sync')}
                className={`text-left text-xs px-3 py-1.5 rounded transition-all flex items-center justify-between gap-3 ${
                  simulationFlow === 'sync'
                    ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30'
                    : 'text-slate-400 hover:bg-slate-800/60'
                }`}
              >
                <span>2. Bi-Directional CRM Sync</span>
                <ArrowRight className="w-3 h-3 text-amber-400" />
              </button>
              <button
                onClick={() => setSimulationFlow('config')}
                className={`text-left text-xs px-3 py-1.5 rounded transition-all flex items-center justify-between gap-3 ${
                  simulationFlow === 'config'
                    ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30'
                    : 'text-slate-400 hover:bg-slate-800/60'
                }`}
              >
                <span>3. Tenant Onboarding Config</span>
                <ArrowRight className="w-3 h-3 text-amber-400" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Diagram Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Layers Stack (7 Cols) */}
        <div className="lg:col-span-7 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-1">
            System Architecture Layers (Click to inspect)
          </h3>

          {layers.map((layer) => {
            const Icon = layer.icon;
            const isSelected = activeLayer === layer.id;
            return (
              <div
                key={layer.id}
                onClick={() => setActiveLayer(layer.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  layer.color
                } ${
                  isSelected
                    ? layer.activeColor + ' shadow-lg'
                    : 'hover:border-slate-700 bg-slate-900/50'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-wider uppercase font-semibold block text-slate-400">
                        {layer.number}
                      </span>
                      <h4 className="text-sm font-bold text-slate-100">
                        {layer.name}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {simulationFlow && (
                      <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-mono bg-slate-950/80 text-slate-300 border border-slate-800">
                        {layer.flowMessage}
                      </span>
                    )}
                    <ArrowRight
                      className={`w-4 h-4 transition-transform ${
                        isSelected
                          ? 'rotate-90 text-amber-400'
                          : 'text-slate-500'
                      }`}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Detailed Layer Inspector (5 Cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <div>
                <span className="text-xs font-mono font-semibold text-amber-400 uppercase tracking-wider">
                  {currentLayer.number} Details
                </span>
                <h3 className="text-lg font-serif font-bold text-slate-100">
                  {currentLayer.name}
                </h3>
              </div>
              <Shield className="w-5 h-5 text-amber-400" />
            </div>

            <p className="text-xs text-slate-300 leading-relaxed mb-6">
              {currentLayer.description}
            </p>

            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Core Architectural Modules:
            </h4>
            <div className="space-y-2 mb-6">
              {currentLayer.components.map((comp, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-slate-200"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{comp}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 bg-slate-950/60 p-4 rounded-lg border border-slate-800/80">
            <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block mb-1">
              Multi-Tenant Guarantee
            </span>
            <p className="text-xs text-slate-400 leading-normal">
              Isolated at execution time. Requests carry validated tenant token
              claims, ensuring no operational cross-contamination.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

function LayoutIcon(props: any) {
  return (
    <svg
      {...props}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </svg>
  );
}
