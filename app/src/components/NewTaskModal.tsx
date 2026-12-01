import React, { useState } from 'react';
import type { KanbanTask, TaskStatus, Track } from '../types';
import { X, Plus } from 'lucide-react';

interface NewTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: (task: KanbanTask) => void;
}

export const NewTaskModal: React.FC<NewTaskModalProps> = ({ isOpen, onClose, onAddTask }) => {
  const [title, setTitle] = useState('');
  const [track, setTrack] = useState<Track>('AIGP');
  const [status, setStatus] = useState<TaskStatus>('backlog');
  const [priority, setPriority] = useState<'CRITICAL' | 'HIGH' | 'MEDIUM'>('CRITICAL');
  const [estimatedHours, setEstimatedHours] = useState(4);
  const [keyTakeaway, setKeyTakeaway] = useState('');
  const [tagInput, setTagInput] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const tags = tagInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const newTask: KanbanTask = {
      id: `task-${Date.now()}`,
      title,
      track,
      status,
      priority,
      estimatedHours,
      completedHours: 0,
      keyTakeaway: keyTakeaway || 'Directly aligned with Sovereign Delivery Lead requirements.',
      tags: tags.length > 0 ? tags : ['Governed AI'],
    };

    onAddTask(newTask);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-in fade-in duration-150">
      <div className="w-full max-w-lg bg-white border border-[#e2e8f0] rounded-xl shadow-2xl p-6 flex flex-col gap-5 animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-3 border-b border-[#f1f5f9]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#1d4ed8] rounded-xs"></span>
            <div>
              <h3 className="font-display text-base font-bold text-[#00236f] uppercase tracking-wide">
                INJECT DELIVERY WORK ITEM
              </h3>
              <p className="text-xs text-[#64748b]">Add a study block, code eval, or commercial mandate</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#64748b] hover:text-[#00236f] hover:bg-[#f1f5f9] rounded-md transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans-body">
          <div>
            <label htmlFor="task-title-input" className="block font-mono-code text-[11px] font-bold text-[#00236f] uppercase mb-1">
              Deliverable Title
            </label>
            <input
              id="task-title-input"
              type="text"
              required
              placeholder="e.g. DORA Art. 28 multi-model failover automated eval harness"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2.5 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md text-xs text-[#0b1c30] placeholder-[#64748b] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="task-track-select" className="block font-mono-code text-[11px] font-bold text-[#00236f] uppercase mb-1">
                Strategic Track
              </label>
              <select
                id="task-track-select"
                value={track}
                onChange={(e) => setTrack(e.target.value as Track)}
                className="w-full p-2 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md text-xs text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] focus:border-transparent"
              >
                <option value="AIGP">AIGP Governance (EU AI Act)</option>
                <option value="CLAUDE">Claude Architect (CCAR-P)</option>
                <option value="ADLC_HANDS_ON">Governed ADLC Code Evals</option>
                <option value="ORG_TOPOLOGY">Org Topologies (C-OTP)</option>
                <option value="COMMERCIAL">Commercial GTM (Paris &amp; Geneva)</option>
              </select>
            </div>

            <div>
              <label htmlFor="task-status-select" className="block font-mono-code text-[11px] font-bold text-[#00236f] uppercase mb-1">
                Initial Column
              </label>
              <select
                id="task-status-select"
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
                className="w-full p-2 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md text-xs text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] focus:border-transparent"
              >
                <option value="backlog">01 Discovery &amp; Queue</option>
                <option value="in_progress">02 Active Study Block</option>
                <option value="practice">03 In Practice &amp; Evals</option>
                <option value="done">04 Certified &amp; Mastered</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="task-priority-select" className="block font-mono-code text-[11px] font-bold text-[#00236f] uppercase mb-1">
                Priority Tier
              </label>
              <select
                id="task-priority-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value as 'CRITICAL' | 'HIGH' | 'MEDIUM')}
                className="w-full p-2 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md text-xs text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] focus:border-transparent"
              >
                <option value="CRITICAL">CRITICAL (P0 - Immediate)</option>
                <option value="HIGH">HIGH (P1 - Core Yield)</option>
                <option value="MEDIUM">MEDIUM (P2 - Supporting)</option>
              </select>
            </div>

            <div>
              <label htmlFor="task-hours-input" className="block font-mono-code text-[11px] font-bold text-[#00236f] uppercase mb-1">
                Estimated Hours
              </label>
              <input
                id="task-hours-input"
                type="number"
                min="1"
                max="40"
                value={estimatedHours}
                onChange={(e) => setEstimatedHours(parseInt(e.target.value) || 1)}
                className="w-full p-2 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md text-xs text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label htmlFor="task-takeaway-textarea" className="block font-mono-code text-[11px] font-bold text-[#00236f] uppercase mb-1">
              Key Architectural Takeaway / Verification Criteria
            </label>
            <textarea
              id="task-takeaway-textarea"
              rows={3}
              placeholder="e.g. Promptfoo automated eval matrix verifying 0 PII leaks and <15ms latency..."
              value={keyTakeaway}
              onChange={(e) => setKeyTakeaway(e.target.value)}
              className="w-full p-2.5 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md text-xs text-[#0b1c30] placeholder-[#64748b] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="task-tags-input" className="block font-mono-code text-[11px] font-bold text-[#00236f] uppercase mb-1">
              Tags (comma separated)
            </label>
            <input
              id="task-tags-input"
              type="text"
              placeholder="e.g. DORA, Promptfoo, IAS 38"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              className="w-full p-2 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md text-xs text-[#0b1c30] placeholder-[#64748b] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] focus:border-transparent"
            />
          </div>

          <div className="pt-3 border-t border-[#f1f5f9] flex items-center justify-end gap-3 font-mono-code text-xs">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-white hover:bg-[#f1f5f9] text-[#64748b] border border-[#cbd5e1] rounded-md font-semibold transition-colors"
            >
              CANCEL
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-4 py-2 bg-[#00236f] hover:bg-[#1d4ed8] text-white rounded-md font-bold shadow-md transition-all active:translate-y-0.5"
            >
              <Plus className="w-4 h-4" />
              <span>COMMIT ITEM</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
