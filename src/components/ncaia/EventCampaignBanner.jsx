import React from "react";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, Clock, Star, ArrowRight } from "lucide-react";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import { eventCampaignContent as event } from "@/content/eventCampaignContent";

export default function EventCampaignBanner() {
  const [ref, isVisible] = useScrollAnimation();

  // Opens the registration page in a new tab; if the browser blocks the popup,
  // it falls back to navigating the current tab so the link always works.
  const openRegistration = (e) => {
    e.preventDefault();
    const win = window.open(event.ctaHref, "_blank");
    if (win) {
      win.opener = null;
    } else {
      window.location.href = event.ctaHref;
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-navy via-navy-light to-brass/20 relative overflow-hidden">
      <div
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-saffron/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-brass/20 blur-3xl"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-[auto_1fr] gap-10 lg:gap-14 items-center"
        >
          {/* Flyer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl shadow-navy/40 border border-white/10"
          >
            <img
              src={event.image.src}
              alt={event.image.alt}
              className="w-full h-auto block"
              loading="lazy"
            />
          </motion.div>

          {/* Details */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-saffron/15 text-saffron text-xs font-bold uppercase tracking-wider mb-5">
              <CalendarDays size={14} />
              {event.badge}
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3 leading-tight">
              {event.title}
            </h2>
            <p className="text-brass text-sm sm:text-base font-semibold uppercase tracking-wider mb-4">
              {event.subtitle}
            </p>
            <p className="text-white/70 leading-relaxed mb-7 max-w-xl mx-auto lg:mx-0">
              {event.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-7 text-left">
              <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                <div className="flex items-center gap-2 text-saffron text-xs font-bold uppercase tracking-wider mb-2">
                  <Clock size={14} /> Date &amp; Time
                </div>
                <p className="text-white font-semibold text-sm">{event.date}</p>
                <p className="text-white/60 text-sm">{event.time}</p>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                <div className="flex items-center gap-2 text-saffron text-xs font-bold uppercase tracking-wider mb-2">
                  <MapPin size={14} /> Venue
                </div>
                {event.venue.map((line) => (
                  <p key={line} className="text-white/70 text-sm leading-snug">
                    {line}
                  </p>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <p className="text-white/40 text-xs font-bold uppercase tracking-wider mb-3">
                Event Highlights
              </p>
              <ul className="flex flex-wrap justify-center lg:justify-start gap-2">
                {event.highlights.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/75 text-xs font-medium"
                  >
                    <Star size={11} className="text-brass" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={event.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={openRegistration}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-xl bg-saffron text-white hover:bg-saffron-dark transition-all duration-300 shadow-lg shadow-saffron/30 hover:shadow-saffron/50 hover:-translate-y-0.5"
            >
              {event.cta}
              <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-12 pt-6 border-t border-white/10 text-center text-white/50 text-sm italic"
        >
          {event.footerNote}
        </motion.p>
      </div>
    </section>
  );
}
