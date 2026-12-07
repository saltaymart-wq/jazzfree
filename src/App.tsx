"use client";
import React, { useState, useRef, useEffect } from 'react';
import { SlipData, SlipProvider } from './types/slip';
import { PRESETS } from './data/presets';
import { Navbar } from './components/Navbar';
import { ControlConsole } from './components/ControlConsole';
import { SlipCanvas } from './components/SlipCanvas';
import { OfflineIndicator } from './components/OfflineIndicator';
import dynamic from 'next/dynamic';
import {
  downloadSlipAsPng,
  downloadSlipAsPdf,
  copySlipImageToClipboard,
  shareSlipToWhatsApp,
} from './utils/exportUtils';
import { Info, SlidersHorizontal, Eye, Download } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';

const TemplatesView = dynamic(
  () => import('./components/TemplatesView').then((mod) => mod.TemplatesView),
  { ssr: false }
);
const HistoryView = dynamic(
  () => import('./components/HistoryView').then((mod) => mod.HistoryView),
  { ssr: false }
);
const ExportSettingsView = dynamic(
  () => import('./components/ExportSettingsView').then((mod) => mod.ExportSettingsView),
  { ssr: false }
);
const FeatureCallouts = dynamic(
  () => import('./components/FeatureCallouts').then((mod) => mod.FeatureCallouts),
  { ssr: false }
);
const Footer = dynamic(
  () => import('./components/FeatureCallouts').then((mod) => mod.Footer),
  { ssr: false }
);

const STORAGE_KEY = 'crimson_ledger_free_slip_data_v1';
const HISTORY_KEY = 'crimson_ledger_free_history_v1';

