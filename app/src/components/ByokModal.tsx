import React, { useState } from 'react';
import { X, Key, ShieldCheck, CheckCircle2, Trash2, Lock, Zap, AlertTriangle, Loader2 } from 'lucide-react';

interface ByokModalProps {
  isOpen: boolean;
  onClose: () => void;
  onKeysChanged?: (hasKeys: boolean) => void;
}

interface StoredKeys {
  anthropic?: string;
  gemini?: string;
  openai?: string;
}

function getStoredKeys(): StoredKeys {
  try {
    const raw = localStorage.getItem('skillsup_byok_keys');
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export const ByokModal: React.FC<ByokModalProps> = ({ isOpen, onClose, onKeysChanged }) => {
  const [anthropicKey, setAnthropicKey] = useState<string>(() => getStoredKeys().anthropic || '');
  const [geminiKey, setGeminiKey] = useState<string>(() => getStoredKeys().gemini || '');
  const [openaiKey, setOpenaiKey] = useState<string>(() => getStoredKeys().openai || '');
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const [testingProvider, setTestingProvider] = useState<'anthropic' | 'gemini' | 'openai' | null>(null);
  const [testResult, setTestResult] = useState<{
    provider: 'anthropic' | 'gemini' | 'openai';
    success: boolean;
    message: string;
  } | null>(null);

  if (!isOpen) return null;

  const handleSave = () => {
    const payload = {
      anthropic: anthropicKey.trim(),
      gemini: geminiKey.trim(),
      openai: openaiKey.trim(),
    };
    localStorage.setItem('skillsup_byok_keys', JSON.stringify(payload));
    setSavedSuccess(true);
    const hasAny = Boolean(payload.anthropic || payload.gemini || payload.openai);
    if (onKeysChanged) onKeysChanged(hasAny);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  const handleClear = () => {
    localStorage.removeItem('skillsup_byok_keys');
    setAnthropicKey('');
    setGeminiKey('');
    setOpenaiKey('');
    setTestResult(null);
    if (onKeysChanged) onKeysChanged(false);
  };

  const handleTestAnthropic = async () => {
    if (!anthropicKey.trim()) {
      setTestResult({ provider: 'anthropic', success: false, message: 'Please enter a key starting with sk-ant-...' });
      return;
    }
    setTestingProvider('anthropic');
    setTestResult(null);
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'x-api-key': anthropicKey.trim(),
          'anthropic-version': '2023-06-01',
          'content-type': 'application/json',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-3-5-haiku-20241022',
          max_tokens: 10,
          messages: [{ role: 'user', content: 'Ping' }],
        }),
      });
      if (res.ok) {
        setTestResult({ provider: 'anthropic', success: true, message: 'Live Claude 3.5 Haiku ping successful! Key is valid.' });
      } else {
        const data = await res.json().catch(() => ({}));
        setTestResult({ provider: 'anthropic', success: false, message: data.error?.message || `HTTP ${res.status} Authentication Error` });
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Connection Error';
      setTestResult({ provider: 'anthropic', success: false, message: `Network/CORS error: ${msg}` });
    } finally {
      setTestingProvider(null);
    }
  };

  const handleTestGemini = async () => {
    if (!geminiKey.trim()) {
      setTestResult({ provider: 'gemini', success: false, message: 'Please enter a Gemini API key starting with AIza...' });
      return;
    }
    setTestingProvider('gemini');
    setTestResult(null);
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey.trim()}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: 'Ping' }] }] }),
      });
      if (res.ok) {
        setTestResult({ provider: 'gemini', success: true, message: 'Live Gemini 1.5 Flash ping successful! Key is valid.' });
      } else {
        const data = await res.json().catch(() => ({}));
        setTestResult({ provider: 'gemini', success: false, message: data.error?.message || `HTTP ${res.status} Error` });
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Connection Error';
      setTestResult({ provider: 'gemini', success: false, message: `Network error: ${msg}` });
    } finally {
      setTestingProvider(null);
    }
  };

  const handleTestOpenAI = async () => {
    if (!openaiKey.trim()) {
      setTestResult({ provider: 'openai', success: false, message: 'Please enter an OpenAI key starting with sk-...' });
      return;
    }
    setTestingProvider('openai');
    setTestResult(null);
    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${openaiKey.trim()}`,
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          max_tokens: 10,
          messages: [{ role: 'user', content: 'Ping' }],
        }),
      });
      if (res.ok) {
        setTestResult({ provider: 'openai', success: true, message: 'Live GPT-4o Mini ping successful! Key is valid.' });
      } else {
        const data = await res.json().catch(() => ({}));
        setTestResult({ provider: 'openai', success: false, message: data.error?.message || `HTTP ${res.status} Error` });
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Connection Error';
      setTestResult({ provider: 'openai', success: false, message: `Network error: ${msg}` });
    } finally {
      setTestingProvider(null);
    }
  };

  const hasAnyKey = Boolean(anthropicKey.trim() || geminiKey.trim() || openaiKey.trim());

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b1c30]/75 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="bg-white border border-[#e2e8f0] rounded-xl shadow-2xl w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="byok-modal-title"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-[#00236f] to-[#00174a] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-lg">
              <Key className="w-5 h-5 text-[#93c5fd]" />
            </div>
            <div>
              <h2 id="byok-modal-title" className="font-display font-bold text-base sm:text-lg tracking-tight">
                API KEY ARCHITECTURE // BYOK ENGINE
              </h2>
              <p className="text-xs text-[#93c5fd] font-mono-code">
                Optional Bring-Your-Own-Key configuration &amp; zero-cost local modes
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-white/70 hover:text-white hover:bg-white/10 rounded-md transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto space-y-4 font-sans text-sm text-[#334155]">
          {/* Sovereign Mode Banner */}
          <div className="p-4 bg-[#f0fdf4] border border-[#bbf7d0] rounded-lg flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#006948] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-bold text-[#006948] font-display text-sm">
                Default: 100% Sovereign In-Memory Simulation
              </div>
              <p className="text-xs text-[#166534] leading-relaxed">
                <strong>Zero keys required out-of-the-box.</strong> All DORA Art. 28 multi-model failover simulations,
                Promptfoo DAG execution chains, IAS 38 CapEx FinOps amortization, and SHA-256 cryptographic ledgers
                run completely offline in browser memory.
              </p>
            </div>
          </div>

          {/* Optional BYOK Form */}
          <div className="space-y-3 pt-2 border-t border-[#f1f5f9]">
            <div className="flex items-center justify-between">
              <label className="font-display font-bold text-xs uppercase tracking-wider text-[#00236f]">
                Optional: Connect Live Model Providers (BYOK)
              </label>
              {hasAnyKey ? (
                <span className="font-mono-code text-[11px] text-[#006948] font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
                  KEYS CONFIGURED
                </span>
              ) : (
                <span className="font-mono-code text-[11px] text-[#64748b]">
                  ZERO-KEY MODE ACTIVE
                </span>
              )}
            </div>

            <p className="text-xs text-[#64748b]">
              If you wish to test live LLM endpoints during study prompts, you may supply your own API keys below.
            </p>

            {/* Anthropic Key */}
            <div className="space-y-1.5 p-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-lg">
              <div className="flex items-center justify-between">
                <label className="font-mono-code text-xs font-semibold text-[#475569] flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#fd651e]" />
                  <span>Anthropic Claude API Key:</span>
                </label>
                <button
                  type="button"
                  onClick={handleTestAnthropic}
                  disabled={testingProvider === 'anthropic' || !anthropicKey.trim()}
                  className="px-2 py-0.5 font-mono-code text-[10px] font-bold text-[#1d4ed8] hover:bg-[#eff6ff] rounded border border-[#bfdbfe] disabled:opacity-50 flex items-center gap-1"
                >
                  {testingProvider === 'anthropic' && <Loader2 className="w-2.5 h-2.5 animate-spin" />}
                  TEST KEY
                </button>
              </div>
              <input
                type="password"
                placeholder="sk-ant-api03-..."
                value={anthropicKey}
                onChange={(e) => setAnthropicKey(e.target.value)}
                className="w-full px-3 py-1.5 text-xs font-mono-code border border-[#cbd5e1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] bg-white"
              />
            </div>

            {/* Google Gemini Key */}
            <div className="space-y-1.5 p-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-lg">
              <div className="flex items-center justify-between">
                <label className="font-mono-code text-xs font-semibold text-[#475569] flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#1d4ed8]" />
                  <span>Google Gemini API Key:</span>
                </label>
                <button
                  type="button"
                  onClick={handleTestGemini}
                  disabled={testingProvider === 'gemini' || !geminiKey.trim()}
                  className="px-2 py-0.5 font-mono-code text-[10px] font-bold text-[#1d4ed8] hover:bg-[#eff6ff] rounded border border-[#bfdbfe] disabled:opacity-50 flex items-center gap-1"
                >
                  {testingProvider === 'gemini' && <Loader2 className="w-2.5 h-2.5 animate-spin" />}
                  TEST KEY
                </button>
              </div>
              <input
                type="password"
                placeholder="AIzaSy..."
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                className="w-full px-3 py-1.5 text-xs font-mono-code border border-[#cbd5e1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] bg-white"
              />
            </div>

            {/* OpenAI Key */}
            <div className="space-y-1.5 p-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-lg">
              <div className="flex items-center justify-between">
                <label className="font-mono-code text-xs font-semibold text-[#475569] flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#10b981]" />
                  <span>OpenAI Key (Fallback):</span>
                </label>
                <button
                  type="button"
                  onClick={handleTestOpenAI}
                  disabled={testingProvider === 'openai' || !openaiKey.trim()}
                  className="px-2 py-0.5 font-mono-code text-[10px] font-bold text-[#1d4ed8] hover:bg-[#eff6ff] rounded border border-[#bfdbfe] disabled:opacity-50 flex items-center gap-1"
                >
                  {testingProvider === 'openai' && <Loader2 className="w-2.5 h-2.5 animate-spin" />}
                  TEST KEY
                </button>
              </div>
              <input
                type="password"
                placeholder="sk-proj-..."
                value={openaiKey}
                onChange={(e) => setOpenaiKey(e.target.value)}
                className="w-full px-3 py-1.5 text-xs font-mono-code border border-[#cbd5e1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] bg-white"
              />
            </div>
          </div>

          {/* Test Status Banner */}
          {testResult && (
            <div className={`p-3 rounded-lg text-xs font-mono-code flex items-start gap-2 border ${
              testResult.success 
                ? 'bg-[#f0fdf4] border-[#bbf7d0] text-[#006948]' 
                : 'bg-[#fef2f2] border-[#fecaca] text-[#b12408]'
            }`}>
              {testResult.success ? (
                <CheckCircle2 className="w-4 h-4 text-[#006948] shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-[#b12408] shrink-0 mt-0.5" />
              )}
              <span>{testResult.message}</span>
            </div>
          )}

          {/* Privacy Guarantee Note */}
          <div className="p-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-lg text-xs text-[#64748b] flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-[#1d4ed8] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Local Privacy Guarantee:</strong> Keys are stored strictly in your browser's local storage (<code className="font-mono-code text-[11px] text-[#00236f]">localStorage</code>).
              They are never sent to any server, backend, or telemetry proxy.
            </p>
          </div>

          {savedSuccess && (
            <div className="p-2.5 bg-[#f0fdf4] border border-[#bbf7d0] text-[#006948] rounded text-xs font-semibold flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 text-[#006948]" />
              Configuration saved to local browser memory!
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#f8f9ff] border-t border-[#e2e8f0] flex items-center justify-between gap-3">
          {hasAnyKey ? (
            <button
              onClick={handleClear}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-mono-code font-semibold text-[#b12408] hover:bg-[#fef2f2] rounded border border-[#fecaca] transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              CLEAR KEYS
            </button>
          ) : (
            <div className="text-[11px] font-mono-code text-[#64748b]">
              Zero-Key Sovereign Mode
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-mono-code font-semibold text-[#475569] hover:bg-[#e2e8f0] rounded transition-colors"
            >
              CANCEL
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 text-xs font-mono-code font-semibold bg-[#00236f] hover:bg-[#0b1c30] text-white rounded shadow-sm transition-colors"
            >
              SAVE CONFIG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
