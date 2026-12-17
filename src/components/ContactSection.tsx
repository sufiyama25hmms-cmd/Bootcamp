import { useRef, useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Phone } from 'lucide-react';
import { CONTACT_CONFIG, type UserRole } from '../data/loadlinkContent';

interface ContactSectionProps {
  role: UserRole;
  onRoleChange: (role: UserRole) => void;
}

interface FormValues {
  name: string;
  businessName: string;
  phone: string;
  pickup: string;
  destination: string;
  goodsDetails: string;
  vehicleType: string;
  preferredDate: string;
  operatingArea: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  businessName: '',
  phone: '',
  pickup: '',
  destination: '',
  goodsDetails: '',
  vehicleType: '',
  preferredDate: '',
  operatingArea: '',
};

const inputBaseClass =
  'w-full min-h-[48px] px-3.5 py-2.5 rounded-[8px] border bg-white text-base text-[#0F172A] placeholder:text-slate-400 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-[#0F172A]';

export function ContactSection({ role, onRoleChange }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedLink, setPreparedLink] = useState<{ url: string; message: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const hiddenAnchorRef = useRef<HTMLAnchorElement | null>(null);

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (preparedLink) {
      setPreparedLink(null);
      setCopied(false);
    }
  };

  const handleRoleSwitch = (nextRole: UserRole) => {
    onRoleChange(nextRole);
    setErrors({});
    setPreparedLink(null);
    setCopied(false);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }

    const digitsOnly = values.phone.replace(/\D/g, '');
    if (!values.phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (!values.vehicleType.trim()) {
      nextErrors.vehicleType = 'Please specify the vehicle type.';
    }

    if (role === 'business') {
      if (!values.businessName.trim()) {
        nextErrors.businessName = 'Please enter your business name.';
      }
      if (!values.pickup.trim()) {
        nextErrors.pickup = 'Please enter the pickup location.';
      }
      if (!values.destination.trim()) {
        nextErrors.destination = 'Please enter the destination.';
      }
      if (!values.goodsDetails.trim()) {
        nextErrors.goodsDetails = 'Please describe the goods.';
      }
      if (!values.preferredDate.trim()) {
        nextErrors.preferredDate = 'Please choose a preferred date.';
      }
    } else {
      if (!values.operatingArea.trim()) {
        nextErrors.operatingArea = 'Please enter your operating area.';
      }
    }

    return nextErrors;
  };

  const buildWhatsAppMessage = () => {
    if (role === 'business') {
      return [
        'LoadLink Transport Enquiry (Business)',
        `Name: ${values.name.trim()}`,
        `Business name: ${values.businessName.trim()}`,
        `Phone: ${values.phone.trim()}`,
        `Pickup: ${values.pickup.trim()}`,
        `Destination: ${values.destination.trim()}`,
        `Goods details: ${values.goodsDetails.trim()}`,
        `Vehicle type: ${values.vehicleType.trim()}`,
        `Preferred date: ${values.preferredDate.trim()}`,
      ].join('\n');
    }

    return [
      'LoadLink Partner Enquiry (Truck owner)',
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Vehicle type: ${values.vehicleType.trim()}`,
      `Operating area: ${values.operatingArea.trim()}`,
    ].join('\n');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const element = document.getElementById(`field-${firstErrorField}`);
      element?.focus();
      return;
    }

    const message = buildWhatsAppMessage();
    const cleanedWhatsApp = CONTACT_CONFIG.whatsappNumber.replace(/\D/g, '');
    const encoded = encodeURIComponent(message);
    const url = cleanedWhatsApp
      ? `https://wa.me/${cleanedWhatsApp}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;

    setPreparedLink({ url, message });
    setCopied(false);

    if (hiddenAnchorRef.current) {
      hiddenAnchorRef.current.href = url;
      hiddenAnchorRef.current.click();
    }
  };

  const handleCopyMessage = async () => {
    if (!preparedLink) return;
    try {
      await navigator.clipboard.writeText(preparedLink.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-16 bg-slate-50 py-14 sm:py-20">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#0F172A] tracking-tight">
              Share Your Vehicle Requirement
            </h2>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 p-5 sm:p-8 rounded-[8px] bg-white border border-slate-200 shadow-sm"
            >
              <div className="mb-5">
                <span id="role-label" className="block text-sm font-medium text-[#0F172A] mb-2">
                  I am a
                </span>
                <div
                  role="group"
                  aria-labelledby="role-label"
                  className="grid grid-cols-2 gap-2 p-1 rounded-[8px] bg-slate-100 border border-slate-200"
                >
                  <button
                    type="button"
                    aria-pressed={role === 'business'}
                    onClick={() => handleRoleSwitch('business')}
                    className={`min-h-[48px] px-3 py-2 text-sm font-semibold rounded-[6px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0F172A] ${
                      role === 'business'
                        ? 'bg-[#0F172A] text-white shadow-sm'
                        : 'text-[#0F172A] hover:bg-white/70'
                    }`}
                  >
                    Business
                  </button>
                  <button
                    type="button"
                    aria-pressed={role === 'truck_owner'}
                    onClick={() => handleRoleSwitch('truck_owner')}
                    className={`min-h-[48px] px-3 py-2 text-sm font-semibold rounded-[6px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0F172A] ${
                      role === 'truck_owner'
                        ? 'bg-[#0F172A] text-white shadow-sm'
                        : 'text-[#0F172A] hover:bg-white/70'
                    }`}
                  >
                    Truck owner
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label htmlFor="field-name" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                    Name
                  </label>
                  <input
                    id="field-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`${inputBaseClass} ${errors.name ? 'border-red-600' : 'border-slate-300'}`}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-sm text-red-700">
                      {errors.name}
                    </p>
                  )}
                </div>

                {role === 'business' && (
                  <div>
                    <label
                      htmlFor="field-businessName"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      Business name
                    </label>
                    <input
                      id="field-businessName"
                      name="businessName"
                      type="text"
                      autoComplete="organization"
                      value={values.businessName}
                      onChange={(e) => handleFieldChange('businessName', e.target.value)}
                      aria-invalid={Boolean(errors.businessName)}
                      aria-describedby={errors.businessName ? 'error-businessName' : undefined}
                      className={`${inputBaseClass} ${
                        errors.businessName ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.businessName && (
                      <p id="error-businessName" className="mt-1.5 text-sm text-red-700">
                        {errors.businessName}
                      </p>
                    )}
                  </div>
                )}

                <div>
                  <label htmlFor="field-phone" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                    Phone
                  </label>
                  <input
                    id="field-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className={`${inputBaseClass} ${errors.phone ? 'border-red-600' : 'border-slate-300'}`}
                  />
                  {errors.phone && (
                    <p id="error-phone" className="mt-1.5 text-sm text-red-700">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {role === 'business' ? (
                  <>
                    <div>
                      <label htmlFor="field-pickup" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                        Pickup
                      </label>
                      <input
                        id="field-pickup"
                        name="pickup"
                        type="text"
                        value={values.pickup}
                        onChange={(e) => handleFieldChange('pickup', e.target.value)}
                        aria-invalid={Boolean(errors.pickup)}
                        aria-describedby={errors.pickup ? 'error-pickup' : undefined}
                        className={`${inputBaseClass} ${errors.pickup ? 'border-red-600' : 'border-slate-300'}`}
                      />
                      {errors.pickup && (
                        <p id="error-pickup" className="mt-1.5 text-sm text-red-700">
                          {errors.pickup}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="field-destination"
                        className="block text-sm font-medium text-[#0F172A] mb-1.5"
                      >
                        Destination
                      </label>
                      <input
                        id="field-destination"
                        name="destination"
                        type="text"
                        value={values.destination}
                        onChange={(e) => handleFieldChange('destination', e.target.value)}
                        aria-invalid={Boolean(errors.destination)}
                        aria-describedby={errors.destination ? 'error-destination' : undefined}
                        className={`${inputBaseClass} ${
                          errors.destination ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.destination && (
                        <p id="error-destination" className="mt-1.5 text-sm text-red-700">
                          {errors.destination}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="field-goodsDetails"
                        className="block text-sm font-medium text-[#0F172A] mb-1.5"
                      >
                        Goods details
                      </label>
                      <input
                        id="field-goodsDetails"
                        name="goodsDetails"
                        type="text"
                        value={values.goodsDetails}
                        onChange={(e) => handleFieldChange('goodsDetails', e.target.value)}
                        aria-invalid={Boolean(errors.goodsDetails)}
                        aria-describedby={errors.goodsDetails ? 'error-goodsDetails' : undefined}
                        className={`${inputBaseClass} ${
                          errors.goodsDetails ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.goodsDetails && (
                        <p id="error-goodsDetails" className="mt-1.5 text-sm text-red-700">
                          {errors.goodsDetails}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="field-vehicleType"
                        className="block text-sm font-medium text-[#0F172A] mb-1.5"
                      >
                        Vehicle type
                      </label>
                      <input
                        id="field-vehicleType"
                        name="vehicleType"
                        type="text"
                        value={values.vehicleType}
                        onChange={(e) => handleFieldChange('vehicleType', e.target.value)}
                        aria-invalid={Boolean(errors.vehicleType)}
                        aria-describedby={errors.vehicleType ? 'error-vehicleType' : undefined}
                        className={`${inputBaseClass} ${
                          errors.vehicleType ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.vehicleType && (
                        <p id="error-vehicleType" className="mt-1.5 text-sm text-red-700">
                          {errors.vehicleType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="field-preferredDate"
                        className="block text-sm font-medium text-[#0F172A] mb-1.5"
                      >
                        Preferred date
                      </label>
                      <input
                        id="field-preferredDate"
                        name="preferredDate"
                        type="date"
                        value={values.preferredDate}
                        onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={errors.preferredDate ? 'error-preferredDate' : undefined}
                        className={`${inputBaseClass} ${
                          errors.preferredDate ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.preferredDate && (
                        <p id="error-preferredDate" className="mt-1.5 text-sm text-red-700">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label
                        htmlFor="field-vehicleType"
                        className="block text-sm font-medium text-[#0F172A] mb-1.5"
                      >
                        Vehicle type
                      </label>
                      <input
                        id="field-vehicleType"
                        name="vehicleType"
                        type="text"
                        value={values.vehicleType}
                        onChange={(e) => handleFieldChange('vehicleType', e.target.value)}
                        aria-invalid={Boolean(errors.vehicleType)}
                        aria-describedby={errors.vehicleType ? 'error-vehicleType' : undefined}
                        className={`${inputBaseClass} ${
                          errors.vehicleType ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.vehicleType && (
                        <p id="error-vehicleType" className="mt-1.5 text-sm text-red-700">
                          {errors.vehicleType}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="field-operatingArea"
                        className="block text-sm font-medium text-[#0F172A] mb-1.5"
                      >
                        Operating area
                      </label>
                      <input
                        id="field-operatingArea"
                        name="operatingArea"
                        type="text"
                        value={values.operatingArea}
                        onChange={(e) => handleFieldChange('operatingArea', e.target.value)}
                        aria-invalid={Boolean(errors.operatingArea)}
                        aria-describedby={errors.operatingArea ? 'error-operatingArea' : undefined}
                        className={`${inputBaseClass} ${
                          errors.operatingArea ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.operatingArea && (
                        <p id="error-operatingArea" className="mt-1.5 text-sm text-red-700">
                          {errors.operatingArea}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-6 py-3 text-base font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#0ea572] rounded-[8px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                >
                  Send on WhatsApp
                </button>
                <a
                  ref={hiddenAnchorRef}
                  href="#contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden"
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  WhatsApp
                </a>
              </div>

              {preparedLink && (
                <div
                  role="status"
                  className="mt-5 p-4 rounded-[8px] border border-[#10B981] bg-emerald-50 text-[#0F172A]"
                >
                  <p className="text-sm font-semibold text-[#0F172A]">
                    Enquiry details ready for WhatsApp.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href={preparedLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#0ea572] rounded-[8px] transition-colors duration-150"
                    >
                      <span>Open WhatsApp</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-[#0F172A] bg-white border border-slate-300 hover:border-[#0F172A] rounded-[8px] transition-colors duration-150 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#0F172A]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#0F172A]" aria-hidden="true" />
                          <span>Copy details</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <p className="mt-4 text-sm text-slate-600">
                Sending an enquiry does not confirm a booking.
              </p>
            </form>
          </div>

          <aside className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-[8px] bg-white border border-slate-200 shadow-sm space-y-5">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#0F172A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-slate-500">Phone</p>
                  <p className="mt-0.5 text-base font-semibold text-[#0F172A] tabular-nums">
                    {CONTACT_CONFIG.phoneDisplay}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#0F172A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-slate-500">Email</p>
                  <p className="mt-0.5 text-base font-semibold text-[#0F172A] break-all">
                    {CONTACT_CONFIG.emailDisplay}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
