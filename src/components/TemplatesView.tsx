import React from 'react';
import { SlipData, SlipProvider } from '../types/slip';
import { PRESETS } from '../data/presets';
import { JazzCashSlip } from './slips/JazzCashSlip';
import { EasypaisaSlip } from './slips/EasypaisaSlip';
import { RaastSlip } from './slips/RaastSlip';
import { SadaPaySlip } from './slips/SadaPaySlip';
import { ThermalReceiptSlip } from './slips/ThermalReceiptSlip';
import { ArrowRight, ShieldCheck } from 'lucide-react';

interface Props {
  onSelectPreset: (provider: SlipProvider) => void;
  activeProvider: SlipProvider;
}

export const TemplatesView: React.FC<Props> = ({ onSelectPreset, activeProvider }) => {
  const readyProviders: SlipProvider[] = ['jazzcash', 'easypaisa'];
  const classicProviders: SlipProvider[] = ['raast', 'bank_alfalah', 'nayapay', 'sadapay', 'thermal'];
  const allProviders: SlipProvider[] = [...readyProviders, ...classicProviders];

  const renderMiniSlip = (provider: SlipProvider) => {
    const config = PRESETS[provider];
    const mockData: SlipData = {
      ...config.defaultData,
      id: 'preview-' + provider,
      createdAt: Date.now(),
    };

    switch (provider) {
      case 'jazzcash':
        return <JazzCashSlip data={mockData} />;
      case 'easypaisa':
        return <EasypaisaSlip data={mockData} />;
      case 'raast':
      case 'bank_alfalah':
        return <RaastSlip data={mockData} />;
      case 'sadapay':
      case 'nayapay':
        return <SadaPaySlip data={mockData} />;
      case 'thermal':
        return <ThermalReceiptSlip data={mockData} />;
      default:
        return <EasypaisaSlip data={mockData} />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F7EE] text-xs font-bold text-[#00A859] border border-[#BCE8CB]">
          <ShieldCheck className="w-3.5 h-3.5" />
          ALL TEMPLATES UNLOCKED • FREE EDITION
        </div>
        <h1 className="text-3xl font-extrabold text-[#1E1B1C] tracking-tight">
          Fintech Receipt Blueprints
        </h1>
        <p className="text-sm text-[#574143]">
          Click any blueprint below to load it directly into the studio with full editing and unlimited export.
        </p>
      </div>

      {/* Grid of Templates */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allProviders.map((key) => {
          const preset = PRESETS[key];
          const isReady = readyProviders.includes(key);
          const isCurrent = activeProvider === key;

          return (
            <div
              key={key}
              className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden flex flex-col relative ${
                isCurrent
                  ? 'border-[#84142D] ring-2 ring-[#84142D]/20 shadow-lg'
                  : 'border-[#ECE6E7] hover:border-[#84142D]/40 hover:shadow-md'
              }`}
            >
              {/* Template Card Top Header */}
              <div className="p-4 border-b border-[#F5ECED] flex items-center justify-between bg-[#FAF7F7]">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: preset.color }}
                  />
                  <span className="font-extrabold text-sm text-[#1E1B1C]">
                    {preset.name}
                  </span>
                </div>
                {isReady ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#00A859] bg-[#E8F7EE] px-2 py-0.5 rounded-full border border-[#BCE8CB]">
                    ✓ 100% Ready
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-700 bg-gray-100 px-2 py-0.5 rounded-full border border-gray-200">
                    Classic Template
                  </span>
                )}
              </div>

              {/* Scaled Preview Box */}
              <div className="p-4 bg-[#F8F6F6] flex-1 flex items-center justify-center overflow-hidden max-h-[420px] relative">
                <div className="transform scale-[0.7] origin-top w-full max-w-[390px] pointer-events-none drop-shadow-sm">
                  {renderMiniSlip(key)}
                </div>
              </div>

              {/* Footer selection button */}
              <div className="p-4 border-t border-[#F5ECED] bg-white">
                <button
                  type="button"
                  onClick={() => onSelectPreset(key)}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-[#84142D] text-white shadow-xs'
                      : 'bg-[#F5ECED] text-[#574143] hover:bg-[#84142D] hover:text-white'
                  }`}
                >
                  <span>{isCurrent ? 'Currently Active' : 'Use This Blueprint'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
