"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Layers,
  ShieldCheck,
} from "lucide-react";

const navItems = [
  "News",
  "Referenzen und Projekte",
  "Über uns",
  "Karriere",
  "Kontakt",
];

const planningServices = [
  "Integrale Planung und Beratung für KG 480 Gebäudeautomation und Systemintegration",
  "Integrale Planung für Neuerrichtung und Sanierung in allen Leistungsphasen der HOAI",
  "Projektentwicklung und Projektsteuerung",
  "Bauüberwachung und Bauleitung",
  "Projektoptimierung",
];

const executionServices = [
  "Programmierung Saia PG5 / EasyIO",
  "Programmierung RK-Tec / BACring",
  "Programmierung Siemens STEP 7",
  "Erstellung & Bearbeitung von R&I via AutoCAD / BricsCAD / Revit",
  "Erstellung & Bearbeitung von Automationsschemen und Funktionslisten via TRIC / WSCAD",
  "Erstellung & Bearbeitung von Schaltplänen via EPLAN Electric P8",
  "Erstellung & Bearbeitung von Erläuterungsberichten, konzeptionellen Funktionsbeschreibungen sowie Funktionsmatrixen",
  "Erstellung & Mitwirkung von Qualifizierungsdokumenten (IQ, OQ, PQ, FDS, ...)",
];

const references = [
  {
    title: "Deutsche Rentenversicherung Karlsruhe (DRV)",
    summary:
      "Planung der Migration der gesamten Anlagentechnik, Automationseinrichtungen (AE) sowie der Management- und Bedieneinrichtung (MBE) des Hochhauses über 20 Etagen inklusive Einzelraumregelung.",
    phases: ["LP1 Grundlagenermittlung", "LP2 Vorplanung"],
    scope: [
      "410, 420, 430, 434, 440, 450, 460, 470, 480",
      "Gebäude- und Anlagenautomation",
    ],
    location: "Karlsruhe",
    timeline: "2022 / 2023",
  },
  {
    title: "Ceran Technologie Center (CTC)",
    summary:
      "Planung eines neuen Automationsschwerpunktes (ASP) zur Verkettung mehrerer Abschaltszenarien durch Kopplung einer Inergen-Löschanlage und der Brandmeldeanlage (BMA).",
    phases: [
      "LP1 Grundlagenermittlung",
      "LP2 Vorplanung",
      "LP3 Entwurfsplanung",
      "LP5 Ausführungsplanung",
      "LP6 Vorbereitung der Vergabe",
    ],
    scope: [
      "430, 450, 474, 480",
      "Raumlufttechnik, Sicherheitstechnik und Automation",
    ],
    location: "Mainz",
    timeline: "2022 / 2023",
  },
  {
    title: "Null-Emissionshaus",
    summary:
      "Planung der kompletten Gebäudeautomation für ein neues Bürogebäude inklusive Raumautomationseinrichtungen, Energiemonitoring via Dashboards und technischem Monitoring zur Inbetriebnahme.",
    phases: [
      "LP3 Entwurfsplanung",
      "LP5 Ausführungsplanung",
      "LP6 Vorbereitung der Vergabe",
    ],
    scope: [
      "410, 420, 430, 434, 440, 450, 460, 480",
      "GA, RAE, PV-Einbindung und M-Bus-Monitoring",
    ],
    location: "Hamburg",
    timeline: "2021 / 2023",
  },
];

