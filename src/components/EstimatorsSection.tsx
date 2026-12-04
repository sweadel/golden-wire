import { useState, useMemo } from 'react';
import {
  Zap,
  Network,
  ArrowUpLeft,
  ArrowUpRight,
  SlidersHorizontal,
  Info,
  CheckCircle2,
} from 'lucide-react';
import type { Lang, ServiceId } from '../types';
import { UI_COPY } from '../data/translations';
import { useReveal } from '../hooks/useReveal';

interface EstimatorsSectionProps {
  lang: Lang;
  onApplySpecToQuote: (services: ServiceId[], note: string, sourceLabel: string) => void;
}

const STANDARD_GEN_KVA = [20, 30, 45, 60, 80, 100, 125, 150, 200, 250, 300, 350, 400, 500, 650, 800];
const STANDARD_UPS_KVA = [1, 2, 3, 6, 10, 15, 20, 30, 40, 60, 80, 100, 120, 160, 200];

function pickStandard(value: number, tiers: number[]): number {
  if (value <= 0) return 0;
  for (const tier of tiers) {
    if (tier >= value) return tier;
  }
  return Math.ceil(value / 50) * 50;
}

export function EstimatorsSection({ lang, onApplySpecToQuote }: EstimatorsSectionProps) {
  const { ref, visible } = useReveal();
  const copy = UI_COPY[lang];
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const [activeTab, setActiveTab] = useState<'power' | 'network'>('power');

  // Tab 1: UPS & Generator Load Estimator
  const [workstations, setWorkstations] = useState(25);
  const [servers, setServers] = useState(3);
  const [hvacTons, setHvacTons] = useState(4);
  const [runtime, setRuntime] = useState<'15m' | '1h' | '4h' | '8h+'>('4h');

  // Tab 2: Network & CCTV Sizing Estimator
  const [drops, setDrops] = useState(48);
  const [cameras, setCameras] = useState(16);
  const [retentionDays, setRetentionDays] = useState<15 | 30 | 60 | 90>(30);

  const powerCalc = useMemo(() => {
    const itKw = workstations * 0.25 + servers * 1.5;
    const hvacKw = hvacTons * 1.2;
    const totalKw = Number((itKw + hvacKw).toFixed(1));

    // 0.8 PF + 25% headroom
    const rawUpsKva = (itKw / 0.8) * 1.25;
    const recUpsKva = pickStandard(rawUpsKva, STANDARD_UPS_KVA);

    const needsGenerator = runtime === '4h' || runtime === '8h+' || hvacTons > 0;
    const rawGenKva = ((totalKw / 0.8) * 1.25);
    const recGenKva = needsGenerator ? pickStandard(rawGenKva, STANDARD_GEN_KVA) : 0;

    let atsRating = '63A';
    if (recGenKva >= 250) atsRating = '400A – 630A';
    else if (recGenKva >= 150) atsRating = '250A';
    else if (recGenKva >= 80) atsRating = '160A';
    else if (recGenKva >= 45) atsRating = '100A';

    return { totalKw, recUpsKva, recGenKva, needsGenerator, atsRating };
  }, [workstations, servers, hvacTons, runtime]);

  const networkCalc = useMemo(() => {
    const totalLinks = drops + cameras;
    const portsWithHeadroom = Math.ceil(totalLinks * 1.2);
    const switches48 = Math.floor(portsWithHeadroom / 48);
    const remPorts = portsWithHeadroom - switches48 * 48;
    const switches24 = remPorts > 0 ? Math.ceil(remPorts / 24) : 0;

    const nvrChannels =
      cameras === 0
        ? 0
        : cameras <= 8
        ? 8
        : cameras <= 16
        ? 16
        : cameras <= 32
        ? 32
        : cameras <= 64
        ? 64
        : 128;

    // ~35 GB / camera / day for H.265+ 4MP/4K 24/7 continuous
    const storageTb = Number(((cameras * retentionDays * 35) / 1000).toFixed(1));
    const patchPanels = Math.max(1, Math.ceil(totalLinks / 24));

    return {
      totalLinks,
      switches48,
      switches24,
      nvrChannels,
      storageTb,
      patchPanels,
    };
  }, [drops, cameras, retentionDays]);

  const handleApplyPowerSpec = () => {
    const services: ServiceId[] = hvacTons > 0 ? ['power', 'hvac'] : ['power'];
    const runtimeLabel =
      copy.estimators.power.runtimes.find((r) => r.id === runtime)?.label ?? runtime;

    const note =
      lang === 'ar'
        ? `[مواصفة حاسبة الطاقة - تقديري] محطات عمل: ${workstations} | خوادم: ${servers} | تكييف حرج: ${hvacTons} طن | مدة التشغيل: ${runtimeLabel} => الحمل: ${powerCalc.totalKw} kW | UPS موصى به: ${powerCalc.recUpsKva} kVA${powerCalc.needsGenerator ? ` | مولد موصى به: ${powerCalc.recGenKva} kVA + لوحة ATS ${powerCalc.atsRating}` : ''}`
        : `[Power Estimator Spec - Estimated] Workstations: ${workstations} | Servers: ${servers} | Critical HVAC: ${hvacTons}T | Runtime: ${runtimeLabel} => Load: ${powerCalc.totalKw} kW | Recommended UPS: ${powerCalc.recUpsKva} kVA${powerCalc.needsGenerator ? ` | Recommended Generator: ${powerCalc.recGenKva} kVA + ATS ${powerCalc.atsRating}` : ''}`;

    onApplySpecToQuote(services, note, copy.estimators.tabPower);
  };

  const handleApplyNetworkSpec = () => {
    const services: ServiceId[] = [];
    if (drops > 0) services.push('networking');
    if (cameras > 0) services.push('cctv');
    if (services.length === 0) services.push('networking');

    const switchSummary = [
      networkCalc.switches48 > 0 ? `${networkCalc.switches48}×48P` : null,
      networkCalc.switches24 > 0 ? `${networkCalc.switches24}×24P` : null,
    ]
      .filter(Boolean)
      .join(' + ');

    const note =
      lang === 'ar'
        ? `[مواصفة حاسبة الشبكات والمراقبة - تقديري] نقاط شبكة: ${drops} | كاميرات IP: ${cameras} | حفظ التسجيلات: ${retentionDays} يوم => سويتشات PoE+: ${switchSummary || '1×24P'} | NVR: ${networkCalc.nvrChannels} قناة | تخزين: ${networkCalc.storageTb} TB | فحص واعتماد هندسي لـ ${networkCalc.totalLinks} نقطة`
        : `[Network & CCTV Estimator Spec - Estimated] Drops: ${drops} | IP Cameras: ${cameras} | Retention: ${retentionDays}d => PoE+ Switches: ${switchSummary || '1×24P'} | NVR: ${networkCalc.nvrChannels}ch | Storage: ${networkCalc.storageTb} TB | Certified Testing: ${networkCalc.totalLinks} links`;

    onApplySpecToQuote(services, note, copy.estimators.tabNetwork);
  };

  const switchDisplay = [
    networkCalc.switches48 > 0 ? `${networkCalc.switches48} × 48-Port` : null,
    networkCalc.switches24 > 0 ? `${networkCalc.switches24} × 24-Port` : null,
  ]
    .filter(Boolean)
    .join(' + ') || '1 × 24-Port';

  return (
    <section
      id="estimators"
      className="relative overflow-hidden bg-[#0B1117] py-16 text-white sm:py-24"
    >
      <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        ref={ref}
        className={`reveal ${visible ? 'reveal-visible' : ''} relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
      >
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/35 bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#E8CA7A] sm:text-sm">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.estimators.eyebrow}</span>
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              {copy.estimators.title}
            </h2>
            <p className="mt-3 text-base text-slate-300 sm:text-lg">
              {copy.estimators.subtitle}
            </p>
          </div>

          {/* Dual Tab Switcher */}
          <div
            role="tablist"
            aria-label={copy.estimators.title}
            className="inline-flex rounded-2xl border border-white/12 bg-[#121A24] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'power'}
              onClick={() => setActiveTab('power')}
              className={`min-h-11 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                activeTab === 'power'
                  ? 'bg-gold-shimmer text-[#0B1117] shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Zap className="h-4 w-4" aria-hidden="true" />
              <span>{copy.estimators.tabPower}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'network'}
              onClick={() => setActiveTab('network')}
              className={`min-h-11 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                activeTab === 'network'
                  ? 'bg-gold-shimmer text-[#0B1117] shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Network className="h-4 w-4" aria-hidden="true" />
              <span>{copy.estimators.tabNetwork}</span>
            </button>
          </div>
        </div>

        {/* Calculator Body */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {activeTab === 'power' ? (
            <>
              {/* Inputs */}
              <div className="space-y-6 rounded-3xl border border-white/10 bg-[#121A24]/95 p-6 shadow-2xl sm:p-8 lg:col-span-7">
                {/* Workstations */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="est-workstations" className="text-sm font-bold text-slate-200">
                      {copy.estimators.power.workstations}
                    </label>
                    <span className="rounded-lg bg-[#C9A24D]/15 px-3 py-1 text-sm font-extrabold text-[#E8CA7A] tabular-nums">
                      {workstations}
                    </span>
                  </div>
                  <input
                    id="est-workstations"
                    type="range"
                    min={0}
                    max={250}
                    step={5}
                    value={workstations}
                    onChange={(e) => setWorkstations(Number(e.target.value))}
                    className="gw-slider mt-3 h-2 w-full cursor-pointer rounded-lg bg-white/15"
                  />
                </div>

                {/* Servers / Racks */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="est-servers" className="text-sm font-bold text-slate-200">
                      {copy.estimators.power.servers}
                    </label>
                    <span className="rounded-lg bg-[#C9A24D]/15 px-3 py-1 text-sm font-extrabold text-[#E8CA7A] tabular-nums">
                      {servers}
                    </span>
                  </div>
                  <input
                    id="est-servers"
                    type="range"
                    min={0}
                    max={30}
                    step={1}
                    value={servers}
                    onChange={(e) => setServers(Number(e.target.value))}
                    className="gw-slider mt-3 h-2 w-full cursor-pointer rounded-lg bg-white/15"
                  />
                </div>

                {/* Critical HVAC Tons */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="est-hvac" className="text-sm font-bold text-slate-200">
                      {copy.estimators.power.hvacTons}
                    </label>
                    <span dir="ltr" className="rounded-lg bg-[#C9A24D]/15 px-3 py-1 text-sm font-extrabold text-[#E8CA7A] tabular-nums whitespace-nowrap">
                      {hvacTons} Ton
                    </span>
                  </div>
                  <input
                    id="est-hvac"
                    type="range"
                    min={0}
                    max={40}
                    step={1}
                    value={hvacTons}
                    onChange={(e) => setHvacTons(Number(e.target.value))}
                    className="gw-slider mt-3 h-2 w-full cursor-pointer rounded-lg bg-white/15"
                  />
                </div>

                {/* Runtime Selector */}
                <div>
                  <div className="text-sm font-bold text-slate-200">
                    {copy.estimators.power.runtime}
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {copy.estimators.power.runtimes.map((opt) => {
                      const active = runtime === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setRuntime(opt.id as '15m' | '1h' | '4h' | '8h+')}
                          className={`min-h-11 rounded-xl border px-3 py-2 text-xs font-bold transition-all active:scale-[0.98] ${
                            active
                              ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0B1117]'
                              : 'border-white/12 bg-white/[0.04] text-slate-200 hover:border-white/25'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <p className="flex items-start gap-2 rounded-xl bg-white/[0.04] p-3 text-xs text-slate-400">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <span>{copy.estimators.disclaimer}</span>
                </p>
              </div>

              {/* Output Panel */}
              <div className="flex flex-col justify-between rounded-3xl border border-[#C9A24D]/35 bg-gradient-to-b from-[#182230] to-[#121A24] p-6 shadow-2xl sm:p-8 lg:col-span-5">
                <div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-[#0B1117]/75 p-4">
                      <div className="text-xs font-semibold text-slate-400">
                        {copy.estimators.power.estLoadKw}
                      </div>
                      <div dir="ltr" className="mt-1.5 text-2xl font-extrabold text-white tabular-nums text-start">
                        {powerCalc.totalKw} kW
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#0B1117]/75 p-4">
                      <div className="text-xs font-semibold text-slate-400">
                        {copy.estimators.power.recUpsKva}
                      </div>
                      <div dir="ltr" className="mt-1.5 text-2xl font-extrabold text-[#E8CA7A] tabular-nums text-start">
                        {powerCalc.recUpsKva} kVA
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 rounded-2xl border border-[#C9A24D]/25 bg-[#0B1117]/80 p-4">
                    <div className="text-xs font-semibold text-slate-400">
                      {copy.estimators.power.recGenKva}
                    </div>
                    {powerCalc.needsGenerator ? (
                      <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                        <span dir="ltr" className="text-3xl font-extrabold text-gold-gradient tabular-nums whitespace-nowrap">
                          {powerCalc.recGenKva} kVA
                        </span>
                        <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs font-bold text-emerald-300">
                          {copy.estimators.power.recAts}: <span dir="ltr" className="inline-block">{powerCalc.atsRating}</span>
                        </span>
                      </div>
                    ) : (
                      <div className="mt-1.5 text-sm font-bold text-emerald-300">
                        {copy.estimators.power.upsOnlyNote}
                      </div>
                    )}
                    <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>{copy.estimators.power.headroomNote}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleApplyPowerSpec}
                  className="mt-6 min-h-12 flex w-full items-center justify-center gap-2 rounded-xl bg-gold-shimmer px-5 py-3.5 text-sm font-bold text-[#0B1117] shadow-lg shadow-[#C9A24D]/25 transition-all hover:brightness-105 active:scale-[0.98] sm:text-base"
                >
                  <span>{copy.estimators.power.cta}</span>
                  <ArrowIcon className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Tab 2 Inputs */}
              <div className="space-y-6 rounded-3xl border border-white/10 bg-[#121A24]/95 p-6 shadow-2xl sm:p-8 lg:col-span-7">
                {/* Network Drops */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="est-drops" className="text-sm font-bold text-slate-200">
                      {copy.estimators.network.drops}
                    </label>
                    <span className="rounded-lg bg-[#C9A24D]/15 px-3 py-1 text-sm font-extrabold text-[#E8CA7A] tabular-nums">
                      {drops}
                    </span>
                  </div>
                  <input
                    id="est-drops"
                    type="range"
                    min={0}
                    max={400}
                    step={4}
                    value={drops}
                    onChange={(e) => setDrops(Number(e.target.value))}
                    className="gw-slider mt-3 h-2 w-full cursor-pointer rounded-lg bg-white/15"
                  />
                </div>

                {/* IP Cameras */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="est-cameras" className="text-sm font-bold text-slate-200">
                      {copy.estimators.network.cameras}
                    </label>
                    <span className="rounded-lg bg-[#C9A24D]/15 px-3 py-1 text-sm font-extrabold text-[#E8CA7A] tabular-nums">
                      {cameras}
                    </span>
                  </div>
                  <input
                    id="est-cameras"
                    type="range"
                    min={0}
                    max={128}
                    step={2}
                    value={cameras}
                    onChange={(e) => setCameras(Number(e.target.value))}
                    className="gw-slider mt-3 h-2 w-full cursor-pointer rounded-lg bg-white/15"
                  />
                </div>

                {/* Retention Days */}
                <div>
                  <div className="text-sm font-bold text-slate-200">
                    {copy.estimators.network.retention}
                  </div>
                  <div className="mt-3 grid grid-cols-4 gap-2.5">
                    {([15, 30, 60, 90] as const).map((days) => {
                      const active = retentionDays === days;
                      return (
                        <button
                          key={days}
                          type="button"
                          onClick={() => setRetentionDays(days)}
                          className={`min-h-11 rounded-xl border px-3 py-2 text-xs font-bold tabular-nums transition-all active:scale-[0.98] sm:text-sm ${
                            active
                              ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0B1117]'
                              : 'border-white/12 bg-white/[0.04] text-slate-200 hover:border-white/25'
                          }`}
                        >
                          {days} {copy.estimators.network.daysUnit}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <p className="flex items-start gap-2 rounded-xl bg-white/[0.04] p-3 text-xs text-slate-400">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <span>{copy.estimators.disclaimer}</span>
                </p>
              </div>

              {/* Tab 2 Output Panel */}
              <div className="flex flex-col justify-between rounded-3xl border border-[#C9A24D]/35 bg-gradient-to-b from-[#182230] to-[#121A24] p-6 shadow-2xl sm:p-8 lg:col-span-5">
                <div className="space-y-3">
                  <div className="rounded-2xl bg-[#0B1117]/75 p-4">
                    <div className="text-xs font-semibold text-slate-400">
                      {copy.estimators.network.recSwitches}
                    </div>
                    <div dir="ltr" className="mt-1 text-xl font-extrabold text-[#E8CA7A] tabular-nums text-start">
                      {switchDisplay} PoE+
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-[#0B1117]/75 p-4">
                      <div className="text-xs font-semibold text-slate-400">
                        {copy.estimators.network.recNvr}
                      </div>
                      <div dir="ltr" className="mt-1 text-xl font-extrabold text-white tabular-nums text-start">
                        {networkCalc.nvrChannels > 0 ? `${networkCalc.nvrChannels} CH` : '—'}
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#0B1117]/75 p-4">
                      <div className="text-xs font-semibold text-slate-400">
                        {copy.estimators.network.estStorage}
                      </div>
                      <div dir="ltr" className="mt-1 text-xl font-extrabold text-white tabular-nums text-start">
                        {networkCalc.storageTb} TB
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-[#C9A24D]/25 bg-[#0B1117]/80 px-4 py-3 text-xs">
                    <span className="font-semibold text-slate-300">
                      {copy.estimators.network.flukeCert}
                    </span>
                    <span className="font-extrabold text-[#E8CA7A] tabular-nums">
                      {networkCalc.totalLinks} • ({networkCalc.patchPanels}U)
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleApplyNetworkSpec}
                  className="mt-6 min-h-12 flex w-full items-center justify-center gap-2 rounded-xl bg-gold-shimmer px-5 py-3.5 text-sm font-bold text-[#0B1117] shadow-lg shadow-[#C9A24D]/25 transition-all hover:brightness-105 active:scale-[0.98] sm:text-base"
                >
                  <span>{copy.estimators.network.cta}</span>
                  <ArrowIcon className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
