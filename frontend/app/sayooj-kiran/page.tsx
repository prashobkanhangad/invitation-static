import type { Metadata } from "next";
import { invytoDisplay as display, invytoSans as sans } from "@/lib/invytoFonts";
import { Countdown } from "./Countdown";
import { KeepTop } from "./KeepTop";
import { Reveal } from "./Reveal";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.invyto.in"),
  title: {
    absolute: "Sayooj & Kiran | Wedding Invitation",
  },
  description:
    "Celebrate the wedding of Sayooj and Kiran on Sunday, 06 December 2026 at KH Hall, Kalanad. Muhurtham 11:30 AM–12:30 PM. Reception 6 PM–9 PM at Sayoojyam, Thaikkadappuram.",
  keywords: [
    "Sayooj and Kiran wedding",
    "digital wedding invitation",
    "Nileshwaram wedding",
    "Kalanad wedding",
    "Kasaragod wedding invitation",
  ],
  authors: [{ name: "Sayooj & Kiran" }],
  creator: "Invyto",
  publisher: "Invyto",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "https://www.invyto.in/sayooj-kiran",
  },
  openGraph: {
    title: "Sayooj & Kiran | Wedding Invitation",
    description:
      "Join us on Sunday, 06 December 2026 at KH Hall, Kalanad — muhurtham 11:30 AM to 12:30 PM.",
    url: "https://www.invyto.in/sayooj-kiran",
    siteName: "Invyto",
    images: [
      {
        url: "https://www.invyto.in/sayooj-kiran/og.jpg",
        width: 1200,
        height: 630,
        alt: "Sayooj and Kiran",
        type: "image/jpeg",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sayooj & Kiran | Wedding Invitation",
    description: "Save the date — 06 December 2026 at KH Hall, Kalanad.",
    images: ["https://www.invyto.in/sayooj-kiran/og.jpg"],
    creator: "@invyto",
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "wedding",
};

const VENUE_MAP =
  "https://www.google.com/maps/search/?api=1&query=KH+Hall+Kalanad+Kasaragod";

const RESIDENCE_MAP =
  "https://www.google.com/maps/search/?api=1&query=Sayoojyam+Thaikkadappuram+Nileshwaram+Kasaragod";

const WEDDING_CALENDAR =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sayooj%20%26%20Kiran%20—%20Wedding&dates=20261206T113000/20261206T123000&details=Wedding%20of%20Sayooj%20%26%20Kiran%20at%20KH%20Hall%2C%20Kalanad.%20Muhurtham%2011%3A30%20AM%20to%2012%3A30%20PM.&location=KH%20Hall%2C%20Kalanad%2C%20Kasaragod&ctz=Asia%2FKolkata";

const RECEPTION_CALENDAR =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sayooj%20%26%20Kiran%20—%20Reception&dates=20261206T180000/20261206T210000&details=Reception%20at%20Sayoojyam%2C%20Thaikkadappuram%2C%20Nileshwaram.%206%20PM%20to%209%20PM.&location=Sayoojyam%2C%20Thaikkadappuram%2C%20Nileshwaram%2C%20Kasaragod&ctz=Asia%2FKolkata";

const gallery = [
  {
    src: "/sayooj/web/02-handkiss.jpg",
    alt: "Sayooj kissing Kiran's hand",
    wide: false,
    position: "object-center",
  },
  {
    src: "/sayooj/web/03-lean.jpg",
    alt: "Sayooj and Kiran portrait",
    wide: false,
    position: "object-[center_20%]",
  },
  {
    src: "/sayooj/web/05-close.jpg",
    alt: "Sayooj kissing Kiran's forehead",
    wide: true,
    position: "object-[center_0%]",
  },
  {
    src: "/sayooj/web/09-pair.jpg",
    alt: "Sayooj and Kiran together",
    wide: false,
    position: "object-center",
  },
  {
    src: "/sayooj/web/08-soft.jpg",
    alt: "Soft candid of Sayooj and Kiran",
    wide: false,
    position: "object-center",
  },
  {
    src: "/sayooj/web/10-warm.jpg",
    alt: "Warm portrait of Sayooj and Kiran",
    wide: true,
    position: "object-[center_18%]",
  },
] as const;

export default function SayoojKiranInvitation() {
  return (
    <main
      className={`${sans.className} relative z-10 min-h-screen bg-[#f3f5f7] text-[#1c2430]`}
    >
      <style>{`
        @keyframes sk-fade {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes sk-hero {
          0% { opacity: 0; transform: scale(1.08); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes sk-draw {
          from { transform: scaleX(0); opacity: 0; }
          to { transform: scaleX(1); opacity: 1; }
        }
        .sk-fade { animation: sk-fade 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.45s both; }
        .sk-fade-2 { animation: sk-fade 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.62s both; }
        .sk-fade-3 { animation: sk-fade 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.78s both; }
        .sk-hero-img {
          transform-origin: center 28%;
          animation: sk-hero 2.2s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .sk-draw { transform-origin: left center; animation: sk-draw 0.9s ease 0.95s both; }
        .sk-reveal {
          opacity: 0;
          transform: translateY(18px);
          transition: opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1), transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .sk-reveal-in {
          opacity: 1;
          transform: translateY(0);
        }
        .sk-photo {
          filter: contrast(1.03) saturate(0.96) brightness(1.02);
        }
      `}</style>

      <KeepTop />

      <article className="mx-auto min-h-screen max-w-[460px] overflow-x-hidden bg-[#fafbfc] shadow-[0_24px_80px_rgba(28,36,48,0.12)] md:my-10 md:min-h-0">
        {/* Hero */}
        <section className="relative isolate min-h-[100svh] overflow-hidden">
          <img
            src="/sayooj/web/01-hero.jpg"
            alt="Sayooj and Kiran looking at each other by the window"
            width={933}
            height={1400}
            fetchPriority="high"
            className="sk-hero-img absolute inset-0 h-full w-full object-cover object-[center_22%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(250,251,252,0.08) 0%, rgba(250,251,252,0.12) 38%, rgba(28,36,48,0.28) 68%, rgba(28,36,48,0.78) 100%)",
            }}
            aria-hidden
          />
          <div className="absolute inset-x-0 bottom-0 px-7 pb-12 pt-40 text-[#fafbfc]">
            <p className="sk-fade text-[11px] font-light uppercase tracking-[0.36em] text-white/75">
              Wedding invitation
            </p>
            <h1
              className={`sk-fade-2 ${display.className} mt-4 text-[3.35rem] font-light leading-[0.92] tracking-[-0.03em]`}
            >
              Sayooj
              <span className="mx-2 text-[1.5rem] italic text-[#d4c4a8]">
                &
              </span>
              Kiran
            </h1>
            <div className="sk-draw mt-6 h-px w-14 bg-[#d4c4a8]" aria-hidden />
            <p className="sk-fade-3 mt-5 text-[14px] font-light tracking-[0.06em] text-white/85">
              Sunday · 06 December 2026
            </p>
            <a
              href="#details"
              className="sk-fade-3 mt-8 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-white"
            >
              <span className="sk-draw h-px w-10 bg-[#d4c4a8]" aria-hidden />
              Open invitation
            </a>
          </div>
        </section>

        {/* Blessing + hosts */}
        <section
          id="details"
          className="relative px-7 py-16 text-center"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(212,196,168,0.18), transparent 55%), #fafbfc",
          }}
        >
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#9a8570]">
              Shri Kurumba Bhagavathi Prasanna
            </p>
            <div
              className="mx-auto mt-5 h-px w-12 bg-gradient-to-r from-transparent via-[#c4b08e] to-transparent"
              aria-hidden
            />
            <p
              className={`${display.className} mt-7 text-[1.45rem] font-light italic leading-snug text-[#1c2430]`}
            >
              We solicit your gracious presence and blessings with family and
              friends on the occasion of the marriage of our son.
            </p>
          </Reveal>

          <Reveal delayMs={120}>
            <p className="mt-12 text-[10px] font-medium uppercase tracking-[0.3em] text-[#7a8490]">
              With love
            </p>
            <p
              className={`${display.className} mt-3 text-[1.55rem] font-normal leading-snug text-[#1c2430]`}
            >
              Sri. T.P. Swamikutty
              <br />
              &amp; Smt. Prabha Swamikutty
            </p>
            <p className="mt-4 text-[13px] font-light leading-relaxed text-[#5c6774]">
              Sayoojyam, Thaikkadappuram
              <br />
              Nileshwaram, Kasaragod Dist.
            </p>
            <a
              href="tel:9847480984"
              className="mt-4 inline-block text-[12px] tracking-[0.08em] text-[#9a8570]"
            >
              98474 80984
            </a>
          </Reveal>
        </section>

        <section className="bg-[#fafbfc]">
          <img
            src="/sayooj/web/11-after-details.jpg"
            alt="Sayooj and Kiran"
            width={933}
            height={1400}
            loading="lazy"
            className="sk-photo h-auto w-full"
          />
        </section>

        {/* Couple */}
        <section className="border-y border-[#e6eaee] bg-white px-7 py-14">
          <Reveal>
            <p className="text-center text-[10px] font-medium uppercase tracking-[0.32em] text-[#7a8490]">
              Groom
            </p>
            <p
              className={`${display.className} mt-3 text-center text-[2.4rem] font-light leading-none tracking-[-0.02em] text-[#1c2430]`}
            >
              Sayooj
            </p>
            <p className="mt-3 text-center text-[13px] font-light text-[#5c6774]">
              N/o. Madhu B.K.
            </p>
          </Reveal>
          <Reveal delayMs={80}>
            <p
              className={`${display.className} my-8 text-center text-[1.1rem] italic text-[#9a8570]`}
            >
              with
            </p>
          </Reveal>
          <Reveal delayMs={140}>
            <p className="text-center text-[10px] font-medium uppercase tracking-[0.32em] text-[#7a8490]">
              Bride
            </p>
            <p
              className={`${display.className} mt-3 text-center text-[2.4rem] font-light leading-none tracking-[-0.02em] text-[#1c2430]`}
            >
              Kiran
            </p>
            <p className="mt-3 text-center text-[13px] font-light leading-relaxed text-[#5c6774]">
              Daughter of Mr. &amp; Mrs. Roshni Shanmughan
              <br />
              New Roshan Villa, Adukathbail North Beach
              <br />
              Kasaragod
            </p>
            <p className="mt-3 text-center text-[12px] font-light text-[#7a8490]">
              N/o. Rajesh Vishwanath &amp; Ramesh Vishwanath
            </p>
          </Reveal>
        </section>

        <section className="bg-[#fafbfc]">
          <img
            src="/sayooj/web/04-window.jpg"
            alt="Sayooj and Kiran by soft window light"
            width={933}
            height={1400}
            loading="lazy"
            className="sk-photo h-auto w-full"
          />
        </section>

        {/* Ceremony */}
        <section className="px-7 py-16">
          <Reveal>
            <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#9a8570]">
              Wedding ceremony
            </p>
            <p
              className={`${display.className} mt-5 text-[4.6rem] font-light leading-none tracking-[-0.04em] text-[#1c2430]`}
            >
              06
            </p>
            <p className="mt-2 text-[14px] font-light tracking-[0.08em] text-[#9a8570]">
              December 2026 · Sunday
            </p>
            <a
              href={WEDDING_CALENDAR}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-[11px] uppercase tracking-[0.22em] text-[#9a8570] underline decoration-[#d8cfc0] underline-offset-4"
            >
              Add to calendar
            </a>
          </Reveal>

          <div className="mt-12 space-y-10">
            <Reveal delayMs={100}>
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#7a8490]">
                Muhurtham
              </p>
              <p
                className={`${display.className} mt-3 text-[1.55rem] font-normal text-[#1c2430]`}
              >
                11:30 AM – 12:30 PM
              </p>
            </Reveal>
            <Reveal delayMs={160}>
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#7a8490]">
                Venue
              </p>
              <p
                className={`${display.className} mt-3 text-[1.55rem] font-normal text-[#1c2430]`}
              >
                KH Hall, Kalanad
              </p>
              <p className="mt-2 text-[13px] font-light text-[#5c6774]">
                Kasaragod
              </p>
              <a
                href={VENUE_MAP}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-[11px] uppercase tracking-[0.22em] text-[#9a8570] underline decoration-[#d8cfc0] underline-offset-4"
              >
                Get directions
              </a>
            </Reveal>
          </div>

          <Reveal delayMs={200}>
            <Countdown numeralClass={display.className} />
          </Reveal>
        </section>

        {/* Reception */}
        <section
          className="px-7 py-16 text-center"
          style={{
            background:
              "linear-gradient(180deg, #eef2f5 0%, #f7f8fa 100%)",
          }}
        >
          <Reveal>
            <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#9a8570]">
              Reception
            </p>
            <div
              className="mx-auto mt-5 h-px w-12 bg-gradient-to-r from-transparent via-[#c4b08e] to-transparent"
              aria-hidden
            />
            <p
              className={`${display.className} mt-7 text-[1.45rem] font-light italic leading-snug text-[#1c2430]`}
            >
              Join us afterwards at our residence
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-6">
            <Reveal delayMs={100}>
              <div className="text-center">
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#7a8490]">
                  Time
                </p>
                <p
                  className={`${display.className} mt-3 text-[1.25rem] font-normal text-[#1c2430]`}
                >
                  6 PM – 9 PM
                </p>
                <a
                  href={RECEPTION_CALENDAR}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-[11px] uppercase tracking-[0.2em] text-[#9a8570] underline decoration-[#d8cfc0] underline-offset-4"
                >
                  Add to calendar
                </a>
              </div>
            </Reveal>
            <Reveal delayMs={160}>
              <div className="text-center">
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#7a8490]">
                  Place
                </p>
                <p
                  className={`${display.className} mt-3 text-[1.25rem] font-normal text-[#1c2430]`}
                >
                  Sayoojyam
                </p>
                <p className="mt-1 text-[12px] font-light text-[#5c6774]">
                  Thaikkadappuram
                </p>
                <a
                  href={RESIDENCE_MAP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-[11px] uppercase tracking-[0.2em] text-[#9a8570] underline decoration-[#d8cfc0] underline-offset-4"
                >
                  Get directions
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Gallery */}
        <section className="bg-white px-0 py-2">
          <Reveal>
            <p className="px-7 pb-6 pt-10 text-center text-[10px] font-medium uppercase tracking-[0.34em] text-[#7a8490]">
              Moments
            </p>
          </Reveal>
          <div className="grid grid-cols-2 gap-1">
            {gallery.map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.wide ? 1400 : 700}
                height={photo.wide ? 933 : 1050}
                loading="lazy"
                className={`sk-photo h-auto w-full object-cover ${photo.position} ${
                  photo.wide ? "col-span-2 aspect-[16/10]" : "aspect-[3/4]"
                }`}
              />
            ))}
          </div>
        </section>

        <section className="bg-[#fafbfc]">
          <img
            src="/sayooj/web/06-sit.jpg"
            alt="Sayooj and Kiran in a quiet moment"
            width={933}
            height={1400}
            loading="lazy"
            className="sk-photo h-auto w-full"
          />
        </section>

        {/* Closing */}
        <footer className="px-7 py-16 text-center">
          <Reveal>
            <p
              className={`${display.className} text-[1.5rem] font-light italic leading-snug text-[#1c2430]`}
            >
              Your gracious presence
              <br />
              is our greatest blessing.
            </p>
          </Reveal>
          <Reveal delayMs={120}>
            <div
              className="mx-auto mt-8 h-px w-10 bg-[#c4b08e]/70"
              aria-hidden
            />
            <p className="mt-8 text-[12px] font-light leading-relaxed text-[#5c6774]">
              With best wishes
              <br />
              Upasana Holidays Kanhangad
              <br />
              Relatives &amp; Friends
            </p>
            <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.22em] text-[#9a8570]">
              Presents in blessings only
            </p>
            <p
              className={`${display.className} mt-10 text-[1.35rem] font-light italic text-[#1c2430]`}
            >
              Sayooj with Kiran
            </p>
            <p className="mt-2 text-[12px] font-light tracking-[0.06em] text-[#7a8490]">
              Sunday · 06 December 2026
            </p>
            <div className="mt-12 space-y-2 text-[11px] font-light tracking-[0.08em] text-[#8a94a0]">
              <p className="text-[#5c6774]">Dewdropz Wedding Cinemas</p>
              <p>
                <a
                  href="https://www.invyto.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5c6774] underline decoration-[#d8cfc0] underline-offset-4 transition hover:text-[#1c2430]"
                >
                  Powered by Invyto
                </a>
              </p>
            </div>
          </Reveal>
        </footer>
      </article>
    </main>
  );
}