export default function App() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const [activeTab, setActiveTab] = useState<'studio' | 'templates' | 'history' | 'settings'>('studio');
  const [mobileStudioTab, setMobileStudioTab] = useState<'editor' | 'preview'>('editor');

  const [slipData, setSlipData] = useState<SlipData>(() => {
    if (typeof window === 'undefined') {
      return {
        ...PRESETS.jazzcash.defaultData,
        id: 'slip-' + Date.now(),
        createdAt: Date.now(),
        provider: 'jazzcash',
      };
    }
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.provider) {
          return parsed;
        }
      } catch (e) {
        console.error('Failed to parse saved slip', e);
      }
    }
    return {
      ...PRESETS.jazzcash.defaultData,
      id: 'slip-' + Date.now(),
      createdAt: Date.now(),
    };
  });

  const [history, setHistory] = useState<SlipData[]>(() => {
    if (typeof window === 'undefined') return [];
    const savedHistory = localStorage.getItem(HISTORY_KEY);
    if (savedHistory) {
      try {
        return JSON.parse(savedHistory);
      } catch (e) {
        console.error('Failed to parse history', e);
      }
    }
    return [];
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const slipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(slipData));
  }, [slipData]);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleToggleMobileStudioTab = (tab: 'editor' | 'preview') => {
    setMobileStudioTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProvider = (provider: SlipProvider) => {
    const config = PRESETS[provider];
    if (!config) return;

    setSlipData({
      ...config.defaultData,
      id: 'slip-' + Date.now(),
      createdAt: Date.now(),
    });
    setIsSaved(false);
    showToast(`Switched to ${config.name} template`);
  };

  const triggerConfetti = () => {
    import('canvas-confetti').then((mod) => {
      const confetti = mod.default;
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#84142D', '#D4B8B1', '#00A859'],
      });
    });
  };

  const handleExportPng = async () => {
    if (!slipRef.current) return;
    setIsExporting(true);
    try {
      const fileName = `${slipData.provider}-slip-${slipData.tid.replace(/[^a-zA-Z0-9]/g, '') || Date.now()}.png`;
      const ok = await downloadSlipAsPng(slipRef.current, fileName);
      if (ok) {
        triggerConfetti();
        handleSaveToHistory(true);
        showToast('Receipt PNG exported cleanly!');
      } else {
        showToast('Could not generate PNG. Please try again.');
      }
    } catch (err) {
      console.error('PNG Export error:', err);
      showToast('Failed to export PNG.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPdf = async () => {
    if (!slipRef.current) return;
    setIsExporting(true);
    try {
      const fileName = `${slipData.provider}-slip-${slipData.tid.replace(/[^a-zA-Z0-9]/g, '') || Date.now()}.pdf`;
      const ok = await downloadSlipAsPdf(slipRef.current, fileName);
      if (ok) {
        triggerConfetti();
        handleSaveToHistory(true);
        showToast('Receipt PDF exported cleanly!');
      } else {
        showToast('Could not generate PDF. Please try again.');
      }
    } catch (err) {
      console.error('PDF Export error:', err);
      showToast('Failed to export PDF.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyImage = async () => {
    if (!slipRef.current) return;
    const success = await copySlipImageToClipboard(slipRef.current);
    if (success) {
      setIsCopied(true);
      showToast('Slip image copied to clipboard!');
      setTimeout(() => setIsCopied(false), 3000);
    } else {
      showToast('Could not copy image to clipboard in this browser.');
    }
  };

  const handleCopyData = () => {
    const payload = JSON.stringify(slipData, null, 2);
    navigator.clipboard.writeText(payload);
    showToast('Transaction data JSON copied to clipboard');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    const preset = PRESETS[slipData.provider] || PRESETS.jazzcash;
    setSlipData({
      ...preset.defaultData,
      id: 'slip-' + Date.now(),
      createdAt: Date.now(),
    });
    setIsSaved(false);
    showToast('Reset slip to template default values');
  };

  const handleSaveToHistory = (silent = false) => {
    const newRecord: SlipData = {
      ...slipData,
      id: 'slip-' + Date.now(),
      createdAt: Date.now(),
    };
    const updated = [newRecord, ...history.filter((h) => h.tid !== newRecord.tid)].slice(0, 50);
    setHistory(updated);
    setIsSaved(true);
    if (!silent) {
      showToast('Receipt saved to local history');
    }
  };

  const handleLoadFromHistory = (item: SlipData) => {
    setSlipData(item);
    setActiveTab('studio');
    showToast(`Loaded transaction #${item.tid}`);
  };

  const handleDeleteHistory = (id: string) => {
    const updated = history.filter((item) => item.id !== id);
    setHistory(updated);
    showToast('Transaction removed from history');
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem(HISTORY_KEY);
    showToast('Transaction history cleared');
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#FFF8F8] flex flex-col items-center justify-center gap-4">
        <div className="w-16 h-16 rounded-full border-4 border-[#84142D]/20 border-t-[#84142D] animate-spin" />
        <span className="text-[#84142D] font-bold animate-pulse text-sm">Loading Studio...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8F8] text-[#1E1B1C] flex flex-col font-sans antialiased pb-20 lg:pb-0 overflow-x-hidden w-full relative">
      <OfflineIndicator />

      {toastMessage && (
        <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2 bg-[#1E1B1C] text-white px-4 py-3 rounded-xl shadow-xl text-xs font-semibold animate-in fade-in slide-in-from-bottom-4 duration-200">
          <Info className="w-4 h-4 text-[#00A859]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Application Navbar */}
      <div className="no-print">
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          selectedProvider={slipData.provider}
          onSelectProvider={handleSelectProvider}
          onExportPng={handleExportPng}
          onExportPdf={handleExportPdf}
          onPrint={handlePrint}
          onReset={handleReset}
          isExporting={isExporting}
          historyCount={history.length}
        />
      </div>

      {/* Main Viewport Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        {activeTab === 'studio' && (
          <div className="space-y-4 sm:space-y-6">
            {/* Mobile View Switcher (< lg) */}
            <div className="lg:hidden flex items-center p-1 bg-[#F5ECED] rounded-xl border border-[#ECE6E7] mb-3">
              <button
                type="button"
                onClick={() => handleToggleMobileStudioTab('editor')}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  mobileStudioTab === 'editor'
                    ? 'bg-white text-[#84142D] shadow-2xs'
                    : 'text-[#574143]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Edit Receipt</span>
              </button>
              <button
                type="button"
                onClick={() => handleToggleMobileStudioTab('preview')}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  mobileStudioTab === 'preview'
                    ? 'bg-white text-[#84142D] shadow-2xs'
                    : 'text-[#574143]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Live Preview</span>
                <span className="w-2 h-2 rounded-full bg-[#00A859] animate-pulse" />
              </button>
            </div>

            {/* Split Pane: Control Console (Left) and Real-Time Slip Canvas (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              <div className={`lg:col-span-7 no-print ${mobileStudioTab === 'editor' ? 'block' : 'hidden lg:block'}`}>
                <ControlConsole
                  data={slipData}
                  onChange={setSlipData}
                  onExportPng={handleExportPng}
                  onExportPdf={handleExportPdf}
                  onPrint={handlePrint}
                  onCopyData={handleCopyData}
                  onShareWhatsApp={() => shareSlipToWhatsApp(slipData)}
                  onSaveToHistory={() => handleSaveToHistory(false)}
                  isSaved={isSaved}
                  isExporting={isExporting}
                />
              </div>

              <div className={`lg:col-span-5 w-full flex justify-center ${mobileStudioTab === 'preview' ? 'block' : 'hidden lg:block'}`}>
                <SlipCanvas
                  data={slipData}
                  slipRef={slipRef}
                  onExportPng={handleExportPng}
                  onExportPdf={handleExportPdf}
                  onCopyImage={handleCopyImage}
                  onShareWhatsApp={() => shareSlipToWhatsApp(slipData)}
                  isCopied={isCopied}
                />
              </div>
            </div>

            <div className="no-print pt-6">
              <FeatureCallouts />
            </div>
          </div>
        )}

        {activeTab === 'templates' && (
          <div className="no-print">
            <TemplatesView
              activeProvider={slipData.provider}
              onSelectPreset={(provider) => {
                handleSelectProvider(provider);
                setActiveTab('studio');
              }}
            />
          </div>
        )}

        {activeTab === 'history' && (
          <div className="no-print">
            <HistoryView
              history={history}
              onLoadSlip={handleLoadFromHistory}
              onDeleteSlip={handleDeleteHistory}
              onClearHistory={handleClearHistory}
            />
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="no-print">
            <ExportSettingsView
              data={slipData}
              onChange={setSlipData}
            />
          </div>
        )}
      </main>

      {/* Sticky Bottom Action Bar for Mobile View (< lg) */}
      {activeTab === 'studio' && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#ECE6E7] px-3 py-2 flex items-center justify-between gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] no-print">
          <button
            type="button"
            onClick={() => handleToggleMobileStudioTab(mobileStudioTab === 'editor' ? 'preview' : 'editor')}
            className="flex-1 py-2.5 px-2 bg-[#F5ECED] hover:bg-[#EAE1E2] text-[#84142D] font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            {mobileStudioTab === 'editor' ? (
              <>
                <Eye className="w-4 h-4 text-[#84142D]" />
                <span>View Slip</span>
              </>
            ) : (
              <>
                <SlidersHorizontal className="w-4 h-4 text-[#84142D]" />
                <span>Edit Slip</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => shareSlipToWhatsApp(slipData)}
            className="py-2.5 px-3 bg-[#EBF7EE] text-[#075E54] font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 border border-[#25D366]/40 hover:bg-[#25D366] hover:text-white transition-colors cursor-pointer group"
          >
            <FaWhatsapp className="w-4 h-4 text-[#25D366] group-hover:text-white transition-colors" />
            <span className="hidden xs:inline">WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={handleExportPng}
            disabled={isExporting}
            className="flex-1 py-2.5 px-2 bg-[#00A859] hover:bg-[#008F4C] text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Save PNG</span>
          </button>
        </div>
      )}

      <div className="no-print">
        <Footer />
      </div>
    </div>
  );
}
