import React, { useState } from 'react';
import { SlipProvider } from '../types/slip';
import { PWAInstallButton } from './PWAInstallButton';
import {
  FileDown,
  Image as ImageIcon,
  RotateCcw,
  Layers,
  History,
  Sliders,
  Sparkles,
  Printer,
  CheckCircle2,
  Menu,
  X,
} from 'lucide-react';

interface Props {
  activeTab: 'studio' | 'templates' | 'history' | 'settings';
  setActiveTab: (tab: 'studio' | 'templates' | 'history' | 'settings') => void;
  selectedProvider: SlipProvider;
  onSelectProvider: (provider: SlipProvider) => void;
  onExportPng: () => void;
  onExportPdf: () => void;
  onPrint: () => void;
  onReset: () => void;
  isExporting: boolean;
  historyCount?: number;
}

export const Navbar: React.FC<Props> = ({
  activeTab,
  setActiveTab,
  selectedProvider,
  onSelectProvider,
  onExportPng,
  onExportPdf,
  onPrint,
  onReset,
  isExporting,
  historyCount = 0,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const providers: { id: SlipProvider; label: string; color: string; isVerified: boolean }[] = [
    { id: 'jazzcash', label: 'JazzCash', color: '#E02B3A', isVerified: true },
    { id: 'easypaisa', label: 'Easypaisa', color: '#00B140', isVerified: true },
    { id: 'raast', label: 'Raast P2P', color: '#F59E0B', isVerified: false },
    { id: 'bank_alfalah', label: 'Bank Alfalah', color: '#DC2626', isVerified: false },
    { id: 'nayapay', label: 'NayaPay', color: '#FF6B00', isVerified: false },
    { id: 'sadapay', label: 'SadaPay', color: '#FF5A5F', isVerified: false },
    { id: 'thermal', label: 'POS Thermal', color: '#4B5563', isVerified: false },
  ];

  return (
    <header className="w-full bg-white border-b border-[#ECE6E7] sticky top-0 z-50 shadow-xs">
      {/* Main Top Header Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8">
        <div className="flex items-center justify-between h-15 sm:h-16 gap-2">
          {/* LEFT: Brand Identity */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('studio')}
              title="CrimsonStudio Free Local Edition"
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full ring-2 ring-[#84142D] ring-offset-2 ring-offset-white overflow-hidden shrink-0 shadow-sm cursor-pointer active:scale-95 transition-transform"
            >
              <img
                src="/icon.svg"
                alt="CrimsonStudio Logo"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#00A859] rounded-full ring-1 ring-white" />
            </button>

            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-[15px] sm:text-[17px] text-[#1E1B1C] tracking-tight">
                  Crimson<span className="text-[#84142D]">Studio</span>
                </span>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-emerald-50 text-[#00A859] text-[9px] font-black tracking-wider border border-emerald-200">
                  <CheckCircle2 className="w-2.5 h-2.5" />
                  FREE EDITION
                </span>
              </div>
              <span className="hidden sm:block text-[9px] font-semibold text-[#8A8183] tracking-wide uppercase">
                No Login • Unlimited Local Studio
              </span>
            </div>
          </div>

          {/* CENTER: Navigation Tabs (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#F5ECED] p-1 rounded-2xl border border-[#ECE6E7]">
            <button
              type="button"
              onClick={() => setActiveTab('studio')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'studio'
                  ? 'bg-[#84142D] text-white shadow-xs'
                  : 'text-[#574143] hover:text-[#1E1B1C] hover:bg-white/60'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('templates')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'templates'
                  ? 'bg-[#84142D] text-white shadow-xs'
                  : 'text-[#574143] hover:text-[#1E1B1C] hover:bg-white/60'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Templates</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'history'
                  ? 'bg-[#84142D] text-white shadow-xs'
                  : 'text-[#574143] hover:text-[#1E1B1C] hover:bg-white/60'
              }`}
            >
              <History className="w-3.5 h-3.5" />
              <span>History</span>
              {historyCount > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                    activeTab === 'history'
                      ? 'bg-white/20 text-white'
                      : 'bg-[#84142D]/10 text-[#84142D]'
                  }`}
                >
                  {historyCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-[#84142D] text-white shadow-xs'
                  : 'text-[#574143] hover:text-[#1E1B1C] hover:bg-white/60'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Setup</span>
            </button>
          </nav>

          {/* RIGHT: Direct Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="hidden sm:block">
              <PWAInstallButton />
            </div>

            <button
              type="button"
              onClick={onReset}
              title="Reset Slip to Default"
              className="hidden md:flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-[#574143] bg-[#F5ECED] hover:bg-[#EAE1E2] rounded-xl transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            <button
              type="button"
              onClick={onPrint}
              title="Print Receipt"
              className="hidden md:flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-[#574143] bg-white border border-[#D9D3D4] hover:bg-gray-50 rounded-xl transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={onExportPdf}
              disabled={isExporting}
              title="Download Receipt PDF"
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 text-xs font-extrabold text-[#6B4B00] bg-[#FDECB4] hover:bg-[#FAD982] rounded-xl transition-all cursor-pointer active:scale-95"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>PDF</span>
            </button>

            <button
              type="button"
              onClick={onExportPng}
              disabled={isExporting}
              title="Download Receipt PNG"
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-extrabold text-white bg-[#84142D] hover:bg-[#681023] rounded-xl transition-all shadow-xs cursor-pointer active:scale-95"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PNG</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-gray-600 hover:text-black hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-down Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#ECE6E7] bg-white px-4 py-3 space-y-3 shadow-lg animate-in slide-in-from-top-2 duration-150">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveTab('studio');
                setMobileMenuOpen(false);
              }}
              className={`p-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border ${
                activeTab === 'studio' ? 'bg-[#84142D] text-white border-transparent' : 'bg-gray-50 border-gray-200 text-gray-700'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Receipt Studio</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('templates');
                setMobileMenuOpen(false);
              }}
              className={`p-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border ${
                activeTab === 'templates' ? 'bg-[#84142D] text-white border-transparent' : 'bg-gray-50 border-gray-200 text-gray-700'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Templates</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('history');
                setMobileMenuOpen(false);
              }}
              className={`p-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border ${
                activeTab === 'history' ? 'bg-[#84142D] text-white border-transparent' : 'bg-gray-50 border-gray-200 text-gray-700'
              }`}
            >
              <History className="w-4 h-4" />
              <span>Saved History ({historyCount})</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('settings');
                setMobileMenuOpen(false);
              }}
              className={`p-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border ${
                activeTab === 'settings' ? 'bg-[#84142D] text-white border-transparent' : 'bg-gray-50 border-gray-200 text-gray-700'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Export Setup</span>
            </button>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onExportPdf();
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#FDECB4] text-[#6B4B00] font-bold flex items-center gap-1"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>PDF</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onPrint();
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-800 font-bold flex items-center gap-1"
              >
                <Printer className="w-3.5 h-3.5 text-gray-600" />
                <span>Print</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setMobileMenuOpen(false);
                }}
                className="p-1.5 rounded-lg bg-gray-100 text-gray-600 hover:text-black"
                title="Reset Form"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <PWAInstallButton />
          </div>
        </div>
      )}

      {/* Provider Selector Sub-bar (All Unlocked Directly) */}
      <div className="bg-[#FAF7F7] border-t border-[#ECE6E7] px-3 sm:px-5 lg:px-8 py-2 overflow-x-auto no-scrollbar touch-pan-x">
        <div className="max-w-7xl mx-auto flex items-center gap-2 min-w-max text-xs">
          <span className="text-[11px] font-black text-[#7A7273] uppercase tracking-wider mr-1 shrink-0">
            PROVIDER:
          </span>
          {providers.map((p) => {
            const isSelected = selectedProvider === p.id;

            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectProvider(p.id)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer shrink-0 ${
                  isSelected
                    ? 'bg-[#1E1B1C] text-white shadow-xs scale-102'
                    : 'bg-white text-[#1E1B1C] border border-[#D5CED0] hover:bg-[#F5ECED]'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: p.color }}
                />
                <span>{p.label}</span>
                {p.isVerified ? (
                  <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-[#E8F7EE] text-[#00A859]">
                    Ready
                  </span>
                ) : (
                  <span className="text-[9px] font-semibold px-1.5 py-0.2 rounded bg-gray-100 text-gray-600">
                    Classic
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
