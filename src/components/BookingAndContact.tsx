import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  BOOKING_SERVICE_OPTIONS,
  STUDIO_INFO,
  buildWhatsAppUrl,
} from '../data/studioContent';
import {
  buildBookingMailtoUrl,
  dispatchBookingEmail,
  type EmailDispatchResult,
} from '../utils/bookingDispatch';

interface BookingAndContactProps {
  preselectedService: string;
}

interface BookingFormState {
  customerName: string;
  mobileNumber: string;
  vehicleBrand: string;
  vehicleModel: string;
  service: string;
  preferredDate: string;
  message: string;
}

interface BookingErrors {
  customerName?: string;
  mobileNumber?: string;
  vehicleBrand?: string;
  vehicleModel?: string;
  service?: string;
  preferredDate?: string;
}

interface ContactFormState {
  name: string;
  mobile: string;
  message: string;
}

interface ContactErrors {
  name?: string;
  mobile?: string;
  message?: string;
}

function isValidMobile(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 13;
}

export function BookingAndContact({ preselectedService }: BookingAndContactProps) {
  const todayIso = new Date().toISOString().split('T')[0];

  const [booking, setBooking] = useState<BookingFormState>({
    customerName: '',
    mobileNumber: '',
    vehicleBrand: '',
    vehicleModel: '',
    service: preselectedService || 'PPF',
    preferredDate: '',
    message: '',
  });

  const [bookingErrors, setBookingErrors] = useState<BookingErrors>({});
  const [isSendingBooking, setIsSendingBooking] = useState(false);
  const [preparedBooking, setPreparedBooking] = useState<{
    waUrl: string;
    mailtoUrl: string;
    emailResult: EmailDispatchResult;
  } | null>(null);

  const [contact, setContact] = useState<ContactFormState>({
    name: '',
    mobile: '',
    message: '',
  });
  const [contactErrors, setContactErrors] = useState<ContactErrors>({});
  const [isSendingContact, setIsSendingContact] = useState(false);
  const [preparedContact, setPreparedContact] = useState<{
    waUrl: string;
    mailtoUrl: string;
    emailResult: EmailDispatchResult;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setBooking((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validateBooking = (): BookingErrors => {
    const errors: BookingErrors = {};
    if (booking.customerName.trim().length < 2) {
      errors.customerName = 'Please enter your full name.';
    }
    if (!isValidMobile(booking.mobileNumber)) {
      errors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }
    if (booking.vehicleBrand.trim().length < 2) {
      errors.vehicleBrand = 'Please enter your vehicle brand (e.g., BMW, Fortuner, Mercedes).';
    }
    if (booking.vehicleModel.trim().length < 1) {
      errors.vehicleModel = 'Please enter your vehicle model.';
    }
    if (!booking.service) {
      errors.service = 'Please select a detailing service.';
    }
    if (!booking.preferredDate) {
      errors.preferredDate = 'Please choose a preferred appointment date.';
    }
    return errors;
  };

  const handleBookingSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errors = validateBooking();
    setBookingErrors(errors);

    if (Object.keys(errors).length > 0) {
      setPreparedBooking(null);
      return;
    }

    setIsSendingBooking(true);

    const subject = `New Booking: ${booking.service} — ${booking.vehicleBrand.trim()} ${booking.vehicleModel.trim()} (${booking.customerName.trim()})`;
    const plainBody = [
      `Deep Rubbing PB19 — Appointment Booking`,
      ``,
      `Customer Name: ${booking.customerName.trim()}`,
      `Mobile Number: ${booking.mobileNumber.trim()}`,
      `Vehicle Brand: ${booking.vehicleBrand.trim()}`,
      `Vehicle Model: ${booking.vehicleModel.trim()}`,
      `Selected Service: ${booking.service}`,
      `Preferred Date: ${booking.preferredDate}`,
      booking.message.trim() ? `Notes: ${booking.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waText = [
      `Hello *Deep Rubbing PB19 — Detailing Studio*,`,
      `I would like to book an appointment:`,
      ``,
      `*Customer Name:* ${booking.customerName.trim()}`,
      `*Mobile Number:* ${booking.mobileNumber.trim()}`,
      `*Vehicle:* ${booking.vehicleBrand.trim()} ${booking.vehicleModel.trim()}`,
      `*Selected Service:* ${booking.service}`,
      `*Preferred Date:* ${booking.preferredDate}`,
      booking.message.trim() ? `*Notes:* ${booking.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const emailResult = await dispatchBookingEmail(subject, {
      'Customer Name': booking.customerName.trim(),
      'Mobile Number': booking.mobileNumber.trim(),
      'Vehicle Brand': booking.vehicleBrand.trim(),
      'Vehicle Model': booking.vehicleModel.trim(),
      'Selected Service': booking.service,
      'Preferred Date': booking.preferredDate,
      'Additional Message': booking.message.trim() || 'None',
    });

    setPreparedBooking({
      waUrl: buildWhatsAppUrl(waText),
      mailtoUrl: buildBookingMailtoUrl(subject, plainBody),
      emailResult,
    });
    setIsSendingBooking(false);
  };

  const validateContact = (): ContactErrors => {
    const errors: ContactErrors = {};
    if (contact.name.trim().length < 2) {
      errors.name = 'Please enter your name.';
    }
    if (!isValidMobile(contact.mobile)) {
      errors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (contact.message.trim().length < 4) {
      errors.message = 'Please enter your message or vehicle enquiry.';
    }
    return errors;
  };

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errors = validateContact();
    setContactErrors(errors);

    if (Object.keys(errors).length > 0) {
      setPreparedContact(null);
      return;
    }

    setIsSendingContact(true);

    const subject = `Studio Enquiry from ${contact.name.trim()} (${contact.mobile.trim()})`;
    const plainBody = [
      `Deep Rubbing PB19 — Quick Enquiry`,
      ``,
      `Name: ${contact.name.trim()}`,
      `Mobile: ${contact.mobile.trim()}`,
      `Enquiry: ${contact.message.trim()}`,
    ].join('\n');

    const waText = [
      `Hello *Deep Rubbing PB19*,`,
      `*Name:* ${contact.name.trim()}`,
      `*Mobile:* ${contact.mobile.trim()}`,
      `*Enquiry:* ${contact.message.trim()}`,
    ].join('\n');

    const emailResult = await dispatchBookingEmail(subject, {
      Name: contact.name.trim(),
      'Mobile Number': contact.mobile.trim(),
      Enquiry: contact.message.trim(),
    });

    setPreparedContact({
      waUrl: buildWhatsAppUrl(waText),
      mailtoUrl: buildBookingMailtoUrl(subject, plainBody),
      emailResult,
    });
    setIsSendingContact(false);
  };

  return (
    <>
      {/* 13. ONLINE APPOINTMENT BOOKING (EMAIL + WHATSAPP) */}
      <section id="booking" className="relative bg-[#030303] py-24 sm:py-32 border-t border-[#242424]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Editorial Booking Intro */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ED101B] mb-4">
                STUDIO APPOINTMENT BOOKING
              </p>
              <h2 className="font-garamond text-3xl sm:text-5xl font-semibold text-white uppercase leading-[1.08]">
                BOOK YOUR{' '}
                <span className="italic font-normal text-[#FFD500]">DETAILING</span> EXPERIENCE.
              </h2>

              <p className="mt-6 text-[15px] text-[#C8CDD3] leading-relaxed">
                Reserve dedicated bay time for your vehicle at Deep Rubbing PB19, Barnala. Every
                booking submission is sent directly to our studio email{' '}
                <span className="text-white font-medium">{STUDIO_INFO.bookingEmail}</span> and
                prepared for instant WhatsApp confirmation.
              </p>

              <div className="mt-10 pt-8 border-t border-[#242424] space-y-5">
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#FFD500] mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-white">
                      DIRECT STUDIO BOOKING MAIL
                    </h3>
                    <a
                      href={STUDIO_INFO.emailHref}
                      className="inline-block mt-1 text-sm text-[#C8CDD3] hover:text-[#FFD500] transition-colors break-all"
                    >
                      {STUDIO_INFO.bookingEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Calendar className="w-5 h-5 text-[#ED101B] mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-white">
                      INSTANT WHATSAPP DISPATCH
                    </h3>
                    <p className="text-sm text-[#C8CDD3]/80 mt-1 leading-relaxed">
                      Send your vehicle details straight to{' '}
                      <span className="text-white tabular-nums">{STUDIO_INFO.phoneDisplay}</span>{' '}
                      to confirm bay availability.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#FFD500] mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-white">
                      PREFER TO SPEAK DIRECTLY?
                    </h3>
                    <a
                      href={STUDIO_INFO.phoneHref}
                      className="inline-block mt-1 text-base font-medium text-[#FFD500] hover:text-white transition-colors tabular-nums"
                    >
                      Call {STUDIO_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div className="lg:col-span-7 bg-[#101010] border border-[#242424] p-7 sm:p-10">
              <form onSubmit={handleBookingSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Customer Name */}
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-[11px] font-medium tracking-[0.2em] uppercase text-[#C8CDD3] mb-2"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={booking.customerName}
                      onChange={(e) =>
                        setBooking((prev) => ({ ...prev, customerName: e.target.value }))
                      }
                      placeholder="Enter your full name"
                      aria-invalid={Boolean(bookingErrors.customerName)}
                      className={`w-full px-4 py-3.5 bg-[#030303] border text-sm text-white placeholder:text-[#C8CDD3]/40 focus:outline-none focus:border-[#FFD500] transition-colors ${
                        bookingErrors.customerName ? 'border-[#ED101B]' : 'border-[#242424]'
                      }`}
                    />
                    {bookingErrors.customerName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ED101B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{bookingErrors.customerName}</span>
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label
                      htmlFor="booking-mobile"
                      className="block text-[11px] font-medium tracking-[0.2em] uppercase text-[#C8CDD3] mb-2"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="booking-mobile"
                      type="tel"
                      inputMode="tel"
                      value={booking.mobileNumber}
                      onChange={(e) =>
                        setBooking((prev) => ({ ...prev, mobileNumber: e.target.value }))
                      }
                      placeholder="10-digit mobile number"
                      aria-invalid={Boolean(bookingErrors.mobileNumber)}
                      className={`w-full px-4 py-3.5 bg-[#030303] border text-sm text-white placeholder:text-[#C8CDD3]/40 focus:outline-none focus:border-[#FFD500] transition-colors tabular-nums ${
                        bookingErrors.mobileNumber ? 'border-[#ED101B]' : 'border-[#242424]'
                      }`}
                    />
                    {bookingErrors.mobileNumber && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ED101B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{bookingErrors.mobileNumber}</span>
                      </p>
                    )}
                  </div>

                  {/* Vehicle Brand */}
                  <div>
                    <label
                      htmlFor="booking-brand"
                      className="block text-[11px] font-medium tracking-[0.2em] uppercase text-[#C8CDD3] mb-2"
                    >
                      Vehicle Brand *
                    </label>
                    <input
                      id="booking-brand"
                      type="text"
                      value={booking.vehicleBrand}
                      onChange={(e) =>
                        setBooking((prev) => ({ ...prev, vehicleBrand: e.target.value }))
                      }
                      placeholder="e.g., Toyota, BMW, Mahindra"
                      aria-invalid={Boolean(bookingErrors.vehicleBrand)}
                      className={`w-full px-4 py-3.5 bg-[#030303] border text-sm text-white placeholder:text-[#C8CDD3]/40 focus:outline-none focus:border-[#FFD500] transition-colors ${
                        bookingErrors.vehicleBrand ? 'border-[#ED101B]' : 'border-[#242424]'
                      }`}
                    />
                    {bookingErrors.vehicleBrand && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ED101B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{bookingErrors.vehicleBrand}</span>
                      </p>
                    )}
                  </div>

                  {/* Vehicle Model */}
                  <div>
                    <label
                      htmlFor="booking-model"
                      className="block text-[11px] font-medium tracking-[0.2em] uppercase text-[#C8CDD3] mb-2"
                    >
                      Vehicle Model *
                    </label>
                    <input
                      id="booking-model"
                      type="text"
                      value={booking.vehicleModel}
                      onChange={(e) =>
                        setBooking((prev) => ({ ...prev, vehicleModel: e.target.value }))
                      }
                      placeholder="e.g., Fortuner, 3 Series, Thar"
                      aria-invalid={Boolean(bookingErrors.vehicleModel)}
                      className={`w-full px-4 py-3.5 bg-[#030303] border text-sm text-white placeholder:text-[#C8CDD3]/40 focus:outline-none focus:border-[#FFD500] transition-colors ${
                        bookingErrors.vehicleModel ? 'border-[#ED101B]' : 'border-[#242424]'
                      }`}
                    />
                    {bookingErrors.vehicleModel && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ED101B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{bookingErrors.vehicleModel}</span>
                      </p>
                    )}
                  </div>

                  {/* Select Service */}
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-[11px] font-medium tracking-[0.2em] uppercase text-[#C8CDD3] mb-2"
                    >
                      Select Service *
                    </label>
                    <select
                      id="booking-service"
                      value={booking.service}
                      onChange={(e) =>
                        setBooking((prev) => ({ ...prev, service: e.target.value }))
                      }
                      aria-invalid={Boolean(bookingErrors.service)}
                      className={`w-full px-4 py-3.5 bg-[#030303] border text-sm text-white focus:outline-none focus:border-[#FFD500] transition-colors ${
                        bookingErrors.service ? 'border-[#ED101B]' : 'border-[#242424]'
                      }`}
                    >
                      {BOOKING_SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#101010] text-white">
                          {option}
                        </option>
                      ))}
                    </select>
                    {bookingErrors.service && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ED101B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{bookingErrors.service}</span>
                      </p>
                    )}
                  </div>

                  {/* Preferred Appointment Date */}
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-[11px] font-medium tracking-[0.2em] uppercase text-[#C8CDD3] mb-2"
                    >
                      Preferred Appointment Date *
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={todayIso}
                      value={booking.preferredDate}
                      onChange={(e) =>
                        setBooking((prev) => ({ ...prev, preferredDate: e.target.value }))
                      }
                      aria-invalid={Boolean(bookingErrors.preferredDate)}
                      className={`w-full px-4 py-3.5 bg-[#030303] border text-sm text-white focus:outline-none focus:border-[#FFD500] transition-colors tabular-nums [color-scheme:dark] ${
                        bookingErrors.preferredDate ? 'border-[#ED101B]' : 'border-[#242424]'
                      }`}
                    />
                    {bookingErrors.preferredDate && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ED101B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{bookingErrors.preferredDate}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Additional Message */}
                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-[11px] font-medium tracking-[0.2em] uppercase text-[#C8CDD3] mb-2"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="booking-message"
                    rows={3}
                    value={booking.message}
                    onChange={(e) =>
                      setBooking((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share paint condition, vehicle colour, or specific requests (optional)"
                    className="w-full px-4 py-3.5 bg-[#030303] border border-[#242424] text-sm text-white placeholder:text-[#C8CDD3]/40 focus:outline-none focus:border-[#FFD500] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSendingBooking}
                  className="w-full min-h-[52px] inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#ED101B] text-white text-xs font-semibold tracking-[0.22em] uppercase hover:bg-[#c90d16] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {isSendingBooking ? 'SENDING BOOKING...' : 'BOOK YOUR APPOINTMENT'}
                  </span>
                </button>

                {preparedBooking && (
                  <div className="p-5 bg-[#030303] border border-[#FFD500]/50 space-y-4">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FFD500] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs tracking-[0.18em] uppercase text-[#FFD500] font-semibold">
                          BOOKING PREPARED FOR {STUDIO_INFO.bookingEmail.toUpperCase()}
                        </p>
                        <p className="text-sm text-[#C8CDD3] mt-1">
                          {preparedBooking.emailResult.message}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={preparedBooking.mailtoUrl}
                        className="inline-flex items-center gap-2 px-5 py-3 bg-[#FFD500] text-[#030303] text-xs font-semibold tracking-[0.18em] uppercase hover:bg-white transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>SEND VIA EMAIL APP</span>
                      </a>

                      <a
                        href={preparedBooking.waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 border border-[#ED101B] text-white text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#ED101B] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>SEND VIA WHATSAPP</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 12. CONTACT & LOCATION */}
      <section id="contact" className="relative bg-[#101010] py-24 sm:py-32 border-t border-[#242424]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#FFD500] mb-4">
              VISIT THE STUDIO
            </p>
            <h2 className="font-garamond text-3xl sm:text-5xl lg:text-6xl font-semibold text-white uppercase leading-[1.06]">
              YOUR CAR’S NEXT{' '}
              <span className="italic font-normal text-[#ED101B]">DESTINATION.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Studio Details & Quick Actions + Contact Form */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div className="bg-[#030303] border border-[#242424] p-7 sm:p-9 space-y-6">
                <div>
                  <p className="text-[11px] tracking-[0.24em] uppercase text-[#ED101B] mb-2">
                    STUDIO ADDRESS
                  </p>
                  <h3 className="font-garamond text-2xl sm:text-3xl font-semibold text-white">
                    {STUDIO_INFO.brandName} — DETAILING STUDIO
                  </h3>
                  <p className="mt-3 flex items-start gap-3 text-[15px] text-[#C8CDD3] leading-relaxed">
                    <MapPin className="w-5 h-5 text-[#FFD500] mt-0.5 shrink-0" strokeWidth={1.5} />
                    <span>{STUDIO_INFO.fullAddress}</span>
                  </p>
                  <p className="mt-2.5 flex items-center gap-3 text-sm text-[#C8CDD3]">
                    <Mail className="w-4 h-4 text-[#ED101B] shrink-0" strokeWidth={1.5} />
                    <a
                      href={STUDIO_INFO.emailHref}
                      className="hover:text-[#FFD500] transition-colors break-all"
                    >
                      {STUDIO_INFO.bookingEmail}
                    </a>
                  </p>
                </div>

                <div className="pt-5 border-t border-[#242424] grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="min-h-[46px] inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#ED101B] text-white text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#c90d16] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    <span className="tabular-nums">CALL {STUDIO_INFO.phoneDisplay}</span>
                  </a>

                  <a
                    href={buildWhatsAppUrl(
                      'Hello Deep Rubbing PB19, I would like to enquire about automotive detailing services.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] inline-flex items-center justify-center gap-2.5 px-5 py-3 border border-[#FFD500]/60 text-[#FFD500] text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#FFD500] hover:text-[#030303] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WHATSAPP STUDIO</span>
                  </a>

                  <a
                    href={STUDIO_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] inline-flex items-center justify-center gap-2.5 px-5 py-3 border border-[#242424] text-[#C8CDD3] text-xs font-medium tracking-[0.18em] uppercase hover:border-white hover:text-white transition-colors whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4 text-[#ED101B]" />
                    <span>GET DIRECTIONS</span>
                  </a>

                  <a
                    href={STUDIO_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] inline-flex items-center justify-center gap-2.5 px-5 py-3 border border-[#242424] text-[#C8CDD3] text-xs font-medium tracking-[0.18em] uppercase hover:border-[#FFD500] hover:text-white transition-colors whitespace-nowrap"
                  >
                    <Instagram className="w-4 h-4 text-[#FFD500]" />
                    <span>{STUDIO_INFO.instagramHandle}</span>
                  </a>

                  <a
                    href={STUDIO_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm:col-span-2 min-h-[46px] inline-flex items-center justify-center gap-2.5 px-5 py-3 border border-[#242424] text-[#C8CDD3] text-xs font-medium tracking-[0.18em] uppercase hover:border-[#ED101B] hover:text-white transition-colors whitespace-nowrap"
                  >
                    <Facebook className="w-4 h-4 text-[#ED101B]" />
                    <span>
                      FACEBOOK · {STUDIO_INFO.facebookName.toUpperCase()} ({STUDIO_INFO.facebookFollowers.toUpperCase()})
                    </span>
                  </a>
                </div>
              </div>

              {/* Contact Enquiry Form */}
              <div className="bg-[#030303] border border-[#242424] p-7 sm:p-9">
                <h3 className="font-garamond text-2xl font-semibold text-white uppercase mb-1">
                  QUICK ENQUIRY
                </h3>
                <p className="text-xs tracking-[0.16em] uppercase text-[#C8CDD3]/75 mb-6">
                  SENT TO {STUDIO_INFO.bookingEmail.toUpperCase()} &amp; WHATSAPP
                </p>

                <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="sr-only">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={contact.name}
                        onChange={(e) =>
                          setContact((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Your Name *"
                        aria-invalid={Boolean(contactErrors.name)}
                        className={`w-full px-4 py-3 bg-[#101010] border text-sm text-white placeholder:text-[#C8CDD3]/40 focus:outline-none focus:border-[#FFD500] ${
                          contactErrors.name ? 'border-[#ED101B]' : 'border-[#242424]'
                        }`}
                      />
                      {contactErrors.name && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-[#ED101B]">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{contactErrors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-mobile" className="sr-only">
                        Mobile Number
                      </label>
                      <input
                        id="contact-mobile"
                        type="tel"
                        inputMode="tel"
                        value={contact.mobile}
                        onChange={(e) =>
                          setContact((prev) => ({ ...prev, mobile: e.target.value }))
                        }
                        placeholder="Mobile Number *"
                        aria-invalid={Boolean(contactErrors.mobile)}
                        className={`w-full px-4 py-3 bg-[#101010] border text-sm text-white placeholder:text-[#C8CDD3]/40 focus:outline-none focus:border-[#FFD500] tabular-nums ${
                          contactErrors.mobile ? 'border-[#ED101B]' : 'border-[#242424]'
                        }`}
                      />
                      {contactErrors.mobile && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-[#ED101B]">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{contactErrors.mobile}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Your Enquiry
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={contact.message}
                      onChange={(e) =>
                        setContact((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Ask about PPF, Ceramic Coating, pricing, or studio timings *"
                      aria-invalid={Boolean(contactErrors.message)}
                      className={`w-full px-4 py-3 bg-[#101010] border text-sm text-white placeholder:text-[#C8CDD3]/40 focus:outline-none focus:border-[#FFD500] resize-none ${
                        contactErrors.message ? 'border-[#ED101B]' : 'border-[#242424]'
                      }`}
                    />
                    {contactErrors.message && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#ED101B]">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{contactErrors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSendingContact}
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-white text-[#030303] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#FFD500] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isSendingContact ? 'SENDING...' : 'SEND ENQUIRY'}</span>
                  </button>

                  {preparedContact && (
                    <div className="p-4 bg-[#101010] border border-[#FFD500]/50 space-y-3">
                      <p className="text-xs text-[#C8CDD3]">
                        {preparedContact.emailResult.message}
                      </p>
                      <div className="flex flex-wrap items-center gap-4">
                        <a
                          href={preparedContact.mailtoUrl}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#FFD500] hover:text-white whitespace-nowrap"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>EMAIL APP</span>
                        </a>
                        <a
                          href={preparedContact.waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-white hover:text-[#ED101B] whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#ED101B]" />
                          <span>OPEN WHATSAPP</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* Verified Google Maps Location Embed */}
            <div className="lg:col-span-6 flex flex-col bg-[#030303] border border-[#242424] min-h-[420px]">
              <div className="px-6 py-4 border-b border-[#242424] flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#C8CDD3]">
                  <MapPin className="w-4 h-4 text-[#ED101B]" />
                  <span>RAIKOT ROAD · BARNALA, PUNJAB</span>
                </div>
                <a
                  href={STUDIO_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#FFD500] hover:text-white transition-colors whitespace-nowrap"
                >
                  OPEN MAPS
                </a>
              </div>
              <div className="relative flex-1 min-h-[380px]">
                <iframe
                  title="Deep Rubbing PB19 Detailing Studio Location Map — Barnala, Punjab"
                  src={STUDIO_INFO.mapsEmbedUrl}
                  className="w-full h-full min-h-[380px] border-0 grayscale contrast-125 invert-[0.92] hue-rotate-180"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
