"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Building2,
  Check,
  CheckCheck,
  CheckCircle2,
  Copy,
  ExternalLink,
  Home,
  Hotel,
  MessageCircle,
  Minus,
  Palmtree,
  Plus,
  Send,
  Sparkles,
} from "lucide-react";

const PROPERTY_TYPE_OPTIONS = [
  { value: "Hotel", label: "Hotel", icon: Hotel },
  { value: "Resort", label: "Resort", icon: Palmtree },
  { value: "Boutique Hotel", label: "Boutique Hotel", icon: Sparkles },
  { value: "Homestay", label: "Homestay", icon: Home },
  { value: "Guest House", label: "Guest House", icon: BedDouble },
  { value: "Other", label: "Other", icon: Building2 },
] as const;

const STEPS = [
  { id: 1, label: "Your Property" },
  { id: 2, label: "Your Contact" },
  { id: 3, label: "Finish" },
] as const;

interface FormValues {
  propertyName: string;
  contactPerson: string;
  mobile: string;
  email: string;
  location: string;
  propertyType: string;
  rooms: string;
  website: string;
  additionalInfo: string;
}

type FieldKey = keyof FormValues;

const INITIAL_VALUES: FormValues = {
  propertyName: "",
  contactPerson: "",
  mobile: "",
  email: "",
  location: "",
  propertyType: "",
  rooms: "",
  website: "",
  additionalInfo: "",
};

function isFieldValid(field: FieldKey, value: string): boolean {
  const v = value.trim();
  switch (field) {
    case "propertyName":
    case "contactPerson":
    case "location":
    case "propertyType":
      return v.length > 0;
    case "mobile": {
      const norm = v.replace(/[\s()-]/g, "");
      return /^\d{10}$/.test(norm) || /^\+\d{7,15}$/.test(norm);
    }
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    case "rooms": {
      const n = Number(v);
      return v.length > 0 && Number.isInteger(n) && n >= 1;
    }
    default:
      return true;
  }
}

function validateStep(
  step: number,
  values: FormValues
): Partial<Record<FieldKey, string>> {
  const errors: Partial<Record<FieldKey, string>> = {};

  if (step === 1) {
    if (!isFieldValid("propertyName", values.propertyName)) {
      errors.propertyName = "Please enter your property or hotel name.";
    }
    if (!isFieldValid("location", values.location)) {
      errors.location = "Please enter your property location.";
    }
    if (!isFieldValid("propertyType", values.propertyType)) {
      errors.propertyType = "Please select your property type.";
    }
    if (!isFieldValid("rooms", values.rooms)) {
      errors.rooms = "Please enter a whole number of 1 or more rooms.";
    }
  }

  if (step === 2) {
    if (!isFieldValid("contactPerson", values.contactPerson)) {
      errors.contactPerson = "Please enter the owner or contact person name.";
    }
    const norm = values.mobile.trim().replace(/[\s()-]/g, "");
    if (!norm) {
      errors.mobile = "Please enter a mobile number.";
    } else if (!isFieldValid("mobile", values.mobile)) {
      errors.mobile =
        "Enter a 10-digit Indian mobile number or an international number starting with +.";
    }
    if (!values.email.trim()) {
      errors.email = "Please enter an email address.";
    } else if (!isFieldValid("email", values.email)) {
      errors.email = "Please enter a valid email address.";
    }
  }

  return errors;
}