const trustItems = [
  { title: "Expertise in MSR", icon: ShieldCheck },
  { title: "HOAI Konform", icon: ShieldCheck },
  { title: "Zertifizierte Programmierer", icon: ShieldCheck },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f4f6f8] text-[#1a1a1a]">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <div className="flex items-center gap-2 text-sm tracking-[0.12em] text-[#0070f3]">
            <span className="font-semibold">IB-JK Ingenieurbüro</span>
          </div>
          <ul className="hidden items-center gap-7 text-sm text-slate-600 lg:flex">
            {navItems.map((item) => (
              <li key={item}>
                <a className="transition hover:text-[#1a1a1a]" href="#">
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#kontakt"
            className="rounded-lg bg-[#0070f3] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#005ecb]"
          >
            Direkt Anfragen!
          </a>
        </nav>
      </header>

      <main>
        <section className="px-5 pb-16 pt-14 md:px-8 md:pb-20 md:pt-20">
          <div className="mx-auto w-full max-w-[96rem]">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative h-[520px] w-full">
                <Image
                  src="/hero-fans.png"
                  alt="Technische Lüftungsanlage als Symbol für Gebäudeautomation"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-slate-900/25" />
              </div>

              <div className="relative md:absolute md:inset-y-0 md:right-0 md:w-[46%]">
                <div className="h-full bg-white p-7 md:rounded-l-[72px] md:p-10">
                  <p className="inline-flex items-center rounded-full border border-[#0070f3]/20 bg-[#0070f3]/5 px-4 py-2 text-xs font-mono uppercase tracking-[0.16em] text-[#0070f3]">
                    IB-JK Ingenieurbüro
                  </p>
                  <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[#1a1a1a] md:text-4xl">
                    Gebäudeautomation und MSR-Technik mit klarer,
                    verlässlicher Planung.
                  </h1>
                  <p className="mt-5 text-base leading-relaxed text-slate-600">
                    Planung von MSR-Technik, Gebäudeautomation sowie Migration
                    von bestehenden DDC&apos;s
                  </p>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0070f3] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#005ecb]">
                      Projekt anfragen <ArrowRight className="h-4 w-4" />
                    </button>
                    <button className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-6 py-3 text-sm font-medium text-slate-700 transition hover:border-[#0070f3] hover:text-[#0070f3]">
                      Referenzen ansehen
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="px-5 py-14 md:px-8 md:py-18">
          <div className="mx-auto w-full max-w-7xl">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="mb-10 flex items-end justify-between gap-4"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0070f3]">
                  Leistungen
                </p>
                <h2 className="mt-2 text-3xl font-semibold text-[#1a1a1a] md:text-4xl">
                  Unsere Leistungsspektren
                </h2>
              </div>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-2">
              <motion.article
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
              >
                <Layers className="mb-4 h-7 w-7 text-[#0070f3]" />
                <h3 className="mb-5 text-2xl font-semibold text-[#1a1a1a]">
                  Leistungsspektrum Planung
                </h3>
                <ul className="space-y-3 text-sm leading-relaxed text-slate-700">
                  {planningServices.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10b981]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>

              <motion.article
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
              >
                <Cpu className="mb-4 h-7 w-7 text-[#0070f3]" />
                <h3 className="mb-5 text-2xl font-semibold text-[#1a1a1a]">
                  Leistungsspektrum Ausführung
                </h3>
                <ul className="space-y-3 text-sm leading-relaxed text-slate-700">
                  {executionServices.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10b981]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            </div>
          </div>
        </section>

        <section className="px-5 py-14 md:px-8 md:py-18">
          <div className="mx-auto w-full max-w-7xl">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="mb-8"
            >
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0070f3]">
                Referenzen
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#1a1a1a] md:text-4xl">
                Ausgewählte Projekte
              </h2>
            </motion.div>

            <div className="grid gap-5 lg:grid-cols-3">
              {references.map((reference, index) => (
                <motion.article
                  key={reference.title}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  whileHover={{ y: -8, scale: 1.01 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#0070f3]/45 hover:shadow-[0_16px_45px_-20px_rgba(0,112,243,0.55)]"
                >
                  <h3 className="text-lg font-semibold text-[#1a1a1a]">
                    {reference.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {reference.summary}
                  </p>

                  <div className="mt-4 space-y-3 text-sm text-slate-700">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wide text-slate-500">
                        Leistungsphasen
                      </p>
                      <ul className="mt-1 space-y-1">
                        {reference.phases.map((phase) => (
                          <li key={phase}>- {phase}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wide text-slate-500">
                        Planungsleistungen
                      </p>
                      <ul className="mt-1 space-y-1">
                        {reference.scope.map((item) => (
                          <li key={item}>- {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-500 transition-colors duration-300 group-hover:border-[#0070f3]/30">
                    <p>Ort: {reference.location}</p>
                    <p>Planung / Fertigstellung: {reference.timeline}</p>
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="mt-10 flex justify-center"
            >
              <a
                href="#"
                className="inline-flex items-center rounded-lg bg-[#0070f3] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#005ecb]"
              >
                Weitere Projekte entdecken
              </a>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mt-14 overflow-hidden rounded-3xl border border-[#0070f3]/25 bg-gradient-to-r from-[#0070f3] to-[#0a63cb] p-7 text-white shadow-[0_24px_60px_-28px_rgba(0,112,243,0.75)] md:p-10"
            >
              <div className="grid items-center gap-7 lg:grid-cols-[1.25fr_0.75fr]">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/80">
                    Karriere bei IB-JK
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">
                    Planer Gebäudeautomation / MSR-Technik (m/w/d)
                  </h3>
                  <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/90 md:text-lg">
                    Steigen Sie als Planer Gebäudeautomation / MSR-Technik
                    (m/w/d) bei uns ein. Wir planen die Technik, egal ob
                    Industrie oder Büro. Meistern Sie die
                    Schnittstellenkoordination zu allen Gewerken der TGA.
                  </p>
                  <p className="mt-4 font-mono text-sm text-white/80">
                    Besteht ein Interesse an der MSR-Technik, finden wir die
                    passende Lösung und gehen hier gemeinsame Wege.
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-sm">
                  <p className="text-sm font-medium text-white/90">
                    Sie suchen eine Position mit Verantwortung und echten
                    Entwicklungsperspektiven?
                  </p>
                  <p className="mt-2 text-sm text-white/80">
                    Dann senden Sie uns jetzt Ihre Bewerbung.
                  </p>
                </div>
              </div>
              <div className="mt-7">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-semibold text-[#0a58b7] transition hover:bg-slate-100"
                >
                  Jetzt Bewerben <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="kontakt" className="px-5 py-14 md:px-8 md:py-18">
          <div className="mx-auto w-full max-w-7xl">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="mb-8"
            >
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0070f3]">
                Kontakt
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#1a1a1a] md:text-4xl">
                Anfrage senden oder vor Ort besuchen
              </h2>
            </motion.div>

            <div className="grid gap-6 lg:grid-cols-2">
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
              >
                <h3 className="text-2xl font-semibold text-[#1a1a1a]">
                  Schnelle Kontaktanfrage
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Beschreiben Sie kurz Ihr Projekt und wir melden uns zeitnah.
                </p>
                <form className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Ihr Name"
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-[#0070f3] focus:ring-2 focus:ring-[#0070f3]/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">
                      E-Mail
                    </label>
                    <input
                      type="email"
                      placeholder="name@unternehmen.de"
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-[#0070f3] focus:ring-2 focus:ring-[#0070f3]/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">
                      Nachricht
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Worum geht es in Ihrem Projekt?"
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-[#0070f3] focus:ring-2 focus:ring-[#0070f3]/20"
                    />
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center rounded-lg bg-[#0070f3] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#005ecb]"
                  >
                    Anfrage senden
                  </button>
                </form>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.08 }}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="p-6 md:p-8">
                  <h3 className="text-2xl font-semibold text-[#1a1a1a]">
                    Oder besuchen Sie uns vor Ort im Büro
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Vereinbaren Sie einen Termin und lernen Sie uns persönlich
                    kennen.
                  </p>
                  <p className="mt-4 text-sm font-medium text-slate-700">
                    Schwanenstr. 14
                    <br />
                    64739 Höchst i. Odw.
                  </p>
                </div>
                <div className="h-[320px] w-full border-t border-slate-200">
                  <iframe
                    title="Google Maps Standort IB-JK"
                    src="https://www.google.com/maps?q=Schwanenstr.%2014%2C%2064739%20H%C3%B6chst%20i.%20Odw.&output=embed"
                    className="h-full w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white px-5 py-12 md:px-8">
          <div className="mx-auto w-full max-w-7xl">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.4 }}
              className="grid gap-4 md:grid-cols-3"
            >
              {trustItems.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-4 text-sm text-slate-700"
                >
                  <item.icon className="h-4 w-4 text-[#10b981]" />
                  <span>{item.title}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-[#f8fafc] px-5 py-12 md:px-8">
        <div className="mx-auto grid w-full max-w-7xl gap-10 text-sm text-slate-600 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="mb-3 text-[#1a1a1a]">IB-JK Ingenieurbüro</h4>
            <p>Gebäudeautomation, MSR-Technik und zukunftssichere DDC-Migrationen.</p>
          </div>
          <div>
            <h4 className="mb-3 text-[#1a1a1a]">Leistungsfelder</h4>
            <ul className="space-y-2">
              <li>Fachplanung KG 480</li>
              <li>Programmierung & Inbetriebnahme</li>
              <li>Modernisierung Bestandssysteme</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-[#1a1a1a]">Unternehmen</h4>
            <ul className="space-y-2">
              <li>Referenzen</li>
              <li>Karriere</li>
              <li>Kontakt</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-[#1a1a1a]">Kontakt</h4>
            <ul className="space-y-2">
              <li>info@ib-jk.de</li>
              <li>+49 000 000000</li>
              <li>Deutschland</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-8 flex w-full max-w-7xl items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} IB-JK. Alle Rechte vorbehalten.</p>
        </div>
      </footer>
    </div>
  );
}
