import React from 'react';
import type { ChassisBay } from '../types';
import { 
  GitBranch, 
  Workflow, 
  Briefcase, 
  BookOpen, 
  FolderLock,
  Layers,
  X
} from 'lucide-react';

interface ChassisSidebarProps {
  activeBay: ChassisBay;
  onSelectBay: (bay: ChassisBay) => void;
  taskCounts: {
    backlog: number;
    in_progress: number;
    practice: number;
    done: number;
  };
  isOpen?: boolean;
  onClose?: () => void;
}

export const ChassisSidebar: React.FC<ChassisSidebarProps> = ({
  activeBay,
  onSelectBay,
  taskCounts,
  isOpen = false,
  onClose,
}) => {
  const navItems: Array<{
    id: ChassisBay;
    title: string;
    sub: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }> = [
    {
      id: 'journey',
      title: 'Journey Conduit',
      sub: 'STREAM',
      icon: Workflow,
      badge: `${taskCounts.in_progress} ACT`,
    },
    {
      id: 'dag_evals',
      title: 'Code Evals DAG',
      sub: 'SCHEMATIC',
      icon: GitBranch,
      badge: '99.8%',
    },
    {
      id: 'broker_radar',
      title: 'Broker Radar & GTM',
      sub: 'PARIS/GENEVA',
      icon: Briefcase,
      badge: '1,200 €',
    },
    {
      id: 'syllabus',
      title: 'Notion Syllabus',
      sub: '4 DOMAINS',
      icon: BookOpen,
      badge: 'TREE',
    },
    {
      id: 'vault',
      title: 'Resource Vault',
      sub: 'DOCS & EXPORT',
      icon: FolderLock,
      badge: 'SYNC',
    },
  ];

  const handleBayClick = (bayId: ChassisBay) => {
    onSelectBay(bayId);
    if (onClose) {
      onClose();
    }
  };

  const renderNavContent = (isDrawer: boolean) => (
    <div className="flex flex-col h-full justify-between">
      <div className="flex flex-col">
        {/* Rail Top Registration */}
        <div className="h-12 px-4 flex items-center justify-between border-b border-[#f1f5f9] bg-[#f8f9ff]">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#00236f]" />
            <span className="font-mono-code text-[11px] font-bold text-[#00236f] uppercase tracking-wider">
              OPERATIONAL BAYS
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono-code text-[10px] text-[#006948] bg-[#f0fdf4] px-1.5 py-0.5 rounded border border-[#bbf7d0] font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
              SYNCED
            </span>
            {isDrawer && onClose && (
              <button
                onClick={onClose}
                className="p-1 text-[#64748b] hover:text-[#00236f] hover:bg-[#e2e8f0] rounded"
                aria-label="Close navigation drawer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Navigation Item Stack */}
        <nav className="p-2 space-y-1" aria-label="Operational bays">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeBay === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleBayClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded transition-all text-left group ${
                  isActive
                    ? 'bg-[#1d4ed8] text-white shadow-[0_2px_6px_rgba(29,78,216,0.3)] font-semibold'
                    : 'text-[#334155] hover:bg-[#f0f4ff] hover:text-[#00236f]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-white' : 'text-[#64748b] group-hover:text-[#1d4ed8]'}`} />
                  <div className="flex flex-col">
                    <span className="text-xs font-medium tracking-tight">
                      {item.title}
                    </span>
                    <span className={`font-mono-code text-[9px] uppercase tracking-widest ${isActive ? 'text-blue-100' : 'text-[#64748b]'}`}>
                      {item.sub}
                    </span>
                  </div>
                </div>

                {item.badge && (
                  <span
                    className={`font-mono-code text-[10px] px-1.5 py-0.5 rounded ${
                      isActive
                        ? 'bg-white/20 text-white font-bold'
                        : 'bg-[#f1f5f9] text-[#64748b] group-hover:bg-[#e2e8f0]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Avionics Kernel Datum */}
      <div className="p-3 border-t border-[#e2e8f0] bg-[#f8f9ff] flex flex-col gap-1.5">
        <div className="flex items-center justify-between font-mono-code text-[10px] text-[#64748b]">
          <span className="uppercase">Cartesian Datum:</span>
          <span className="text-[#00236f] font-semibold">[X:1024 Y:768]</span>
        </div>
        <div className="flex items-center justify-between font-mono-code text-[10px] text-[#64748b]">
          <span className="uppercase">Chassis Mode:</span>
          <span className="text-[#006948] font-bold">SOVEREIGN-SEC</span>
        </div>
        <div className="h-1 w-full bg-[#e2e8f0] rounded-full overflow-hidden mt-1">
          <div className="h-full bg-[#10b981] w-[88%]"></div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. Desktop Persistent Sidebar (Fixed at lg:) */}
      <aside className="hidden lg:flex fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white border-r border-[#e2e8f0] shadow-[0_1px_8px_rgba(0,0,0,0.03)] z-30 flex-col justify-between">
        {renderNavContent(false)}
      </aside>

      {/* 2. Mobile Slide-Over Drawer with Backdrop Overlay (< lg) */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity animate-in fade-in"
            onClick={onClose}
            aria-hidden="true"
          />
          {/* Drawer Canvas */}
          <aside
            className="fixed left-0 top-0 bottom-0 w-72 max-w-[80vw] bg-white shadow-2xl z-50 flex flex-col justify-between animate-in slide-in-from-left duration-250"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation drawer"
          >
            {renderNavContent(true)}
          </aside>
        </div>
      )}
    </>
  );
};
