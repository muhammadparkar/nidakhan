"use client";

import { useMemo, useState } from "react";
import {
  ArrowRightIcon,
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FamilyIcon,
  KidsIcon,
  SparkleIcon,
  ToothIcon,
  WhiteningIcon,
} from "./icons";

type Service = {
  id: string;
  label: string;
  icon: typeof ToothIcon;
};

const SERVICES: Service[] = [
  { id: "root-canal", label: "Root Canal", icon: ToothIcon },
  { id: "smile-design", label: "Smile Design", icon: WhiteningIcon },
  { id: "whitening", label: "Whitening", icon: SparkleIcon },
  { id: "family-care", label: "Family Care", icon: FamilyIcon },
  { id: "kids-dental", label: "Kids Dental", icon: KidsIcon },
  { id: "consultation", label: "Consultation", icon: CalendarIcon },
];

const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
];

// Hardcoded as already booked for realism.
const BOOKED_SLOTS = new Set(["10:00 AM", "03:00 PM"]);

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

// Qatar weekend = Friday(5) and Saturday(6).
const WEEKEND_DAYS = new Set([5, 6]);

function startOfDay(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

type FormState = {
  service: string | null;
  date: Date | null;
  time: string | null;
  name: string;
  phone: string;
  notes: string;
};

type FormErrors = Partial<Record<"service" | "date" | "time" | "name" | "phone", string>>;

const EMPTY_FORM: FormState = {
  service: null,
  date: null,
  time: null,
  name: "",
  phone: "",
  notes: "",
};

export default function BookingSection() {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [viewMonth, setViewMonth] = useState(() => {
    const d = startOfDay(new Date());
    d.setDate(1);
    return d;
  });
  const [submitted, setSubmitted] = useState(false);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(viewMonth);
    const startWeekday = firstDay.getDay();
    const daysInMonth = new Date(
      viewMonth.getFullYear(),
      viewMonth.getMonth() + 1,
      0
    ).getDate();

    const cells: (Date | null)[] = [];
    for (let i = 0; i < startWeekday; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(viewMonth.getFullYear(), viewMonth.getMonth(), d));
    }
    return cells;
  }, [viewMonth]);

  const isPastMonth = useMemo(() => {
    const currentMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    return viewMonth <= currentMonthStart;
  }, [viewMonth, today]);

  function goToMonth(offset: number) {
    setViewMonth((prev) => {
      const next = new Date(prev.getFullYear(), prev.getMonth() + offset, 1);
      const currentMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
      if (next < currentMonthStart) return prev;
      return next;
    });
  }

  function isDateDisabled(date: Date) {
    if (date < today) return true;
    if (WEEKEND_DAYS.has(date.getDay())) return true;
    return false;
  }

  function selectService(id: string) {
    setForm((prev) => ({ ...prev, service: id }));
    setErrors((prev) => ({ ...prev, service: undefined }));
  }

  function selectDate(date: Date) {
    if (isDateDisabled(date)) return;
    setForm((prev) => ({ ...prev, date, time: null }));
    setErrors((prev) => ({ ...prev, date: undefined }));
  }

  function selectTime(slot: string) {
    if (BOOKED_SLOTS.has(slot)) return;
    setForm((prev) => ({ ...prev, time: slot }));
    setErrors((prev) => ({ ...prev, time: undefined }));
  }

  function updateField(field: "name" | "phone" | "notes", value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === "name" || field === "phone") {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!form.service) next.service = "Please choose a service.";
    if (!form.date) next.date = "Please pick a date.";
    if (!form.time) next.time = "Please pick a time slot.";
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.phone.trim()) {
      next.phone = "Please enter your WhatsApp number.";
    } else if (!/^[+\d][\d\s-]{6,}$/.test(form.phone.trim())) {
      next.phone = "Please enter a valid phone number.";
    }
    return next;
  }

  function handleSubmit() {
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const serviceLabel = SERVICES.find((s) => s.id === form.service)?.label ?? "";
    const message = [
      "Hi Dr. Nida! I'd like to book an appointment.",
      "",
      `Service: ${serviceLabel}`,
      `Date: ${formatDate(form.date as Date)}`,
      `Time: ${form.time}`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Notes: ${form.notes.trim() || "None"}`,
    ].join("\n");

    window.open(
      `https://wa.me/97455052729?text=${encodeURIComponent(message)}`,
      "_blank"
    );
    setSubmitted(true);
  }

  function reset() {
    setForm(EMPTY_FORM);
    setErrors({});
    setSubmitted(false);
  }

  const serviceLabel = SERVICES.find((s) => s.id === form.service)?.label ?? "";

  return (
    <section id="book" className="bg-navy-deep px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-10 font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
          <span className="text-white">Let&apos;s </span>
          <span className="text-white/30">get scheduled.</span>
        </h2>

        <div className="rounded-3xl bg-white p-6 shadow-xl shadow-black/20 sm:p-10">
          {submitted ? (
            <SuccessCard
              name={form.name.trim()}
              service={serviceLabel}
              date={form.date ? formatDate(form.date) : ""}
              time={form.time ?? ""}
              onReset={reset}
            />
          ) : (
            <div className="grid gap-10 transition-all duration-300 lg:grid-cols-2 lg:gap-12">
              {/* Left column: service + details */}
              <div className="flex flex-col gap-10">
                {/* Step 1: Service */}
                <div>
                  <StepLabel step={1} label="Choose your service" />
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {SERVICES.map((service) => {
                      const selected = form.service === service.id;
                      const Icon = service.icon;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => selectService(service.id)}
                          className={`flex flex-col items-center gap-2 rounded-2xl border px-4 py-6 text-center transition-all duration-200 ${
                            selected
                              ? "scale-[1.03] border-navy bg-navy text-white border-t-4 border-t-sand"
                              : "border-navy/15 bg-white text-navy-deep hover:border-navy/40"
                          }`}
                        >
                          <Icon className={selected ? "text-sand" : "text-navy"} />
                          <span className="font-medium">{service.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.service && <ErrorText text={errors.service} />}
                </div>

                {/* Step 4: Details */}
                <div>
                  <StepLabel step={4} label="Your details" />
                  <div className="mt-4 flex flex-col gap-5">
                    <Field
                      label="Full Name"
                      placeholder="e.g. Fatima Al-Sayed"
                      value={form.name}
                      onChange={(v) => updateField("name", v)}
                      error={errors.name}
                    />
                    <Field
                      label="Phone (WhatsApp)"
                      placeholder="e.g. +974 5555 1234"
                      value={form.phone}
                      onChange={(v) => updateField("phone", v)}
                      error={errors.phone}
                      type="tel"
                    />
                    <Field
                      label="Notes (optional)"
                      placeholder='e.g. "First visit" or "I have anxiety about needles"'
                      value={form.notes}
                      onChange={(v) => updateField("notes", v)}
                    />
                  </div>
                </div>
              </div>

              {/* Right column: date + time */}
              <div className="flex flex-col gap-10">
                {/* Step 2: Date */}
                <div>
                  <StepLabel step={2} label="Pick a date" />
                  <div className="mt-4 rounded-2xl border border-navy/10 p-4 sm:p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => goToMonth(-1)}
                        disabled={isPastMonth}
                        aria-label="Previous month"
                        className="rounded-full p-2 text-navy-deep transition-colors hover:bg-navy/5 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <ChevronLeftIcon />
                      </button>
                      <p className="font-display text-lg font-semibold text-navy-deep">
                        {MONTH_NAMES[viewMonth.getMonth()]} {viewMonth.getFullYear()}
                      </p>
                      <button
                        type="button"
                        onClick={() => goToMonth(1)}
                        aria-label="Next month"
                        className="rounded-full p-2 text-navy-deep transition-colors hover:bg-navy/5"
                      >
                        <ChevronRightIcon />
                      </button>
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs text-navy-deep/50">
                      {WEEKDAY_LABELS.map((label, i) => (
                        <div key={i} className="py-1">
                          {label}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1">
                      {calendarDays.map((date, i) => {
                        if (!date) return <div key={`empty-${i}`} />;

                        const disabled = isDateDisabled(date);
                        const selected = form.date && isSameDay(date, form.date);
                        const isToday = isSameDay(date, today);

                        return (
                          <button
                            key={date.toISOString()}
                            type="button"
                            disabled={disabled}
                            onClick={() => selectDate(date)}
                            className={`relative aspect-square rounded-full font-mono text-sm transition-colors ${
                              selected
                                ? "bg-navy text-white ring-2 ring-sand ring-offset-2"
                                : disabled
                                ? "cursor-not-allowed text-stone"
                                : "text-navy-deep hover:bg-navy/10"
                            }`}
                          >
                            {date.getDate()}
                            {isToday && !selected && (
                              <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-sand-strong" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  {errors.date && <ErrorText text={errors.date} />}
                </div>

                {/* Step 3: Time */}
                <div
                  className="overflow-hidden transition-all duration-500"
                  style={{
                    maxHeight: form.date ? "320px" : "0px",
                    opacity: form.date ? 1 : 0,
                  }}
                >
                  <StepLabel step={3} label="Pick a time slot" />
                  <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                    {TIME_SLOTS.map((slot) => {
                      const booked = BOOKED_SLOTS.has(slot);
                      const selected = form.time === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={booked}
                          onClick={() => selectTime(slot)}
                          className={`rounded-full border px-3 py-3 font-mono text-sm transition-colors ${
                            booked
                              ? "cursor-not-allowed border-stone/30 text-stone line-through"
                              : selected
                              ? "border-sand bg-sand font-bold text-navy-deep"
                              : "border-navy/15 text-navy-deep hover:border-navy/40"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  {errors.time && <ErrorText text={errors.time} />}
                </div>
              </div>

              {/* Confirm */}
              <button
                type="button"
                onClick={handleSubmit}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-sand px-8 py-4 text-lg font-semibold text-navy-deep transition-colors hover:bg-sand-strong lg:col-span-2"
              >
                Confirm Appointment on WhatsApp <ArrowRightIcon />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function StepLabel({ step, label }: { step: number; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy font-mono text-xs text-white">
        {step}
      </span>
      <h3 className="font-display text-xl font-semibold text-navy-deep">{label}</h3>
    </div>
  );
}

function ErrorText({ text }: { text: string }) {
  return <p className="mt-2 text-xs text-error">{text}</p>;
}

function Field({
  label,
  placeholder,
  value,
  onChange,
  error,
  type = "text",
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="block text-[13px] font-medium text-navy-deep/60">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`mt-1 h-[52px] w-full border-b bg-transparent text-base text-navy-deep outline-none transition-colors placeholder:italic placeholder:text-navy-deep/40 focus:border-sand-strong ${
          error ? "border-error" : "border-navy/20"
        }`}
      />
      {error && <ErrorText text={error} />}
    </label>
  );
}

function SuccessCard({
  name,
  service,
  date,
  time,
  onReset,
}: {
  name: string;
  service: string;
  date: string;
  time: string;
  onReset: () => void;
}) {
  return (
    <div className="flex flex-col items-center py-6 text-center">
      <div className="sparkle-pulse text-sand">
        <SparkleIcon className="h-12 w-12" />
      </div>
      <h2 className="mt-4 font-display text-4xl font-semibold text-navy-deep">
        You&apos;re all set{name ? `, ${name}` : ""}!
      </h2>
      <div className="mt-6 w-full rounded-2xl border border-navy/10 bg-light p-6 font-mono text-sm text-navy-deep">
        <p>
          <span className="text-navy-deep/50">Service: </span>
          {service}
        </p>
        <p className="mt-1">
          <span className="text-navy-deep/50">Date: </span>
          {date}
        </p>
        <p className="mt-1">
          <span className="text-navy-deep/50">Time: </span>
          {time}
        </p>
      </div>
      <p className="mt-6 max-w-md text-sm text-navy-deep/60">
        Your WhatsApp message has been opened. Dr. Nida&apos;s team will confirm
        your slot shortly.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-8 rounded-full bg-sand px-8 py-3.5 text-base font-semibold text-navy-deep transition-colors hover:bg-sand-strong"
      >
        Book Another Appointment
      </button>
    </div>
  );
}