function buildWhatsAppMessage(values: FormValues): string {
  const clean = (v: string) => v.trim();
  const website = clean(values.website) || "Not provided";
  const additionalInfo = clean(values.additionalInfo) || "Not provided";

  return [
    "STARLIGHT HOTELS – NEW PARTNERSHIP ENQUIRY",
    "",
    `Property Name: ${clean(values.propertyName)}`,
    `Contact Person: ${clean(values.contactPerson)}`,
    `Mobile: ${clean(values.mobile)}`,
    `Email: ${clean(values.email)}`,
    `Location: ${clean(values.location)}`,
    `Property Type: ${clean(values.propertyType)}`,
    `Number of Rooms: ${clean(values.rooms)}`,
    `Website: ${website}`,
    `Additional Information: ${additionalInfo}`,
    "",
    "I am interested in partnering with Starlight Hotels.",
    "Please contact me regarding the hotel onboarding process.",
  ].join("\n");
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#991B1B]"
    >
      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

function FloatingInput({
  id,
  label,
  type = "text",
  value,
  error,
  valid,
  autoComplete,
  inputMode,
  required,
  inputRef,
  onChange,
}: {
  id: FieldKey;
  label: string;
  type?: string;
  value: string;
  error?: string;
  valid: boolean;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  required?: boolean;
  inputRef: (el: HTMLInputElement | null) => void;
  onChange: (val: string) => void;
}) {
  return (
    <div className="relative">
      <div className="relative">
        <input
          ref={inputRef}
          id={id}
          name={id}
          type={type}
          inputMode={inputMode}
          required={required}
          autoComplete={autoComplete}
          value={value}
          placeholder=" "
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`peer w-full rounded-xl border bg-white px-4 pt-6 pb-2.5 pr-10 text-base text-[#101C35] transition-colors outline-none focus:border-[#C9A04A] focus:ring-2 focus:ring-[#C9A04A]/25 ${
            error ? "border-[#991B1B]" : "border-[#C9A04A]/40"
          }`}
        />
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-4 top-2 text-xs font-semibold text-[#8A6220] transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:font-normal peer-placeholder-shown:text-[#5B6475] peer-focus:top-2 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-[#8A6220]"
        >
          {label}
          {required && <span className="ml-0.5 text-[#8A6220]">*</span>}
        </label>

        {valid && !error && (
          <CheckCircle2
            className="pointer-events-none absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-emerald-700"
            aria-hidden="true"
          />
        )}
      </div>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

function PartnerPassCard({
  values,
  completionPct,
  reducedMotion,
  inView,
}: {
  values: FormValues;
  completionPct: number;
  reducedMotion: boolean;
  inView: boolean;
}) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (completionPct / 100) * circumference;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-normY * 12).toFixed(2)),
      rotateY: Number((normX * 12).toFixed(2)),
    });
  };

  return (
    <div style={{ perspective: "1000px" }}>
      <div
        onPointerMove={handleMove}
        onPointerLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
        style={{
          transform: reducedMotion
            ? undefined
            : `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        }}
        className="relative overflow-hidden rounded-[24px] border border-[#C9A04A]/70 bg-gradient-to-br from-[#FBF4E4] via-[#F2E0B6] to-[#E2C27D] p-6 text-[#101C35] shadow-[0_20px_48px_rgba(16,28,53,0.1)] transition-transform duration-200 ease-out"
      >
        {/* Thin inner border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-[18px] border border-white/60"
        />

        {/* One slow shine */}
        {!reducedMotion && inView && (
          <motion.div
            aria-hidden="true"
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ x: "200%", opacity: [0, 0.45, 0] }}
            transition={{ duration: 1.4, delay: 0.4, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
          />
        )}

        {/* Top Row: Title + Preview Tag + Completion Ring */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rotate-45 bg-[#101C35]"
              />
              <span className="font-serif text-xl font-semibold tracking-wide text-[#101C35]">
                Starlight Partner Pass
              </span>
            </div>
            <span className="inline-block rounded-full border border-[#8A6220]/35 bg-white/75 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#8A6220]">
              {completionPct === 100 ? "Ready to send" : "Preview"}
            </span>
          </div>

          {/* Completion Ring 0 to 100% */}
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
            <svg viewBox="0 0 48 48" className="h-12 w-12 -rotate-90" aria-hidden="true">
              <circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke="rgba(16,28,53,0.14)"
                strokeWidth="3.5"
              />
              <circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke="#101C35"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                style={{ transition: "stroke-dashoffset 400ms ease" }}
              />
            </svg>
            <span className="absolute text-[11px] font-bold text-[#101C35]">
              {completionPct}%
            </span>
          </div>
        </div>

        {/* Live Property Details */}
        <div className="relative z-10 mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#101C35]/12 pt-3.5 text-sm">
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#8A6220]">
              Property
            </span>
            <span className="mt-0.5 block font-semibold text-[#101C35] truncate">
              {values.propertyName.trim() || "Your Property"}
            </span>
          </div>
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#8A6220]">
              Location
            </span>
            <span className="mt-0.5 block font-semibold text-[#101C35] truncate">
              {values.location.trim() || "City / Area"}
            </span>
          </div>
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#8A6220]">
              Type
            </span>
            <span className="mt-0.5 block font-semibold text-[#101C35] truncate">
              {values.propertyType || "Select type"}
            </span>
          </div>
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#8A6220]">
              Rooms
            </span>
            <span className="mt-0.5 block font-semibold text-[#101C35]">
              {values.rooms.trim() ? `${values.rooms.trim()} rooms` : "—"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function WhatsAppPreviewCard({ message }: { message: string }) {
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-[24px] border border-[#C9A04A]/50 bg-white shadow-[0_18px_44px_rgba(16,28,53,0.08)]">
      {/* Chat Header */}
      <div className="flex items-center justify-between border-b border-[#C9A04A]/25 bg-gradient-to-r from-[#101C35] via-[#14233F] to-[#101C35] px-5 py-3 text-white">
        <div className="flex items-center gap-3">
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C9A04A]/60 bg-[#172844] text-[#E9BC6C] shadow-inner">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span
              className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#101C35] bg-[#25D366]"
              aria-hidden="true"
            />
          </div>
          <div>
            <p className="text-sm font-semibold leading-tight text-white">
              Starlight Partnerships
            </p>
            <p className="text-[11px] font-medium text-[#E9BC6C]">
              WhatsApp Enquiry Preview
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A04A]/45 bg-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F6EBD0]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#25D366]"
            aria-hidden="true"
          />
          Live
        </span>
      </div>

      {/* Chat Canvas */}
      <div className="relative flex flex-1 flex-col justify-between bg-gradient-to-b from-[#FBF8F2] to-[#F6EFE2] p-4 sm:px-5 sm:py-4">
        <div>
          <div className="mb-2.5 flex justify-center">
            <span className="rounded-full border border-[#C9A04A]/30 bg-white/90 px-3 py-0.5 text-[11px] font-medium text-[#5B6475] shadow-xs">
              Today
            </span>
          </div>

          {/* Outgoing Message Bubble */}
          <div className="relative ml-auto w-full rounded-2xl rounded-tr-sm border border-[#C9A04A]/45 bg-white px-4 py-3 shadow-[0_8px_22px_rgba(16,28,53,0.06)]">
            <div className="mb-2 flex items-center gap-1.5 border-b border-[#101C35]/8 pb-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C9A04A]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8A6220]">
                Your Enquiry Message
              </span>
            </div>
            <pre className="whitespace-pre-wrap break-words font-sans text-xs leading-[1.55] text-[#101C35]">
              {message}
            </pre>
            <div className="mt-2 flex items-center justify-end gap-1 text-[11px] font-medium text-[#5B6475]">
              <span>Ready to send</span>
              <CheckCheck className="h-3.5 w-3.5 text-[#C9A04A]" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Subtle Composer Bar */}
        <div className="mt-3 flex items-center gap-2.5">
          <div className="flex-1 rounded-full border border-[#C9A04A]/30 bg-white px-4 py-2 text-xs text-[#5B6475]">
            Opens in WhatsApp when you submit…
          </div>
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#D8B467] to-[#C9A04A] text-[#101C35] shadow-sm"
            aria-hidden="true"
          >
            <Send className="h-4 w-4" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function PartnershipForm() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const whatsappNumber = rawNumber.replace(/\D/g, "");
  const isNumberConfigured = whatsappNumber.length >= 8;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [handoffUrl, setHandoffUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const fieldRefs = useRef<
    Partial<
      Record<
        FieldKey,
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null
      >
    >
  >({});

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const liveMessage = useMemo(() => buildWhatsAppMessage(values), [values]);

  const requiredKeys: FieldKey[] = [
    "propertyName",
    "location",
    "propertyType",
    "rooms",
    "contactPerson",
    "mobile",
    "email",
  ];
  const validCount = requiredKeys.filter((k) =>
    isFieldValid(k, values[k])
  ).length;
  const completionPct = Math.round((validCount / requiredKeys.length) * 100);

  const handleChange = (field: FieldKey, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const adjustRooms = (delta: number) => {
    const current = Number(values.rooms.trim()) || 0;
    const next = Math.max(1, current + delta);
    handleChange("rooms", String(next));
  };

  const handleStepSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (step === 1 || step === 2) {
      const stepErrors = validateStep(step, values);
      if (Object.keys(stepErrors).length > 0) {
        setErrors(stepErrors);
        const firstKey = Object.keys(stepErrors)[0] as FieldKey;
        fieldRefs.current[firstKey]?.focus();
        return;
      }
      setErrors({});
      setStep((s) => (s === 1 ? 2 : 3));
      return;
    }

    if (!isNumberConfigured) return;

    const allErrors = {
      ...validateStep(1, values),
      ...validateStep(2, values),
    };
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      setStep(
        Object.keys(validateStep(1, values)).length > 0 ? 1 : 2
      );
      return;
    }

    const message = buildWhatsAppMessage(values);
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    setHandoffUrl(url);
    setCopied(false);

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(liveMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="relative z-20 w-full scroll-mt-[82px] overflow-hidden bg-gradient-to-b from-[#FBF8F2] to-white pt-20 pb-20 sm:pt-24 sm:pb-24 text-[#101C35]"
    >
      {/* Top Curved Edge joining Section 10 (#FBF6EF) to Section 11 (#FBF8F2) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 sm:h-12 w-full overflow-hidden"
      >
        <svg
          viewBox="0 0 1672 48"
          preserveAspectRatio="none"
          className="h-full w-full"
          fill="none"
        >
          <path d="M0 0 L1672 0 L1672 8 Q 836 48 0 8 Z" fill="#FBF6EF" />
          <path d="M0 8 Q 836 48 1672 8" stroke="#C9A04A" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Very Soft Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[480px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(201,160,74,0.12)_0%,_transparent_72%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center lg:text-left lg:mx-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A04A]/50 bg-[#F6EBD0] px-4 py-1">
            <span
              aria-hidden="true"
              className="h-2 w-2 rotate-45 bg-[#8A6220]"
            />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6220]">
              PARTNER WITH US
            </span>
          </div>

          <h2
            id="enquiry-heading"
            className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#101C35]"
          >
            <span>Let&apos;s Bring Your Hotel </span>
            <span className="italic text-[#8A6220]">to Starlight.</span>
          </h2>

          <p className="mt-2.5 text-base sm:text-lg text-[#101C35]/80">
            Fill in the form. Send it to us on WhatsApp.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT: Partner Pass + WhatsApp Preview (below form on mobile) */}
          <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col gap-5">
            <PartnerPassCard
              values={values}
              completionPct={completionPct}
              reducedMotion={prefersReducedMotion}
              inView={isInView}
            />
            <WhatsAppPreviewCard message={liveMessage} />
          </div>

          {/* RIGHT: Three-Step White Glass Form Card (first on mobile) */}
          <div className="order-1 lg:order-2 lg:col-span-7 relative flex flex-col overflow-hidden rounded-[24px] border border-[#C9A04A]/35 bg-white p-6 sm:p-8 text-[#101C35] shadow-[0_24px_60px_rgba(16,28,53,0.08)]">
            {/* Thin gold line across the top */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#C9A04A]/35 via-[#C9A04A] to-[#C9A04A]/35"
            />

            {/* Screen reader step announcement */}
            <div className="sr-only" aria-live="polite">
              Step {step} of 3: {STEPS[step - 1].label}
            </div>

            {!isNumberConfigured && process.env.NODE_ENV === "development" && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-amber-400 bg-amber-50 p-4 text-sm text-amber-900"
              >
                Developer warning: <code>NEXT_PUBLIC_WHATSAPP_NUMBER</code> is
                not set in <code>.env.local</code>.
              </div>
            )}

            {/* Gold Step Progress Bar */}
            <div className="mb-7">
              <div className="flex items-center justify-between gap-2">
                {STEPS.map((s) => {
                  const done = step > s.id;
                  const current = step === s.id;
                  return (
                    <div
                      key={s.id}
                      className="flex flex-1 items-center gap-2 min-w-0"
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors ${
                          done
                            ? "border-[#C9A04A] bg-[#C9A04A] text-[#101C35]"
                            : current
                              ? "border-[#C9A04A] bg-[#F6EBD0] text-[#8A6220]"
                              : "border-[#C9A04A]/30 bg-white text-[#5B6475]"
                        }`}
                      >
                        {done ? (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          s.id
                        )}
                      </span>
                      <span
                        className={`truncate text-xs sm:text-sm font-semibold ${
                          current || done
                            ? "text-[#101C35]"
                            : "text-[#5B6475]"
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#F6EBD0]">
                <div
                  className="h-full rounded-full bg-[#C9A04A] transition-all duration-400 ease-out"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>

            <form
              onSubmit={handleStepSubmit}
              noValidate
              className="flex flex-1 flex-col justify-between"
            >
              <div className="min-h-[340px]">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, x: 16 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      exit={
                        prefersReducedMotion ? undefined : { opacity: 0, x: -16 }
                      }
                      transition={{ duration: 0.25 }}
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <FloatingInput
                          id="propertyName"
                          label="Property / Hotel Name"
                          required
                          autoComplete="organization"
                          value={values.propertyName}
                          error={errors.propertyName}
                          valid={isFieldValid(
                            "propertyName",
                            values.propertyName
                          )}
                          inputRef={(el) => {
                            fieldRefs.current.propertyName = el;
                          }}
                          onChange={(val) => handleChange("propertyName", val)}
                        />
                        <FloatingInput
                          id="location"
                          label="Property Location"
                          required
                          autoComplete="address-level2"
                          value={values.location}
                          error={errors.location}
                          valid={isFieldValid("location", values.location)}
                          inputRef={(el) => {
                            fieldRefs.current.location = el;
                          }}
                          onChange={(val) => handleChange("location", val)}
                        />
                      </div>

                      {/* Property Type: 6 Icon Tiles (Real Radio Buttons) */}
                      <div>
                        <span className="block text-sm font-semibold text-[#101C35]">
                          Property Type{" "}
                          <span className="text-[#8A6220]">*</span>
                        </span>
                        <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                          {PROPERTY_TYPE_OPTIONS.map((opt, idx) => {
                            const Icon = opt.icon;
                            const selected = values.propertyType === opt.value;
                            return (
                              <label
                                key={opt.value}
                                className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border p-3 text-sm font-medium transition-all ${
                                  selected
                                    ? "border-[#C9A04A] bg-[#F6EBD0] text-[#101C35] shadow-xs"
                                    : "border-[#C9A04A]/35 bg-white text-[#101C35] hover:border-[#C9A04A]"
                                }`}
                              >
                                <span className="flex items-center gap-2 min-w-0">
                                  <input
                                    ref={
                                      idx === 0
                                        ? (el) => {
                                            fieldRefs.current.propertyType = el;
                                          }
                                        : undefined
                                    }
                                    type="radio"
                                    name="propertyType"
                                    value={opt.value}
                                    checked={selected}
                                    onChange={(e) =>
                                      handleChange(
                                        "propertyType",
                                        e.target.value
                                      )
                                    }
                                    className="sr-only"
                                  />
                                  <Icon
                                    className="h-4 w-4 shrink-0 text-[#8A6220]"
                                    aria-hidden="true"
                                  />
                                  <span className="leading-tight">
                                    {opt.label}
                                  </span>
                                </span>
                                {selected && (
                                  <Check
                                    className="h-4 w-4 shrink-0 text-[#8A6220]"
                                    aria-hidden="true"
                                  />
                                )}
                              </label>
                            );
                          })}
                        </div>
                        <FieldError
                          id="propertyType-error"
                          message={errors.propertyType}
                        />
                      </div>

                      {/* Number of Rooms (- and + buttons + direct typing) */}
                      <div>
                        <label
                          htmlFor="rooms"
                          className="block text-sm font-semibold text-[#101C35]"
                        >
                          Number of Rooms{" "}
                          <span className="text-[#8A6220]">*</span>
                        </label>
                        <div className="mt-1.5 flex items-center gap-2.5 max-w-sm">
                          <button
                            type="button"
                            onClick={() => adjustRooms(-1)}
                            aria-label="Decrease number of rooms"
                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C9A04A]/45 bg-white text-[#101C35] transition-colors hover:bg-[#F6EBD0]"
                          >
                            <Minus className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <input
                            ref={(el) => {
                              fieldRefs.current.rooms = el;
                            }}
                            id="rooms"
                            name="rooms"
                            type="number"
                            inputMode="numeric"
                            min={1}
                            step={1}
                            required
                            placeholder="e.g. 24"
                            value={values.rooms}
                            onChange={(e) => handleChange("rooms", e.target.value)}
                            className="h-12 w-full rounded-xl border border-[#C9A04A]/40 bg-white px-4 text-center text-base font-semibold text-[#101C35] placeholder:font-normal placeholder:text-[#5B6475]/70 outline-none focus:border-[#C9A04A] focus:ring-2 focus:ring-[#C9A04A]/25"
                          />
                          <button
                            type="button"
                            onClick={() => adjustRooms(1)}
                            aria-label="Increase number of rooms"
                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C9A04A]/45 bg-white text-[#101C35] transition-colors hover:bg-[#F6EBD0]"
                          >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                        <FieldError id="rooms-error" message={errors.rooms} />
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, x: 16 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      exit={
                        prefersReducedMotion ? undefined : { opacity: 0, x: -16 }
                      }
                      transition={{ duration: 0.25 }}
                      className="space-y-5"
                    >
                      <FloatingInput
                        id="contactPerson"
                        label="Owner / Contact Person"
                        required
                        autoComplete="name"
                        value={values.contactPerson}
                        error={errors.contactPerson}
                        valid={isFieldValid(
                          "contactPerson",
                          values.contactPerson
                        )}
                        inputRef={(el) => {
                          fieldRefs.current.contactPerson = el;
                        }}
                        onChange={(val) => handleChange("contactPerson", val)}
                      />

                      <FloatingInput
                        id="mobile"
                        label="Mobile Number"
                        type="tel"
                        inputMode="tel"
                        required
                        autoComplete="tel"
                        value={values.mobile}
                        error={errors.mobile}
                        valid={isFieldValid("mobile", values.mobile)}
                        inputRef={(el) => {
                          fieldRefs.current.mobile = el;
                        }}
                        onChange={(val) => handleChange("mobile", val)}
                      />

                      <FloatingInput
                        id="email"
                        label="Email Address"
                        type="email"
                        required
                        autoComplete="email"
                        value={values.email}
                        error={errors.email}
                        valid={isFieldValid("email", values.email)}
                        inputRef={(el) => {
                          fieldRefs.current.email = el;
                        }}
                        onChange={(val) => handleChange("email", val)}
                      />
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step-3"
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, x: 16 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      exit={
                        prefersReducedMotion ? undefined : { opacity: 0, x: -16 }
                      }
                      transition={{ duration: 0.25 }}
                      className="space-y-5"
                    >
                      <FloatingInput
                        id="website"
                        label="Existing Website (Optional)"
                        type="url"
                        autoComplete="url"
                        value={values.website}
                        valid={false}
                        inputRef={(el) => {
                          fieldRefs.current.website = el;
                        }}
                        onChange={(val) => handleChange("website", val)}
                      />

                      <div>
                        <label
                          htmlFor="additionalInfo"
                          className="block text-sm font-semibold text-[#101C35]"
                        >
                          Additional Information{" "}
                          <span className="font-normal text-[#5B6475]">
                            (Optional)
                          </span>
                        </label>
                        <textarea
                          ref={(el) => {
                            fieldRefs.current.additionalInfo = el;
                          }}
                          id="additionalInfo"
                          name="additionalInfo"
                          rows={3}
                          value={values.additionalInfo}
                          onChange={(e) =>
                            handleChange("additionalInfo", e.target.value)
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#C9A04A]/40 bg-white px-4 py-3 text-base text-[#101C35] outline-none focus:border-[#C9A04A] focus:ring-2 focus:ring-[#C9A04A]/25"
                        />
                      </div>

                      {/* Review Summary */}
                      <div className="rounded-xl border border-[#C9A04A]/40 bg-[#FBF8F2] p-4 text-sm text-[#101C35]">
                        <p className="font-semibold">
                          {values.propertyName.trim()} ({values.propertyType},{" "}
                          {values.rooms.trim()} rooms)
                        </p>
                        <p className="mt-0.5 text-[#101C35]/80">
                          {values.location.trim()} ·{" "}
                          {values.contactPerson.trim()} · {values.mobile.trim()}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Navigation & Submit */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#101C35]/10 pt-5">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setErrors({});
                      setStep((s) => (s === 3 ? 2 : 1));
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C9A04A]/65 bg-white px-6 py-3.5 text-sm font-semibold text-[#101C35] transition-colors hover:bg-[#F6EBD0]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                ) : (
                  <span />
                )}

                {step < 3 ? (
                  <button
                    type="submit"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#DEC07C] via-[#C9A04A] to-[#DEC07C] px-7 py-3.5 text-sm font-semibold text-[#101C35] shadow-sm transition-opacity hover:opacity-95"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!isNumberConfigured}
                    className="inline-flex w-full sm:flex-1 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#DEC07C] via-[#C9A04A] to-[#DEC07C] px-7 py-4 text-base font-semibold text-[#101C35] shadow-[0_10px_24px_rgba(201,160,74,0.28)] transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>Submit Partnership Enquiry</span>
                  </button>
                )}
              </div>

              <p className="mt-4 text-center text-sm text-[#5B6475]">
                Your information will be used only to respond to your hotel
                partnership enquiry.
              </p>
            </form>

            {/* After Click Handoff */}
            {handoffUrl && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-2xl border border-[#C9A04A] bg-[#FBF8F2] p-5"
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    initial={
                      prefersReducedMotion ? false : { x: -12, y: 6, opacity: 0 }
                    }
                    animate={{ x: 0, y: 0, opacity: 1 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#101C35] text-[#C9A04A]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </motion.div>
                  <p className="text-base font-semibold text-[#101C35]">
                    Now press Send in WhatsApp to deliver your enquiry.
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={handoffUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#101C35] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#172844]"
                  >
                    <span>Open WhatsApp</span>
                    <ExternalLink
                      className="h-4 w-4 text-[#C9A04A]"
                      aria-hidden="true"
                    />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-full border border-[#C9A04A]/60 bg-white px-5 py-2.5 text-sm font-semibold text-[#101C35] transition-colors hover:bg-[#F6EBD0]"
                  >
                    <Copy
                      className="h-4 w-4 text-[#8A6220]"
                      aria-hidden="true"
                    />
                    <span>{copied ? "Copied" : "Copy message"}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
