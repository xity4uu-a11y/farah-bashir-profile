"use client";

import React, { useState } from "react";
import { INITIATIVES, MILESTONES, PARTNERS, PRESS, VOICES } from "@/data/profile";

export function FarahProfile() {
  const [openId, setOpenId] = useState<string>("founding");
  const [voiceIdx, setVoiceIdx] = useState<number>(0);
  const voice = VOICES[voiceIdx] ?? VOICES[0];

  return (
    <div className="min-h-screen bg-[#faf7f1] text-[#1e2a23]">
      {/* HEADER */}
      <header className="sticky top-0 z-30 border-b border-[#e8e2d5] bg-[#faf7f1]/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <a href="#top" className="flex items-baseline gap-3 transition-opacity hover:opacity-70">
            <span className="text-[15px] font-medium tracking-[-0.01em] text-[#1e2a23]">
              Farah Bashir
            </span>
            <span className="urdu text-[15px] text-[#1f6f4a]" style={{ lineHeight: 1.6 }}>
              فرح بشیر
            </span>
          </a>
          <nav aria-label="Primary" className="flex items-center gap-6 sm:gap-8">
            {[
              { label: "Story", href: "#story" },
              { label: "Work", href: "#work" },
              { label: "Journey", href: "#journey" },
              { label: "Press", href: "#press" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] text-[#4b5563] transition-colors hover:text-[#1f6f4a]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        {/* COVER */}
        <section className="mx-auto max-w-[1240px] px-6 pb-20 pt-14 sm:px-10 lg:px-14 lg:pb-24">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6 lg:min-h-[590px] lg:py-4">
              <div>
                <p className="text-[13px] text-[#9a7a44]">
                  Dera Ghazi Khan · South Punjab · Pakistan
                </p>

                <h1 className="mt-6 font-display text-[60px] font-medium leading-[1.02] tracking-[-0.02em] text-[#1e2a23] sm:text-[76px] lg:text-[86px]">
                  Farah
                  <br />
                  Bashir
                </h1>
                <p className="urdu mt-2 text-[34px] text-[#1f6f4a]" style={{ lineHeight: 1.9 }}>
                  فرح بشیر
                </p>

                <p className="mt-6 max-w-[470px] text-[16.5px] font-light leading-[1.75] text-[#3f4a44]">
                  Founder of the Dera Ghazi Khan Women Chamber of Commerce &amp;
                  Industry and a member of the FPCCI General Body—bringing the
                  craft and enterprise of South Punjab’s home-based women to
                  national exhibitions and international markets.
                </p>
              </div>

              <div className="mt-12 border-t border-[#e8e2d5] pt-7 lg:mt-0">
                <div className="flex flex-wrap items-center gap-x-9 gap-y-3 text-[13px]">
                  <a
                    href="#story"
                    className="inline-flex items-center gap-2 border-b border-[#1f6f4a] pb-1 text-[#1f6f4a] transition-opacity hover:opacity-70"
                  >
                    <span>Read her story</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 border-b border-transparent pb-1 text-[#4b5563] transition-colors hover:border-[#1f6f4a] hover:text-[#1f6f4a]"
                  >
                    <span>The chamber’s work</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <a
                    href="https://dgkwcci.pk/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border-b border-transparent pb-1 text-[#4b5563] transition-colors hover:border-[#1f6f4a] hover:text-[#1f6f4a]"
                  >
                    <span>DGKWCCI</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>

            <figure className="lg:col-span-5 lg:col-start-8">
              <div className="overflow-hidden bg-[#efe8da]">
                <img
                  src="/images/mirror-work-cover.jpg"
                  alt="Hand-embroidered mirror-work textile in madder red, indigo and ivory beside a terracotta bowl of silk threads on a sheesham bench"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <figcaption className="mt-3.5 flex items-center justify-between text-[12px] text-[#7a7266]">
                <span>Hand embroidery of the Koh-e-Suleman region</span>
                <span>Plate I</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* PARTNERS BAND */}
        <section aria-label="Partners and platforms" className="border-y border-[#e8e2d5] bg-[#f3ede1]">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-6 py-6 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-14">
            <span className="shrink-0 text-[12px] text-[#7a7266]">Platforms &amp; partners</span>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
              {PARTNERS.map((p) => (
                <span key={p} className="font-display text-[18px] text-[#2a3530]">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* STORY */}
        <section id="story" className="mx-auto max-w-[1240px] px-6 py-24 sm:px-10 lg:px-14 lg:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <h2 className="font-display text-[40px] font-medium leading-[1.1] tracking-[-0.015em] sm:text-[46px]">
                  A Chamber of
                  <br />
                  Her Own
                </h2>
                <p className="mt-5 max-w-[260px] text-[14px] font-light leading-[1.75] text-[#5b6660]">
                  From home-based work in the villages of Dera Ghazi Khan to
                  the halls of WEXNET, FPCCI and Jeddah.
                </p>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-7 lg:col-start-6">
              <p className="font-display text-[23px] leading-[1.55] text-[#1e2a23] sm:text-[25px]">
                In a region where many women build their livelihoods quietly
                from home, Farah Bashir set out to give them something they
                had never had—an institution, a voice, and a path to the
                market.
              </p>

              <div className="space-y-6 text-[16px] font-light leading-[1.85] text-[#3f4a44]">
                <p>
                  On <strong className="font-medium text-[#1e2a23]">29 May 2021</strong>,
                  she founded the{" "}
                  <strong className="font-medium text-[#1e2a23]">
                    Dera Ghazi Khan Women Chamber of Commerce &amp; Industry
                  </strong>{" "}
                  as the voice of underprivileged women entrepreneurs of South
                  Punjab. Its purpose was simple and practical: help women who
                  sew, embroider, cook and trade on a small scale to polish
                  their work, register it, finance it and take it forward.
                </p>
                <p>
                  Under her leadership the chamber signed agreements with{" "}
                  <em>Ghazi University</em>, the <em>Arts Council DG Khan</em>,{" "}
                  <em>Mir Chakar Khan Rind University of Technology</em> and the{" "}
                  <em>Brooklyn Chamber</em> in the United States, opened an
                  embroidery center that now employs 26 women, and established
                  a skills and incubation institute at Darkhana Wala.
                </p>
                <p>
                  She carried the work of Dera Ghazi Khan to TDAP’s{" "}
                  <strong className="font-medium text-[#1e2a23]">WEXNET 2025</strong>{" "}
                  in Lahore—where she was honoured with a shield by the
                  Secretary of TDAP—represents her chamber in the{" "}
                  <strong className="font-medium text-[#1e2a23]">FPCCI General Body</strong>,
                  and has pursued a dedicated display space for South Punjab’s
                  women-made products in{" "}
                  <strong className="font-medium text-[#1e2a23]">Jeddah, Saudi Arabia</strong>.
                </p>
              </div>

              <div className="border-r-2 border-[#c49e5f] bg-[#f3ede1] px-6 py-5">
                <p className="urdu text-right text-[18px] text-[#1e2a23]">
                  فرح بشیر نے 29 مئی 2021 کو ڈیرہ غازی خان ویمن چیمبر آف کامرس
                  اینڈ انڈسٹری کی بنیاد رکھی، تاکہ جنوبی پنجاب کی وہ خواتین جو
                  گھروں سے چھوٹا کاروبار کرتی ہیں، انہیں اپنا ادارہ، اپنی آواز
                  اور بڑی منڈیوں تک رسائی ملے۔
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* DIPTYCH */}
        <section className="bg-[#f3ede1] py-20 lg:py-28">
          <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
              <figure>
                <div className="overflow-hidden bg-[#e8e0d0]">
                  <img
                    src="/images/koh-e-suleman.jpg"
                    alt="Monochrome landscape of the Koh-e-Suleman mountain ridges near Dera Ghazi Khan"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex flex-col gap-1 border-t border-[#ddd3c0] pt-3.5 text-[12.5px] leading-relaxed text-[#5f5a50]">
                  <span className="font-medium text-[#1e2a23]">Plate II — Koh-e-Suleman</span>
                  <span>
                    Where Baloch and Saraiki traditions meet—the landscape that
                    shapes the craft of Dera Ghazi Khan.
                  </span>
                </figcaption>
              </figure>
              <figure>
                <div className="overflow-hidden bg-[#e8e0d0]">
                  <img
                    src="/images/embroidery-hoop.jpg"
                    alt="Monochrome close-up of an embroidery hoop with geometric mirror-work in progress"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex flex-col gap-1 border-t border-[#ddd3c0] pt-3.5 text-[12.5px] leading-relaxed text-[#5f5a50]">
                  <span className="font-medium text-[#1e2a23]">Plate III — From Home to Market</span>
                  <span>
                    A skill practised at home becomes a livelihood: the
                    chamber’s embroidery center employs 26 women.
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* INITIATIVES */}
        <section id="work" className="mx-auto max-w-[1240px] px-6 py-24 sm:px-10 lg:px-14 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-[40px] font-medium leading-[1.1] tracking-[-0.015em] sm:text-[46px]">
                The Work
              </h2>
              <p className="mt-5 max-w-[270px] text-[14px] font-light leading-[1.75] text-[#5b6660]">
                Practical institutions for women who want to start—or
                grow—something meaningful from home.
              </p>
            </div>
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                {INITIATIVES.map((item) => (
                  <div key={item.label} className="border-t border-[#e0d8c8] py-6">
                    <p className="font-display text-[38px] leading-none text-[#1f6f4a]">{item.figure}</p>
                    <h3 className="mt-3 text-[15px] font-medium text-[#1e2a23]">{item.label}</h3>
                    <p className="mt-1.5 text-[14px] font-light leading-[1.7] text-[#4b5563]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* VOICE PLATE */}
        <section className="bg-[#155a3b] py-28 text-[#f6efe2] lg:py-36">
          <div className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-14">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
              <span className="text-[13px] font-light text-[#d9c49b]">In Her Words — {voice.theme}</span>
              <div className="flex items-center gap-6" role="tablist" aria-label="Selected words">
                {VOICES.map((v, idx) => {
                  const selected = idx === voiceIdx;
                  return (
                    <button
                      key={v.numeral}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setVoiceIdx(idx)}
                      className={`pb-1 font-display text-[19px] transition-colors ${
                        selected
                          ? "border-b border-[#c49e5f] text-white"
                          : "border-b border-transparent text-[#8fb5a2] hover:text-[#e6f0ea]"
                      }`}
                    >
                      {v.numeral}
                    </button>
                  );
                })}
              </div>
            </div>

            <blockquote className="mt-12 lg:mt-16">
              {voice.urdu ? (
                <p className="urdu text-right text-[28px] text-white sm:text-[34px] lg:text-[38px]" style={{ lineHeight: 2.1 }}>
                  ”{voice.text}“
                </p>
              ) : (
                <p className="font-display text-[30px] leading-[1.3] text-white sm:text-[40px] lg:text-[46px]">
                  “{voice.text}”
                </p>
              )}
              <footer className="mt-10 text-[14px] font-light text-[#c7d9cf]">— {voice.attribution}</footer>
            </blockquote>
          </div>
        </section>

        {/* JOURNEY LEDGER */}
        <section id="journey" className="mx-auto max-w-[1240px] px-6 py-24 sm:px-10 lg:px-14 lg:py-28">
          <div className="flex flex-col justify-between gap-4 pb-12 sm:flex-row sm:items-end">
            <h2 className="font-display text-[40px] font-medium leading-[1.1] tracking-[-0.015em] sm:text-[46px]">
              The Journey
            </h2>
            <p className="text-[13px] text-[#7a7266]">Select any milestone to read more</p>
          </div>

          <div className="divide-y divide-[#e0d8c8] border-y border-[#e0d8c8]">
            {MILESTONES.map((m) => {
              const isOpen = openId === m.id;
              return (
                <div key={m.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? "" : m.id)}
                    className="group grid w-full grid-cols-12 items-baseline gap-4 py-6 text-left transition-colors hover:bg-[#f3ede1]"
                  >
                    <span className="col-span-4 text-[13px] text-[#7a7266] sm:col-span-3 lg:col-span-2">{m.period}</span>
                    <span className="col-span-7 font-display text-[23px] leading-tight text-[#1e2a23] sm:col-span-5 lg:col-span-4 sm:text-[25px]">
                      {m.title}
                    </span>
                    <span className="col-span-10 col-start-1 text-[14px] text-[#3f4a44] sm:col-span-3 sm:col-start-auto lg:col-span-3">
                      {m.role}
                    </span>
                    <span className="hidden whitespace-nowrap text-right text-[13px] text-[#7a7266] lg:col-span-2 lg:block">
                      {m.place}
                    </span>
                    <span
                      aria-hidden="true"
                      className="col-span-1 col-start-12 row-start-1 text-right text-[18px] font-light text-[#7a7266] transition-colors group-hover:text-[#1f6f4a] sm:row-start-auto"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="grid grid-cols-12 pb-7 pt-1">
                      <div className="col-span-12 sm:col-span-9 sm:col-start-4 lg:col-span-8 lg:col-start-3">
                        <p className="max-w-2xl text-[15px] font-light leading-[1.8] text-[#3f4a44]">{m.note}</p>
                        {m.source && (
                          <a
                            href={m.source.href}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-3 inline-flex items-center gap-1.5 text-[12px] text-[#1f6f4a] hover:underline"
                          >
                            Source: {m.source.label} <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* PRESS */}
        <section id="press" className="border-t border-[#e8e2d5] bg-white py-24 lg:py-28">
          <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="font-display text-[40px] font-medium leading-[1.1] tracking-[-0.015em] sm:text-[46px]">
                  In the Press
                </h2>
                <p className="mt-5 max-w-[270px] text-[14px] font-light leading-[1.75] text-[#5b6660]">
                  National coverage of WEXNET 2025, Ghazi University and the
                  chamber’s work.
                </p>
              </div>
              <div className="lg:col-span-8">
                <div className="divide-y divide-[#e8e2d5] border-t border-[#e8e2d5]">
                  {PRESS.map((p) => (
                    <a
                      key={p.href}
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group grid grid-cols-12 items-baseline gap-4 py-5 transition-colors hover:bg-[#faf7f1]"
                    >
                      <span className="col-span-3 text-[13px] text-[#7a7266] sm:col-span-2">{p.date}</span>
                      <span className="col-span-8 text-[13.5px] font-medium text-[#1e2a23] sm:col-span-3">{p.outlet}</span>
                      <span className="col-span-11 col-start-1 text-[15px] font-light text-[#3f4a44] transition-colors group-hover:text-[#1f6f4a] sm:col-span-6 sm:col-start-auto">
                        {p.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className="col-span-1 col-start-12 row-start-1 text-right text-[14px] text-[#7a7266] group-hover:text-[#1f6f4a] sm:row-start-auto"
                      >
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* CONTACT */}
      <footer id="contact" className="border-t border-[#e8e2d5] bg-[#f3ede1] py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[36px] font-medium leading-[1.1] sm:text-[42px]">Contact</h2>
              <p className="mt-4 max-w-sm text-[15px] font-light leading-[1.75] text-[#4b5563]">
                For partnerships, exhibitions, training programmes and
                market linkages for the women entrepreneurs of Dera Ghazi Khan.
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="divide-y divide-[#ddd3c0] border-t border-[#ddd3c0]">
                {[
                  { label: "Women Chamber DG Khan", detail: "dgkwcci.pk", href: "https://dgkwcci.pk/" },
                  { label: "Email", detail: "dgkwcci@gmail.com", href: "mailto:dgkwcci@gmail.com" },
                  { label: "Office", detail: "064-2408185 · Mon–Sat, 9am–5pm", href: "tel:+92642408185" },
                  { label: "Facebook", detail: "facebook.com/dgkwcci", href: "https://www.facebook.com/dgkwcci/" },
                ].map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group flex items-baseline justify-between gap-4 py-4 text-[14px]"
                  >
                    <span className="font-medium text-[#1e2a23]">{l.label}</span>
                    <span className="text-[13px] font-light text-[#5b6660] group-hover:text-[#1f6f4a]">{l.detail}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-20 flex flex-col justify-between gap-3 border-t border-[#ddd3c0] pt-8 text-[12px] text-[#7a7266] sm:flex-row sm:items-center">
            <span>
              Farah Bashir · <span className="urdu" style={{ lineHeight: 1.6 }}>فرح بشیر</span>
            </span>
            <span>Dera Ghazi Khan · South Punjab</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
