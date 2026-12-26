"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Video,
} from "lucide-react";
import {
  ATELIER_BANK_DETAILS,
  CONSULTATION_TIME_SLOTS,
} from "@/app/data/atelier-data";
import { useBookConsultation } from "@/app/hooks/use-consultation";
import { buildWhatsAppUrl, cn } from "@/app/lib/utils";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Textarea } from "@/app/components/ui/textarea";
import type { ConsultationResponse } from "@/app/types/atelier";

const SERVICE_INTERESTS = [
  "Bespoke Senator / Traditional Wear",
  "Full-Canvas Wedding or Executive Suit",
  "Casual Luxury Capsule",
  "First Basted Fitting",
];

function getUpcomingDays(count = 10) {
  const days: { iso: string; weekday: string; dayNum: string; month: string }[] =
    [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    // Skip Sundays (Atelier open Mon-Sat)
    if (cursor.getDay() !== 0) {
      days.push({
        iso: cursor.toISOString().split("T")[0],
        weekday: cursor.toLocaleDateString("en-NG", { weekday: "short" }),
        dayNum: cursor.toLocaleDateString("en-NG", { day: "2-digit" }),
        month: cursor.toLocaleDateString("en-NG", { month: "short" }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export default function ConsultationPage() {
  const upcomingDays = getUpcomingDays(10);

  const [mode, setMode] = useState<
    "In-Person (Amassoma Atelier)" | "Virtual Video Fitting"
  >("In-Person (Amassoma Atelier)");
  const [selectedDate, setSelectedDate] = useState(upcomingDays[0].iso);
  const [selectedSlot, setSelectedSlot] = useState(CONSULTATION_TIME_SLOTS[0]);
  const [serviceInterest, setServiceInterest] = useState(SERVICE_INTERESTS[0]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState<ConsultationResponse | null>(null);

  const bookConsultation = useBookConsultation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await bookConsultation.mutateAsync({
      fullName,
      email,
      phone,
      mode,
      serviceInterest,
      date: selectedDate,
      timeSlot: selectedSlot,
      notes: notes || undefined,
    });
    setConfirmed(res);
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello Vick Jacobs Atelier, I would like to book a ${mode} on ${selectedDate} at ${selectedSlot} regarding ${serviceInterest}.`
  );

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-12">
        {/* Left: Info & Instant WhatsApp Concierge */}
        <div className="space-y-8 lg:col-span-5">
          <div className="space-y-4">
            <Badge variant="gold">Private Appointments</Badge>
            <h1 className="font-serif text-5xl font-medium tracking-tight">
              Book a Fitting
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              Meet with our Master Tailor at our Amassoma, Bayelsa showroom for
              fabric swatches and anatomical measuring—or schedule a guided
              virtual video fitting from anywhere in the world.
            </p>
          </div>

          <div className="space-y-4 border border-border bg-surface p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brown">
              Showroom Details
            </p>
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{ATELIER_BANK_DETAILS.atelierAddress}</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-muted-foreground">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{ATELIER_BANK_DETAILS.hours}</span>
            </div>
          </div>

          <div className="border border-charcoal bg-charcoal p-6 text-background space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
              Prefer Instant Scheduling?
            </p>
            <h2 className="font-serif text-2xl">
              Direct WhatsApp Concierge
            </h2>
            <p className="text-xs leading-relaxed text-background/75">
              Message our Amassoma fitting desk directly with your selected date,
              mode, and style interest pre-filled.
            </p>
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button variant="gold" className="w-full">
                <Phone className="h-4 w-4" />
                Book on WhatsApp Now
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>

        {/* Right: Integrated Calendar & Booking Form */}
        <div className="lg:col-span-7">
          {confirmed ? (
            <div className="border border-border bg-surface-elevated p-8 sm:p-12 space-y-6">
              <div className="inline-flex items-center gap-2 border border-gold/40 bg-gold/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-brown">
                <CheckCircle2 className="h-3.5 w-3.5 text-gold" />
                Appointment Confirmed
              </div>
              <h2 className="font-serif text-4xl font-medium">
                We look forward to welcoming you, {confirmed.details.fullName}.
              </h2>
              <div className="grid gap-4 border-y border-border py-5 text-sm sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Booking Reference
                  </p>
                  <p className="mt-1 font-mono font-medium">
                    {confirmed.bookingRef}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Date &amp; Time
                  </p>
                  <p className="mt-1 font-medium">
                    {confirmed.details.date} · {confirmed.details.timeSlot}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Consultation Mode
                  </p>
                  <p className="mt-1 font-medium">{confirmed.details.mode}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Service
                  </p>
                  <p className="mt-1 font-medium">
                    {confirmed.details.serviceInterest}
                  </p>
                </div>
              </div>
              <Button variant="outline" onClick={() => setConfirmed(null)}>
                Book Another Appointment
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-8 border border-border bg-surface-elevated p-6 sm:p-10"
            >
              {/* Consultation Mode */}
              <div className="space-y-3">
                <Label>01 · Select Consultation Format</Label>
                <div className="grid gap-3 sm:grid-cols-2">
                  {(
                    [
                      "In-Person (Amassoma Atelier)",
                      "Virtual Video Fitting",
                    ] as const
                  ).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setMode(option)}
                      className={cn(
                        "flex items-center gap-3 border p-4 text-left text-sm transition-colors cursor-pointer",
                        mode === option
                          ? "border-charcoal bg-charcoal text-background"
                          : "border-border bg-background hover:border-charcoal"
                      )}
                    >
                      {option.includes("Virtual") ? (
                        <Video className="h-4 w-4 text-gold shrink-0" />
                      ) : (
                        <MapPin className="h-4 w-4 text-gold shrink-0" />
                      )}
                      <span className="font-medium">{option}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Integrated Calendar Strip */}
              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <CalendarIcon className="h-3.5 w-3.5 text-gold" />
                  02 · Choose Date (Mon – Sat)
                </Label>
                <div className="grid grid-cols-5 gap-2 sm:grid-cols-5">
                  {upcomingDays.map((day) => (
                    <button
                      key={day.iso}
                      type="button"
                      onClick={() => setSelectedDate(day.iso)}
                      className={cn(
                        "flex flex-col items-center border py-3 transition-colors cursor-pointer",
                        selectedDate === day.iso
                          ? "border-charcoal bg-charcoal text-background"
                          : "border-border bg-background hover:border-charcoal"
                      )}
                    >
                      <span className="font-mono text-[10px] uppercase opacity-70">
                        {day.weekday}
                      </span>
                      <span className="mt-0.5 font-serif text-xl font-medium">
                        {day.dayNum}
                      </span>
                      <span className="font-mono text-[10px] uppercase opacity-70">
                        {day.month}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slots */}
              <div className="space-y-3">
                <Label>03 · Select Time Slot</Label>
                <div className="flex flex-wrap gap-2.5">
                  {CONSULTATION_TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={cn(
                        "border px-4 py-2 font-mono text-xs transition-colors cursor-pointer",
                        selectedSlot === slot
                          ? "border-charcoal bg-charcoal text-background"
                          : "border-border bg-background hover:border-charcoal"
                      )}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Client Info */}
              <div className="space-y-4 border-t border-border pt-6">
                <div className="space-y-1.5">
                  <Label htmlFor="con-service">Service Interest</Label>
                  <select
                    id="con-service"
                    value={serviceInterest}
                    onChange={(e) => setServiceInterest(e.target.value)}
                    className="flex h-11 w-full border border-border bg-surface-elevated px-3 text-sm text-foreground focus-visible:outline-none focus-visible:border-gold"
                  >
                    {SERVICE_INTERESTS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="con-name">Full Name</Label>
                    <Input
                      id="con-name"
                      required
                      placeholder="Your name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="con-phone">Phone / WhatsApp</Label>
                    <Input
                      id="con-phone"
                      required
                      placeholder="+234 903 460 5784"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="con-email">Email Address</Label>
                  <Input
                    id="con-email"
                    type="email"
                    required
                    placeholder="client@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="con-notes">Notes (Optional)</Label>
                  <Textarea
                    id="con-notes"
                    placeholder="Any fabric preferences, event dates, or guest count (e.g. groomsmen)."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
              </div>

              {bookConsultation.isError && (
                <p className="text-xs text-red-700">
                  {bookConsultation.error.message}
                </p>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={bookConsultation.isPending}
              >
                {bookConsultation.isPending
                  ? "Confirming Slot..."
                  : "Confirm Fitting Appointment"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
