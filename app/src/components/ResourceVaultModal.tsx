import React, { useState } from 'react';
import type { VaultResource, AppState } from '../types';
import { 
  Database, 
  ExternalLink, 
  FileText, 
  Shield, 
  Cpu, 
  Coins, 
  Download, 
  Upload, 
  RotateCcw,
  Search
} from 'lucide-react';

interface ResourceVaultProps {
  resources: VaultResource[];
  appState: AppState;
  onRestoreState: (state: AppState) => void;
  onResetDefaults: () => void;
}

export const ResourceVault: React.FC<ResourceVaultProps> = ({
  resources,
  appState,
  onRestoreState,
  onResetDefaults,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResources = resources.filter((res) => {
    const matchesCategory = selectedCategory === 'ALL' || res.category === selectedCategory;
    const matchesSearch =
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.badge.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'REGULATION':
        return <Shield className="w-4 h-4 text-[#006948]" />;
      case 'ARCHITECTURE':
        return <Cpu className="w-4 h-4 text-[#1d4ed8]" />;
      case 'FINANCIAL':
        return <Coins className="w-4 h-4 text-[#fd651e]" />;
      case 'PROJECT_DOC':
        return <FileText className="w-4 h-4 text-[#00236f]" />;
      default:
        return <Database className="w-4 h-4 text-[#64748b]" />;
    }
  };

  const handleExportJSON = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(appState, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute(
      'download',
      `sovereign_workbench_state_${new Date().toISOString().split('T')[0]}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], 'UTF-8');
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (parsed && parsed.tasks && parsed.milestones) {
            onRestoreState(parsed);
          } else {
            alert('Invalid state backup JSON schema.');
          }
        } catch (err) {
          console.error(err);
          alert('Failed to parse backup JSON.');
        }
      };
    }
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Top Header & Data Portability Controls */}
      <div className="bg-white border border-[#e2e8f0] rounded-lg p-4 sm:p-5 shadow-[0_1px_4px_rgba(11,28,48,0.03)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-[#00236f]" />
            <h2 className="font-display text-base font-bold text-[#00236f] tracking-tight uppercase">
              RESOURCE VAULT &amp; DATA PORTABILITY
            </h2>
          </div>
          <p className="text-xs text-[#64748b] mt-0.5">
            Official EU AI Act texts, NIST AI RMF, MCP specifications, and 1-click state backup.
          </p>
        </div>

        {/* Data Portability Buttons */}
        <div className="flex items-center gap-2 font-mono-code text-xs">
          <button
            onClick={handleExportJSON}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#00236f] hover:bg-[#1d4ed8] text-white rounded font-semibold shadow-xs active:translate-y-0.5 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>EXPORT STATE</span>
          </button>

          <label className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-[#f0f4ff] text-[#00236f] border border-[#cbd5e1] rounded font-semibold shadow-xs cursor-pointer active:translate-y-0.5 transition-all">
            <Upload className="w-3.5 h-3.5" />
            <span>IMPORT JSON</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImportJSON}
              className="hidden"
            />
          </label>

          <button
            onClick={() => {
              if (window.confirm('Reset local state to default audited blueprint?')) {
                onResetDefaults();
              }
            }}
            className="p-1.5 bg-white hover:bg-[#fef2f2] text-[#64748b] hover:text-[#b12408] border border-[#cbd5e1] rounded shadow-xs"
            title="Reset to Defaults"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="bg-white border border-[#e2e8f0] rounded-lg p-4 shadow-[0_1px_4px_rgba(11,28,48,0.03)] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#94a3b8] absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search regulations, specs, or local docs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md text-xs text-[#0b1c30] placeholder-[#94a3b8] focus:outline-none focus:border-[#1d4ed8]"
          />
        </div>

        <div className="flex items-center gap-1.5 font-mono-code text-[11px] overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {['ALL', 'REGULATION', 'ARCHITECTURE', 'FINANCIAL', 'PROJECT_DOC'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#00236f] text-white font-bold shadow-xs'
                  : 'bg-[#f1f5f9] text-[#64748b] hover:bg-[#e2e8f0]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Resource Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredResources.map((res) => (
          <div
            key={res.id}
            className="bg-white border border-[#e2e8f0] hover:border-[#1d4ed8] rounded-lg p-4 shadow-[0_1px_4px_rgba(11,28,48,0.03)] transition-all flex flex-col justify-between gap-3 group"
          >
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between font-mono-code text-[10px]">
                <div className="flex items-center gap-1.5">
                  {getCategoryIcon(res.category)}
                  <span className="font-bold text-[#64748b] uppercase">{res.category}</span>
                </div>
                <span className="bg-[#eff4ff] text-[#1d4ed8] px-1.5 py-0.2 rounded font-semibold uppercase">
                  {res.badge}
                </span>
              </div>

              <h3 className="font-display text-sm font-bold text-[#00236f] group-hover:text-[#1d4ed8] transition-colors pt-1">
                {res.title}
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed line-clamp-3">
                {res.description}
              </p>
            </div>

            <div className="pt-2 border-t border-[#f1f5f9] flex items-center justify-end font-mono-code text-xs">
              <a
                href={res.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-[#1d4ed8] hover:text-[#00236f] font-semibold"
              >
                <span>OPEN</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
