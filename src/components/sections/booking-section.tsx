"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { format } from "date-fns";
import { CalendarIcon, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { TIME_SLOTS } from "@/lib/data";

type ServiceItem = { name: string; price: string };
type BarberItem = { name: string };

export function BookingSection() {
  const t = useTranslations("booking");
  const tForm = useTranslations("booking.form");
  const tServices = useTranslations("services");
  const tBarbers = useTranslations("barbers");
  const services = tServices.raw("items") as ServiceItem[];
  const barbers = tBarbers.raw("items") as BarberItem[];

  const [date, setDate] = useState<Date | undefined>();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="booking"
      className="py-24 md:py-32 px-5 md:px-8 bg-background relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-32 right-0 size-96 rounded-full bg-primary/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-3xl">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <ScrollReveal delay={150} className="mt-12">
          {submitted ? (
            <div className="rounded-lg border border-primary/30 bg-card p-10 text-center">
              <CheckCircle2 className="size-10 text-primary mx-auto" />
              <h3 className="mt-4 text-xl font-medium">
                {tForm("success_title")}
              </h3>
              <p className="mt-2 text-muted-foreground text-sm">
                {tForm("success_desc")}
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-border bg-card p-6 md:p-10 grid sm:grid-cols-2 gap-5"
            >
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">{tForm("name")}</Label>
                <Input
                  id="name"
                  required
                  placeholder={tForm("name_placeholder")}
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="phone">{tForm("phone")}</Label>
                <Input
                  id="phone"
                  required
                  type="tel"
                  placeholder={tForm("phone_placeholder")}
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label>{tForm("service")}</Label>
                <Select required>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={tForm("service_placeholder")} />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((s) => (
                      <SelectItem key={s.name} value={s.name}>
                        {s.name} — {s.price}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <Label>{tForm("barber")}</Label>
                <Select>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={tForm("barber_placeholder")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">{tForm("barber_any")}</SelectItem>
                    {barbers.map((b) => (
                      <SelectItem key={b.name} value={b.name}>
                        {b.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <Label>{tForm("date")}</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full justify-start font-normal text-foreground/90"
                    >
                      <CalendarIcon className="size-4" />
                      {date ? format(date, "PPP") : tForm("date_placeholder")}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      disabled={{ before: new Date() }}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="flex flex-col gap-2">
                <Label>{tForm("time")}</Label>
                <Select required>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={tForm("time_placeholder")} />
                  </SelectTrigger>
                  <SelectContent>
                    {TIME_SLOTS.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button type="submit" size="lg" className="sm:col-span-2 mt-2">
                {tForm("submit")}
              </Button>
            </form>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
