import { ASSETS } from '../assets';
import { Button } from '../components/common/Button';
import { ArrowRightIcon } from '../components/common/Icons';
import { PhotoImage } from '../components/common/PhotoImage';
import { HERO_TRUST_STATS } from '../data/navigation';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0B0D10] pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-28"
    >
      {/* Architectural Grid & Ambient Gold Glow */}
      <div className="hero-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#D4AF37]/15 blur-[120px]" />

      <img
        src={ASSETS.nexusLogo}
        alt="Nexus Developers & Infra logo"
        className="relative mx-auto mb-8 w-64 sm:w-80"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Eyebrow Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#12151A]/90 px-4 py-1.5 text-xs font-medium tracking-[0.14em] text-[#F5D77F] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
            Building Today &nbsp;|&nbsp; Developing Tomorrow
          </div>

          {/* Bold Editorial Headline */}
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl lg:leading-[1.06]">
            Engineering the <br className="hidden sm:block" />
            <span className="text-gold-gradient">Groundwork of Tomorrow.</span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg lg:text-xl">
            Hosur &amp; Krishnagiri&rsquo;s trusted engineering partner
            delivering precision across{' '}
            <span className="font-medium text-white">Earthworks</span>,{' '}
            <span className="font-medium text-white">
              Weighbridge-Verified Material Supply
            </span>
            , and{' '}
            <span className="font-medium text-white">Civil Construction</span>.
          </p>

          {/* Dual CTAs */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              href="#divisions"
              variant="gold"
              className="w-full px-8 py-3.5 text-sm sm:w-auto"
            >
              Explore 3 Divisions
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
            <Button
              href="#materials"
              variant="outline-dark"
              className="w-full px-8 py-3.5 text-sm sm:w-auto"
            >
              Order Materials
            </Button>
          </div>
        </div>

        {/* Key Trust Strip */}
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-3 sm:mt-20 sm:gap-4 lg:grid-cols-4">
          {HERO_TRUST_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-[#12151A]/80 p-5 text-center backdrop-blur"
            >
              <div className="text-2xl font-bold text-[#F5D77F] sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium tracking-wide text-slate-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="zoom relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-3xl px-0">
        <PhotoImage
          src={ASSETS.banner}
          dataPic="banner"
          alt="Excavator and bulldozer drawing"
          className="w-full"
        />
      </div>
    </section>
  );
}
