import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  Sparkles,
  ArrowUpRight,
  LayoutDashboard,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

interface PricingAndFaqProps {
  onOpenWebApp: () => void;
  pricingRef: React.RefObject<HTMLElement>;
}

export const PricingAndFaq: React.FC<PricingAndFaqProps> = ({
  onOpenWebApp,
  pricingRef,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { pricing } = SITE_CONFIG;
  const soldPct = Math.round(
    ((pricing.totalLaunchSlots - pricing.remainingSlots) / pricing.totalLaunchSlots) * 100
  );

  return (
    <>
      {/* Pricing Section */}
      <section
        id="harga"
        ref={pricingRef}
        className="py-16 sm:py-24 px-4 sm:px-6 max-w-5xl mx-auto"
      >
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="hab-chip mb-3">💖 Harga transparan</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.6rem] text-cocoa leading-tight">
            Lebih murah dari segelas kopi
          </h2>
          <p className="mt-3 text-muted font-semibold text-base sm:text-lg">
            Pakai Web App Habbies gratis kapan saja, atau miliki juga Template Google Sheets 2027
            sekali bayar tanpa langganan bulanan.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Option 1: Free Web App Card */}
          <div className="lg:col-span-5 hab-card p-6 sm:p-7 flex flex-col justify-between bg-white">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-mint-soft text-mint-dark border-2 border-mint/50 rounded-full px-3 py-1 text-xs font-extrabold">
                ⚡ Langsung Pakai
              </span>
              <h3 className="mt-3 font-display font-bold text-2xl text-cocoa">
                Habbies Web App
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-muted">
                Habit tracker beneran langsung di browser HP &amp; laptop. Tanpa daftar akun.
              </p>

              <div className="mt-5 p-4 rounded-2xl bg-mint-soft/65 border-2 border-mint/40">
                <div className="font-display font-bold text-3xl text-mint-dark">Gratis</div>
                <div className="text-xs font-bold text-muted mt-0.5">
                  Selamanya · Data tersimpan di perangkatmu
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm font-bold text-cocoa">
                {[
                  'Tambah, edit, & centang habit harian',
                  'Evolusi 6 tahap kucing chibi Mochi',
                  'Kalender Mood bulanan + catatan harian',
                  'Tracker Resolusi 2027 & Galeri Mochi',
                  'Export/Import JSON & Export CSV ke Sheets',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-mint text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={onOpenWebApp}
              className="hab-btn-mint w-full mt-7 py-3.5 px-5 text-base font-bold inline-flex items-center justify-center gap-2"
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Buka Web App Sekarang</span>
            </button>
          </div>

          {/* Option 2: Featured Google Sheets Bundle Card (Lynk.id) */}
          <div className="lg:col-span-7 hab-card overflow-hidden border-berry/50">
            {/* Gold Bonus Banner */}
            <div className="bg-gradient-to-r from-[#F4C453] via-[#FFD97D] to-[#F4C453] px-5 py-2.5 text-center border-b-2 border-gold/60">
              <span className="font-display font-bold text-xs sm:text-sm text-cocoa inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-berry shrink-0" />
                {pricing.bonusBanner}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-cocoa">
                    Habbies Google Sheets 2027
                  </h3>
                  <p className="text-sm font-semibold text-muted">
                    Sekali bayar, sinkron di Google Drive, akses seumur hidup.
                  </p>
                </div>
                <span className="bg-berry text-white font-display font-bold text-xs px-3 py-1 rounded-full">
                  {pricing.discountLabel}
                </span>
              </div>

              {/* Pink Price Box */}
              <div className="rounded-2xl bg-soft border-2 border-peach p-5">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-display font-bold text-4xl sm:text-5xl text-berry">
                    {pricing.currentPrice}
                  </span>
                  <span className="font-display font-semibold text-lg text-muted line-through">
                    {pricing.normalPrice}
                  </span>
                  <span className="text-xs font-extrabold text-mint-dark bg-white border border-mint/50 px-2.5 py-0.5 rounded-full">
                    Sekali bayar
                  </span>
                </div>

                {/* Slot Progress Bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs font-extrabold text-cocoa mb-1.5">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-mint slot-dot-pulse" />
                      Sisa slot harga launching: {pricing.remainingSlots}/{pricing.totalLaunchSlots}
                    </span>
                    <span className="text-muted">Sudah dibeli ±{pricing.soldCount} orang</span>
                  </div>
                  <div className="h-3 rounded-full bg-white border border-peach overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-berry to-gold"
                      style={{ width: `${Math.max(20, soldPct)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Deliverables Checklist */}
              <ul className="mt-5 space-y-2.5 text-sm font-bold text-cocoa">
                {pricing.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-berry text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Primary Lynk.id CTA */}
              <a
                href={SITE_CONFIG.links.lynkCheckout}
                target="_blank"
                rel="noopener noreferrer"
                className="hab-btn-primary w-full mt-6 py-4 px-6 text-base sm:text-lg font-bold inline-flex items-center justify-center gap-2"
              >
                <span>Ambil Google Sheets · {pricing.currentPrice}</span>
                <ArrowUpRight className="w-5 h-5" />
              </a>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-bold text-muted">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-mint-dark" /> Checkout aman via Lynk.id
                </span>
                <span>•</span>
                <span>QRIS, E-Wallet, Transfer Bank</span>
                <span>•</span>
                <span>Kirim otomatis instan</span>
              </div>

              {/* 3-Tier Price Ladder */}
              <div className="mt-6 pt-5 border-t-2 border-dashed border-line grid grid-cols-3 gap-2">
                {pricing.tiers.map((tier) => (
                  <div
                    key={tier.id}
                    className={`rounded-2xl p-2.5 text-center border-2 ${
                      tier.status === 'active'
                        ? 'bg-soft border-berry shadow-[0_3px_0_#FFD1B8]'
                        : 'bg-cream/60 border-line opacity-75'
                    }`}
                  >
                    <div className="text-[10px] sm:text-[11px] font-extrabold text-muted">
                      {tier.label}
                    </div>
                    <div
                      className={`font-display font-bold text-sm sm:text-base mt-0.5 ${
                        tier.status === 'sold-out'
                          ? 'line-through text-muted'
                          : tier.status === 'active'
                          ? 'text-berry'
                          : 'text-cocoa'
                      }`}
                    >
                      {tier.price}
                    </div>
                    <div className="text-[10px] font-bold text-muted mt-0.5">
                      {tier.status === 'sold-out'
                        ? 'Stok habis'
                        : tier.status === 'active'
                        ? 'Sedang aktif'
                        : tier.quotaLabel}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 sm:py-24 px-4 sm:px-6 max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="hab-chip mb-3">❓ FAQ</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-cocoa">
            Yang sering ditanyain
          </h2>
        </div>

        <div className="space-y-3.5">
          {SITE_CONFIG.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="hab-card-sm overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-soft/45 transition-colors"
                >
                  <span className="font-display font-bold text-base sm:text-lg text-cocoa">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-berry shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm sm:text-base font-semibold text-muted leading-relaxed border-t border-line/70">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};
