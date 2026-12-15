import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  LayoutDashboard,
  ShieldCheck,
  Ticket,
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { KikoCatRig } from '../cat/KikoCatRig';

interface TicketPricingAndFaqProps {
  onOpenWebApp: () => void;
}

export const TicketPricingAndFaq: React.FC<TicketPricingAndFaqProps> = ({
  onOpenWebApp,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { pricing } = SITE_CONFIG;
  const soldPct = Math.round(
    ((pricing.totalLaunchSlots - pricing.remainingSlots) / pricing.totalLaunchSlots) * 100
  );

  return (
    <>
      {/* Ticket-Stub Pricing Section */}
      <section id="harga" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold bg-tangerine-soft border-2 border-ink px-3 py-1 rounded-lg shadow-[3px_3px_0_#16192C] mb-3">
            <Ticket className="w-3.5 h-3.5 text-tangerine-deep" />
            PILIH PASS HABBIES-MU
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
            Mulai gratis di Web App, atau lengkapi dengan Sheets 2027
          </h2>
          <p className="mt-3 text-slateink font-semibold text-base sm:text-lg">
            Tanpa biaya langganan bulanan. Sekali ambil, jadi milikmu selamanya.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-7 items-stretch">
          {/* Ticket 1: Free Web App Pass (5 cols) */}
          <div className="lg:col-span-5 sticker-card overflow-hidden flex flex-col justify-between bg-white">
            <div className="bg-matcha-soft border-b-[2.5px] border-ink px-6 py-4 flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-ink">PASS #01 · FREE FOREVER</span>
              <span className="font-mono text-xs font-bold bg-matcha text-white border-2 border-ink px-2.5 py-0.5 rounded-md">
                RP 0
              </span>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">
                  Habbies Web App
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-slateink">
                  Habit tracker interaktif siap pakai langsung di browser HP &amp; laptop.
                </p>

                <div className="my-5 p-4 rounded-2xl bg-paper border-2 border-ink">
                  <div className="font-display font-extrabold text-4xl text-matcha-deep">Gratis</div>
                  <div className="font-mono text-xs font-bold text-slateink mt-1">
                    TANPA LOGIN · AUTO-SAVE LOKAL
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm font-bold text-ink">
                  {[
                    'Tambah, edit, & centang habit harian',
                    'Evolusi 6 form Kiko + mode meleleh 0%',
                    'Kalender Mood bulanan + catatan refleksi',
                    'Tracker Resolusi 2027 & Galeri Kiko',
                    'Export/Import JSON & Export CSV ke Sheets',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 w-5 h-5 rounded-md bg-matcha border-2 border-ink text-white flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 ticket-divider">
                <button
                  type="button"
                  onClick={onOpenWebApp}
                  className="pop-btn pop-btn-matcha w-full py-3.5 px-5 text-base inline-flex items-center justify-center gap-2"
                >
                  <LayoutDashboard className="w-5 h-5" />
                  <span>Buka Web App Sekarang</span>
                </button>
              </div>
            </div>
          </div>

          {/* Ticket 2: Featured Google Sheets 2027 Pass (7 cols) */}
          <div className="lg:col-span-7 sticker-card overflow-hidden flex flex-col justify-between bg-white">
            {/* Bold Butter Top Strip */}
            <div className="bg-butter border-b-[2.5px] border-ink px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-ink">
                PASS #02 · BUNDLE GOOGLE SHEETS 2027
              </span>
              <span className="font-mono text-xs font-bold bg-tangerine text-white border-2 border-ink px-2.5 py-0.5 rounded-md rotate-1">
                {pricing.discountLabel}
              </span>
            </div>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">
                  Habbies Google Sheets 2027
                </h3>
                <p className="mt-1 text-sm font-semibold text-slateink">
                  {pricing.bonusBanner}
                </p>

                {/* Price + Scarcity Meter Box */}
                <div className="my-5 p-5 rounded-2xl bg-butter-soft border-2 border-ink shadow-[4px_4px_0_#16192C]">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-display font-extrabold text-4xl sm:text-5xl text-ink">
                      {pricing.currentPrice}
                    </span>
                    <span className="font-mono text-lg font-bold text-slateink line-through">
                      {pricing.normalPrice}
                    </span>
                    <span className="font-mono text-xs font-bold bg-matcha-soft border-2 border-ink px-2.5 py-0.5 rounded-lg text-ink">
                      SEKALI BAYAR
                    </span>
                  </div>

                  {/* Slot Progress */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between font-mono text-xs font-bold text-ink mb-1.5">
                      <span>
                        SLOT LAUNCHING: {pricing.remainingSlots}/{pricing.totalLaunchSlots}
                      </span>
                      <span className="text-tangerine-deep">±{pricing.soldCount} TERJUAL</span>
                    </div>
                    <div className="h-3.5 bg-white border-2 border-ink rounded-full overflow-hidden p-0.5">
                      <div
                        className="h-full rounded-full bg-tangerine"
                        style={{ width: `${Math.max(25, soldPct)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Deliverables */}
                <ul className="space-y-2.5 text-sm font-bold text-ink">
                  {pricing.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 w-5 h-5 rounded-md bg-butter border-2 border-ink text-ink flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* 3-Step Horizontal Tier Strip */}
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {pricing.tiers.map((tier) => (
                    <div
                      key={tier.id}
                      className={`rounded-xl border-2 border-ink p-2.5 text-center ${
                        tier.status === 'active'
                          ? 'bg-butter shadow-[3px_3px_0_#16192C]'
                          : 'bg-paper opacity-75'
                      }`}
                    >
                      <div className="font-mono text-[10px] font-bold text-slateink uppercase">
                        {tier.label}
                      </div>
                      <div
                        className={`font-display font-extrabold text-sm sm:text-base mt-0.5 ${
                          tier.status === 'sold-out' ? 'line-through text-slateink' : 'text-ink'
                        }`}
                      >
                        {tier.price}
                      </div>
                      <div className="font-mono text-[10px] font-bold text-slateink">
                        {tier.status === 'sold-out'
                          ? 'HABIS'
                          : tier.status === 'active'
                          ? 'AKTIF'
                          : tier.quotaLabel}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ticket Tear Line + Lynk.id Checkout CTA */}
              <div className="mt-6 pt-5 ticket-divider">
                <a
                  href={SITE_CONFIG.links.lynkCheckout}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pop-btn pop-btn-tangerine w-full py-4 px-6 text-base sm:text-lg inline-flex items-center justify-center gap-2"
                >
                  <span>Ambil Google Sheets via Lynk.id · {pricing.currentPrice}</span>
                  <ArrowUpRight className="w-5 h-5" />
                </a>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11px] font-bold text-slateink">
                  <span className="inline-flex items-center gap-1 text-matcha-deep">
                    <ShieldCheck className="w-3.5 h-3.5" /> LYNK.ID CHECKOUT
                  </span>
                  <span>•</span>
                  <span>QRIS / E-WALLET / BANK</span>
                  <span>•</span>
                  <span>KIRIM INSTAN</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Comic FAQ Board */}
      <section
        id="faq"
        className="py-16 sm:py-24 px-4 sm:px-6 border-t-[2.5px] border-ink bg-cobalt-soft/40"
      >
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Kiko Guide Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 sticker-card p-6 bg-white text-center lg:text-left">
            <span className="inline-flex font-mono text-xs font-bold bg-butter border-2 border-ink px-2.5 py-0.5 rounded-lg">
              ❓ FAQ BOARD
            </span>
            <h2 className="mt-3 font-display font-extrabold text-3xl text-ink leading-tight">
              Masih ada yang bikin penasaran?
            </h2>
            <p className="mt-2 text-sm font-semibold text-slateink">
              Kiko sudah merangkum pertanyaan paling sering soal Web App, Google Sheets, dan cara
              pakainya.
            </p>
            <div className="mt-5 flex justify-center">
              <div className="p-3 rounded-2xl bg-cobalt-soft border-2 border-ink">
                <KikoCatRig stage={3} size={155} />
              </div>
            </div>
          </div>

          {/* Right Expandable FAQ Stack */}
          <div className="lg:col-span-8 space-y-3.5">
            {SITE_CONFIG.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="sticker-card-sm overflow-hidden bg-white">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-butter-soft/60 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold bg-ink text-butter w-7 h-7 rounded-lg flex items-center justify-center shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="font-display font-bold text-base sm:text-lg text-ink">
                        {faq.q}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-ink shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 text-sm sm:text-base font-semibold text-slateink leading-relaxed border-t-2 border-dashed border-ink/20 bg-paper/60">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
