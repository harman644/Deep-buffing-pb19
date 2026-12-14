import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  HOME_SERVICE_DATA,
  STUDIO_IMAGES,
  STUDIO_INFO,
  buildWhatsAppUrl,
} from '../data/studioContent';
import {
  buildBookingMailtoUrl,
  dispatchBookingEmail,
  type EmailDispatchResult,
} from '../utils/bookingDispatch';
import { StudioImage } from './StudioMedia';
import type { PageView } from './HeroSection';

interface HomeServicePageProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
  onSelectService: (serviceValue: string) => void;
}

interface HomeBookingState {
  name: string;
  mobile: string;
  vehicle: string;
  address: string;
  packageName: string;
  preferredDate: string;
}

interface HomeBookingErrors {
  name?: string;
  mobile?: string;
  vehicle?: string;
  address?: string;
  preferredDate?: string;
}

export function HomeServicePage({
  onNavigate,
  onSelectService,
}: HomeServicePageProps) {
  const todayIso = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState<HomeBookingState>({
    name: '',
    mobile: '',
    vehicle: '',
    address: '',
    packageName: HOME_SERVICE_DATA.packages[0].title,
    preferredDate: '',
  });
  const [errors, setErrors] = useState<HomeBookingErrors>({});
  const [isSending, setIsSending] = useState(false);
  const [dispatchResult, setDispatchResult] = useState<{
    waUrl: string;
    mailtoUrl: string;
    emailResult: EmailDispatchResult;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: HomeBookingErrors = {};

    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const digits = form.mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (form.vehicle.trim().length < 2) {
      nextErrors.vehicle = 'Please enter your car brand and model.';
    }
    if (form.address.trim().length < 4) {
      nextErrors.address = 'Please enter your Barnala locality or home address.';
    }
    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setDispatchResult(null);
      return;
    }

    setIsSending(true);

    const subject = `Home Service Booking: ${form.packageName} — ${form.vehicle.trim()} (${form.name.trim()})`;
    const plainBody = [
      `Deep Rubbing PB19 — Home Service Booking`,
      ``,
      `Name: ${form.name.trim()}`,
      `Mobile: ${form.mobile.trim()}`,
      `Vehicle: ${form.vehicle.trim()}`,
      `Home Address / Locality: ${form.address.trim()}`,
      `Doorstep Service: ${form.packageName}`,
      `Preferred Date: ${form.preferredDate}`,
    ].join('\n');

    const waMsg = [
      `Hello *Deep Rubbing PB19 — Home Service Request*,`,
      ``,
      `*Name:* ${form.name.trim()}`,
      `*Mobile:* ${form.mobile.trim()}`,
      `*Vehicle:* ${form.vehicle.trim()}`,
      `*Home Address / Locality:* ${form.address.trim()}`,
      `*Doorstep Service:* ${form.packageName}`,
      `*Preferred Date:* ${form.preferredDate}`,
    ].join('\n');

    const emailResult = await dispatchBookingEmail(subject, {
      'Customer Name': form.name.trim(),
      'Mobile Number': form.mobile.trim(),
      Vehicle: form.vehicle.trim(),
      'Home Address / Locality': form.address.trim(),
      'Doorstep Package': form.packageName,
      'Preferred Date': form.preferredDate,
    });

    setDispatchResult({
      waUrl: buildWhatsAppUrl(waMsg),
      mailtoUrl: buildBookingMailtoUrl(subject, plainBody),
      emailResult,
    });
    setIsSending(false);
  };

  return (
    <div className="min-h-screen bg-[#030303] pt-28 pb-24">
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 border-b border-[#242424]">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#C8CDD3] hover:text-[#FFD500] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#ED101B]" />
          <span>BACK TO STUDIO HOME</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0.9, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#FFD500] mb-4">
                {HOME_SERVICE_DATA.subtitle}
              </p>

              <h1 className="font-garamond text-4xl sm:text-6xl lg:text-7xl font-semibold text-white uppercase leading-[1.02]">
                HOME <span className="italic font-normal text-[#ED101B]">SERVICE</span>
              </h1>

              <p className="mt-4 font-garamond text-2xl sm:text-3xl text-[#C8CDD3] uppercase">
                {HOME_SERVICE_DATA.headline}
              </p>

              <p className="mt-6 text-[15px] sm:text-base text-[#C8CDD3] leading-relaxed max-w-2xl">
                {HOME_SERVICE_DATA.intro}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#home-service-form"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#ED101B] text-white text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#c90d16] transition-colors whitespace-nowrap"
              >
                <span>REQUEST HOME VISIT</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Hello Deep Rubbing PB19, I would like to book Home Service car care in Barnala.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 border border-[#FFD500]/60 text-[#FFD500] text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#FFD500] hover:text-[#030303] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WHATSAPP HOME VISIT</span>
              </a>

              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-4 border border-[#242424] text-[#C8CDD3] text-xs font-medium tracking-[0.18em] uppercase hover:border-white hover:text-white transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#ED101B]" />
                <span>{STUDIO_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          {/* Visual & 3-Step Doorstep Process */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative flex-1 min-h-[260px] border border-[#242424] bg-[#101010] overflow-hidden group">
              <StudioImage
                src={STUDIO_IMAGES.importedProducts}
                alt="Portable studio detailing equipment and microfiber care kit for Deep Rubbing PB19 home service"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030303]/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5">
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#FFD500]">
                  PORTABLE STUDIO KIT
                </p>
                <p className="font-garamond text-xl text-white mt-0.5">
                  Imported Formulations &amp; Trained Specialists
                </p>
              </div>
            </div>

            <div className="bg-[#101010] border border-[#242424] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] tracking-[0.22em] uppercase text-[#C8CDD3]">
                  HOW HOME SERVICE WORKS
                </span>
                <Home className="w-4 h-4 text-[#FFD500]" strokeWidth={1.5} />
              </div>

              <div className="space-y-3">
                {HOME_SERVICE_DATA.steps.map((s) => (
                  <div
                    key={s.step}
                    className="flex items-start gap-3 pb-3 border-b border-[#242424] last:border-b-0 last:pb-0"
                  >
                    <span className="font-garamond italic text-lg text-[#ED101B] tabular-nums shrink-0">
                      {s.step}
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.14em] uppercase text-white">
                        {s.title}
                      </p>
                      <p className="text-xs text-[#C8CDD3]/80 mt-0.5 leading-relaxed">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Numbered Doorstep Options (01 – 06) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ED101B] mb-3">
              AVAILABLE AT YOUR RESIDENCE OR OFFICE
            </p>
            <h2 className="font-garamond text-3xl sm:text-5xl font-semibold text-white uppercase leading-[1.08]">
              DOORSTEP{' '}
              <span className="italic font-normal text-[#FFD500]">TREATMENT MENU.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#C8CDD3] leading-relaxed">
            Serving Barnala city, Raikot Road, and nearby areas with punctual doorstep care and
            studio pickup convenience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOME_SERVICE_DATA.packages.map((pkg, idx) => (
            <motion.article
              key={pkg.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="bg-[#101010] border border-[#242424] hover:border-[#FFD500]/65 transition-colors p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#242424]">
                  <span className="font-garamond italic text-3xl text-[#FFD500] tabular-nums">
                    {pkg.number}
                  </span>
                  <span className="text-[10px] tracking-[0.22em] uppercase text-[#ED101B]">
                    HOME VISIT
                  </span>
                </div>

                <h3 className="font-garamond text-2xl font-semibold text-white uppercase leading-snug">
                  {pkg.title}
                </h3>

                <p className="mt-3 text-sm text-[#C8CDD3] leading-relaxed">
                  {pkg.description}
                </p>

                <ul className="mt-6 pt-5 border-t border-[#242424] space-y-2">
                  {pkg.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-xs text-[#C8CDD3]">
                      <Check className="w-3.5 h-3.5 text-[#FFD500] shrink-0" strokeWidth={2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#242424]">
                <button
                  type="button"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, packageName: pkg.title }));
                    document
                      .getElementById('home-service-form')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#FFD500] hover:text-white transition-colors cursor-pointer"
                >
                  <span>SELECT THIS HOME PACKAGE</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#ED101B]" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Dedicated Home Service Request Form */}
      <section
        id="home-service-form"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-[#101010] border border-[#242424] p-7 sm:p-12">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ED101B] mb-3">
                BOOK A DOORSTEP VISIT
              </p>
              <h2 className="font-garamond text-3xl sm:text-4xl font-semibold text-white uppercase leading-tight">
                SCHEDULE YOUR{' '}
                <span className="italic font-normal text-[#FFD500]">HOME SERVICE</span>
              </h2>
              <p className="mt-4 text-sm text-[#C8CDD3] leading-relaxed">
                Enter your address in Barnala, vehicle details, and preferred date. Bookings are
                sent straight to{' '}
                <span className="text-white font-medium">{STUDIO_INFO.bookingEmail}</span> and
                prepared for WhatsApp confirmation.
              </p>
            </div>

            <div className="space-y-3 pt-6 border-t border-[#242424] text-xs text-[#C8CDD3]">
              <p className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#FFD500] shrink-0" />
                <span>Coverage: Barnala City, Raikot Road &amp; Nearby Sectors</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#ED101B] shrink-0" />
                <a href={STUDIO_INFO.emailHref} className="hover:text-[#FFD500] transition-colors">
                  {STUDIO_INFO.bookingEmail}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FFD500] shrink-0" />
                <span>Direct Helpline: {STUDIO_INFO.phoneDisplay}</span>
              </p>
              <button
                type="button"
                onClick={() => onSelectService('Home Service')}
                className="pt-2 inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#FFD500] hover:text-white cursor-pointer"
              >
                <span>OR USE MAIN STUDIO BOOKING FORM</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="hs-name"
                  className="block text-[11px] tracking-[0.18em] uppercase text-[#C8CDD3] mb-2"
                >
                  Customer Name *
                </label>
                <input
                  id="hs-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className={`w-full px-4 py-3.5 bg-[#030303] border text-sm text-white placeholder:text-[#C8CDD3]/40 focus:outline-none focus:border-[#FFD500] ${
                    errors.name ? 'border-[#ED101B]' : 'border-[#242424]'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ED101B]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="hs-mobile"
                  className="block text-[11px] tracking-[0.18em] uppercase text-[#C8CDD3] mb-2"
                >
                  Mobile Number *
                </label>
                <input
                  id="hs-mobile"
                  type="tel"
                  inputMode="tel"
                  value={form.mobile}
                  onChange={(e) => setForm((p) => ({ ...p, mobile: e.target.value }))}
                  placeholder="10-digit mobile number"
                  aria-invalid={Boolean(errors.mobile)}
                  className={`w-full px-4 py-3.5 bg-[#030303] border text-sm text-white placeholder:text-[#C8CDD3]/40 focus:outline-none focus:border-[#FFD500] tabular-nums ${
                    errors.mobile ? 'border-[#ED101B]' : 'border-[#242424]'
                  }`}
                />
                {errors.mobile && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ED101B]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.mobile}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="hs-vehicle"
                  className="block text-[11px] tracking-[0.18em] uppercase text-[#C8CDD3] mb-2"
                >
                  Vehicle Brand &amp; Model *
                </label>
                <input
                  id="hs-vehicle"
                  type="text"
                  value={form.vehicle}
                  onChange={(e) => setForm((p) => ({ ...p, vehicle: e.target.value }))}
                  placeholder="e.g., Toyota Fortuner, Hyundai Creta"
                  aria-invalid={Boolean(errors.vehicle)}
                  className={`w-full px-4 py-3.5 bg-[#030303] border text-sm text-white placeholder:text-[#C8CDD3]/40 focus:outline-none focus:border-[#FFD500] ${
                    errors.vehicle ? 'border-[#ED101B]' : 'border-[#242424]'
                  }`}
                />
                {errors.vehicle && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ED101B]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.vehicle}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="hs-date"
                  className="block text-[11px] tracking-[0.18em] uppercase text-[#C8CDD3] mb-2"
                >
                  Preferred Visit Date *
                </label>
                <input
                  id="hs-date"
                  type="date"
                  min={todayIso}
                  value={form.preferredDate}
                  onChange={(e) => setForm((p) => ({ ...p, preferredDate: e.target.value }))}
                  aria-invalid={Boolean(errors.preferredDate)}
                  className={`w-full px-4 py-3.5 bg-[#030303] border text-sm text-white focus:outline-none focus:border-[#FFD500] tabular-nums [color-scheme:dark] ${
                    errors.preferredDate ? 'border-[#ED101B]' : 'border-[#242424]'
                  }`}
                />
                {errors.preferredDate && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ED101B]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.preferredDate}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="hs-package"
                className="block text-[11px] tracking-[0.18em] uppercase text-[#C8CDD3] mb-2"
              >
                Doorstep Service Package *
              </label>
              <select
                id="hs-package"
                value={form.packageName}
                onChange={(e) => setForm((p) => ({ ...p, packageName: e.target.value }))}
                className="w-full px-4 py-3.5 bg-[#030303] border border-[#242424] text-sm text-white focus:outline-none focus:border-[#FFD500]"
              >
                {HOME_SERVICE_DATA.packages.map((pkg) => (
                  <option key={pkg.number} value={pkg.title} className="bg-[#101010] text-white">
                    {pkg.number} — {pkg.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="hs-address"
                className="block text-[11px] tracking-[0.18em] uppercase text-[#C8CDD3] mb-2"
              >
                Home Address / Barnala Locality *
              </label>
              <textarea
                id="hs-address"
                rows={2}
                value={form.address}
                onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
                placeholder="House No., Street / Sector, Landmark in Barnala"
                aria-invalid={Boolean(errors.address)}
                className={`w-full px-4 py-3 bg-[#030303] border text-sm text-white placeholder:text-[#C8CDD3]/40 focus:outline-none focus:border-[#FFD500] resize-none ${
                  errors.address ? 'border-[#ED101B]' : 'border-[#242424]'
                }`}
              />
              {errors.address && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ED101B]">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.address}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="w-full min-h-[50px] inline-flex items-center justify-center gap-3 px-6 py-4 bg-[#ED101B] text-white text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#c90d16] disabled:opacity-60 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{isSending ? 'SENDING BOOKING...' : 'BOOK HOME SERVICE'}</span>
            </button>

            {dispatchResult && (
              <div className="p-4 bg-[#030303] border border-[#FFD500]/50 space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FFD500] mt-0.5 shrink-0" />
                  <p className="text-xs text-[#C8CDD3]">{dispatchResult.emailResult.message}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={dispatchResult.mailtoUrl}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FFD500] text-[#030303] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-white transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>SEND VIA EMAIL APP</span>
                  </a>
                  <a
                    href={dispatchResult.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#ED101B] text-white text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#ED101B] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>OPEN WHATSAPP</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
