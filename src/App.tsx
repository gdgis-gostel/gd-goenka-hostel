import { useEffect, useState } from "react";
import { events, photos, videos, homeImages } from "./data";
import { Snowfall, Tree, SantaHat, Lights } from "./Christmas";


type Tab = "home" | "photos" | "videos" | "events";
const tabs: { key: Tab; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "photos", label: "Photos" },
  { key: "videos", label: "Videos" },
  { key: "events", label: "Events" },
];

function Heading({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  return (
    <div className="mb-10 border-b border-white/20 pb-8 fade-up">
      <p className="mb-3 text-xs uppercase tracking-[0.4em] text-white/50">{kicker}</p>
      <h2 className="font-display text-5xl uppercase sm:text-7xl">{title}</h2>
      <p className="mt-4 max-w-xl text-white/60">{sub}</p>
    </div>
  );
}

function Home({ go }: { go: (t: Tab) => void }) {
  const cards: { key: Tab; n: string; t: string; d: string; img: string }[] = [
    { key: "photos", n: "01", t: "Photos", d: `${photos.length} memories from hostel life`, img: homeImages.photosCard },
    { key: "videos", n: "02", t: "Videos", d: `${videos.length} clips worth replaying`, img: videos[1].poster },
    { key: "events", n: "03", t: "Events", d: `${events.length} nights, games & festivals`, img: photos[4].src },
  ];
  return (
    <div className="fade-up">
      <section className="relative overflow-hidden border-b border-white/20">
     <img
  src={homeImages.heroBackground}
  alt="GD Goenka International School"
  className="absolute inset-0 h-full w-full object-cover opacity-30"
/>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
        <div className="relative mx-auto max-w-7xl px-6 py-28 sm:py-40">
          <p className="mb-6 inline-block border border-white/40 px-3 py-1 text-xs uppercase tracking-[0.4em]">
            Est. Home away from home
          </p>
          <Lights />
          <h1 className="font-display text-6xl uppercase leading-[0.9] sm:text-8xl lg:text-9xl">
            <span className="relative inline-block">
              <SantaHat className="absolute -left-[0.2em] -top-[0.28em] w-[0.6em] -rotate-[18deg]" />
              G
            </span>
            DGOENKA
            <br />
            <span className="inline-flex items-end gap-[0.12em]">
              <span className="text-transparent [-webkit-text-stroke:2px_white]">HOSTEL</span>
              <Tree className="h-[0.95em] w-auto" />
              <Tree className="h-[0.65em] w-auto" />
              <span aria-hidden="true" className="text-[0.4em] leading-none">🎁</span>
            </span>
          </h1>
          <p className="mt-6 text-lg font-bold text-[#ffd54a]">🎄 Merry Christmas! 🔔</p>
          <p className="mt-8 max-w-lg text-lg text-white/70">
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <button onClick={() => go("photos")} className="bg-white px-8 py-3 text-sm font-bold uppercase tracking-widest text-black transition hover:bg-black hover:text-white hover:outline hover:outline-1 hover:outline-white">
              View Photos
            </button>
            <button onClick={() => go("events")} className="border border-white px-8 py-3 text-sm font-bold uppercase tracking-widest transition hover:bg-white hover:text-black">
              See Events
            </button>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-b border-white/20 bg-white py-3 text-black">
        <div className="marquee flex w-max whitespace-nowrap font-display text-xl uppercase">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="mx-6">GDGOENKA HOSTEL ✦ Live · Learn · Celebrate</span>
          ))}
        </div>
      </div>

      <section className="mx-auto grid max-w-7xl gap-px bg-white/20 px-0 sm:px-6 md:grid-cols-3 md:py-20">
        {cards.map((c) => (
          <button key={c.key} onClick={() => go(c.key)} className="group relative h-96 overflow-hidden bg-black text-left">
           <img src={c.img} alt={c.t} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110 group-hover:opacity-60" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <span className="text-sm text-white/50">{c.n}</span>
              <h3 className="font-display text-5xl uppercase">{c.t}</h3>
              <p className="mt-1 flex items-center justify-between text-white/70">
                {c.d}
                <span className="text-2xl transition group-hover:translate-x-2">→</span>
              </p>
            </div>
          </button>
        ))}
      </section>
    </div>
  );
}

function Photos() {
const tags = Array.from(new Set(photos.map((p) => p.tag)));
const [tag, setTag] = useState(tags[0] ?? "");
  const [open, setOpen] = useState<number | null>(null);
const list = photos.filter((p) => p.tag === tag);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (open !== null && e.key === "ArrowRight") setOpen((open + 1) % list.length);
      if (open !== null && e.key === "ArrowLeft") setOpen((open - 1 + list.length) % list.length);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, list.length]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <Heading kicker="Gallery" title="Photos" sub="Snapshots of rooms, friends and everyday moments at GDGOENKA HOSTEL." />
      <div className="mb-8 flex flex-wrap gap-2">
        {tags.map((t) => (
          <button key={t} onClick={() => setTag(t)} className={`border px-5 py-2 text-xs font-bold uppercase tracking-widest transition ${tag === t ? "border-white bg-white text-black" : "border-white/30 hover:border-white"}`}>
            {t}
          </button>
        ))}
      </div>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {list.map((p, i) => (
          <button key={p.id} onClick={() => setOpen(i)} className="group relative mb-4 block w-full overflow-hidden border border-white/10">
          <img
  src={p.src}
  alt={p.title}
  loading="lazy"
  className="w-full transition duration-500 group-hover:scale-105"
/>
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/90 via-transparent p-4 opacity-0 transition group-hover:opacity-100">
              <div className="text-left">
                <p className="text-xs uppercase tracking-widest text-white/60">{p.tag}</p>
                <p className="font-display text-2xl uppercase">{p.title}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {open !== null && list[open] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4" onClick={() => setOpen(null)}>
          <button className="absolute right-6 top-6 text-3xl" onClick={() => setOpen(null)} aria-label="Close">✕</button>
          <button className="absolute left-4 text-4xl p-4" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + list.length) % list.length); }} aria-label="Previous">‹</button>
          <button className="absolute right-4 text-4xl p-4" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % list.length); }} aria-label="Next">›</button>
          <figure onClick={(e) => e.stopPropagation()} className="max-h-full max-w-4xl">
           <img
  src={list[open].src}
  alt={list[open].title}
  className="max-h-[80vh] w-auto"
/>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-4 text-sm uppercase tracking-widest">
  <div>
    <p>{list[open].title}</p>
    <p className="mt-1 text-white/50">
      {open + 1} / {list.length}
    </p>
  </div>

  <a
    href={list[open].src}
    download
    onClick={(e) => e.stopPropagation()}
    className="border border-white px-5 py-3 text-xs font-bold transition hover:bg-white hover:text-black"
  >
    ↓ Download Photo
  </a>
</figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}

function Videos() {
  const [cur, setCur] = useState(0);
  const v = videos[cur];
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <Heading kicker="Watch" title="Videos" sub="Highlights and reels from celebrations around the hostel." />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
        <video
  key={v.id}
  src={v.src}
  poster={v.poster}
  controls
  autoPlay
  muted
  className="aspect-video w-full border border-white/20 bg-black"
/>

<div className="mt-4 flex flex-wrap gap-3">
  <a
    href={v.src}
    download={`${v.title}.mp4`}
    target="_blank"
    rel="noopener noreferrer"
    className="border border-white px-5 py-3 text-xs font-bold uppercase tracking-widest transition hover:bg-white hover:text-black"
  >
    ↓ Download Video
  </a>

  {v.poster && (
    <a
      href={v.poster}
      download={`${v.title}-thumbnail.jpg`}
      target="_blank"
      rel="noopener noreferrer"
      className="border border-white/40 px-5 py-3 text-xs font-bold uppercase tracking-widest transition hover:bg-white hover:text-black"
    >
      ↓ Download Thumbnail
    </a>
  )}
</div>
          <div className="mt-4 flex items-center justify-between border-b border-white/20 pb-4">
            <h3 className="font-display text-3xl uppercase">{v.title}</h3>
            <span className="border border-white/40 px-3 py-1 text-xs tracking-widest">{v.duration}</span>
          </div>
        </div>
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Up next</p>
          {videos.map((x, i) => (
            <button key={x.id} onClick={() => setCur(i)} className={`flex w-full gap-3 border p-2 text-left transition ${i === cur ? "border-white bg-white text-black" : "border-white/20 hover:border-white"}`}>
              <div className="relative w-32 shrink-0">
                <img src={x.poster} alt="" className="aspect-video w-full object-cover grayscale" />
                <span className="absolute inset-0 flex items-center justify-center text-xl text-white drop-shadow">▶</span>
              </div>
              <div className="flex flex-col justify-center">
                <p className="font-bold uppercase">{x.title}</p>
                <p className={`text-xs ${i === cur ? "text-black/60" : "text-white/50"}`}>{x.duration}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}


function Events() {
  const [f, setF] = useState<"all" | "upcoming" | "past">("all");

  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const get = (type: string) =>
    parts.find((p) => p.type === type)?.value ?? "";

  const today = `${get("year")}-${get("month")}-${get("day")}`;

  const list = [...events]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((e) => ({
      ...e,
      status: e.date >= today ? "upcoming" : "past",
    }))
    .filter((e) => f === "all" || e.status === f);

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <Heading
        kicker="Calendar"
        title="Events"
        sub="Everything happening at GDGOENKA HOSTEL — from festivals to farewells."
      />

      <div className="mb-8 flex flex-wrap gap-2">
        {(["all", "upcoming", "past"] as const).map((k) => (
          <button
            key={k}
            onClick={() => setF(k)}
            className={`border px-5 py-2 text-xs font-bold uppercase tracking-widest ${
              f === k
                ? "border-white bg-white text-black"
                : "border-white/30 hover:border-white"
            }`}
          >
            {k}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {list.map((e) => (
          <div
            key={`${e.title}-${e.date}`}
            className="border border-white/20 p-7 transition hover:border-white"
          >
            <p className="text-xs uppercase tracking-widest text-white/50">
              {new Date(e.date + "T00:00:00").toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </p>

            <h3 className="mt-4 font-display text-3xl uppercase">
              {e.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-white/60">
              {e.desc}
            </p>

            {e.place && (
              <p className="mt-3 text-xs text-white/50">
                Location: {e.place}
              </p>
            )}

            <span className="mt-5 inline-block border border-white/30 px-3 py-1 text-xs uppercase tracking-widest">
              {e.status}
            </span>
          </div>
        ))}
      </div>

      {list.length === 0 && (
        <p className="py-12 text-center text-white/50">
          No events found.
        </p>
      )}
    </div>
  );
}
function EventCountdown() {
  const targetDate = new Date("2026-12-31T16:00:00+05:30").getTime();

  const [timeLeft, setTimeLeft] = useState(targetDate - Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(targetDate - Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (timeLeft <= 0) {
    return (
      <div className="text-center">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-yellow-400">
          The Event Has Started
        </p>
      </div>
    );
  }

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  const units = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <section className="mx-auto max-w-5xl px-6 py-16 text-center">
      <span className="inline-block border border-yellow-400/50 px-4 py-2 text-xs font-bold uppercase tracking-[0.3em] text-yellow-400">
        Coming Soon
      </span>

      <h2 className="mt-6 font-display text-4xl font-bold uppercase tracking-widest md:text-6xl">
        Off the Clock
      </h2>

      <p className="mt-3 text-sm uppercase tracking-[0.25em] text-white/50">
        31 December 2026 · 4:00 PM
      </p>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="border border-white/20 bg-white/5 px-4 py-7"
          >
            <p className="font-display text-4xl font-bold text-yellow-400 md:text-5xl">
              {String(unit.value).padStart(2, "0")}
            </p>
            <p className="mt-3 text-xs uppercase tracking-widest text-white/50">
              {unit.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
function App() {
  const [tab, setTab] = useState<Tab>("home");


  const go = (t: Tab) => {
    setTab(t);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };


  return (
    <div className="min-h-screen bg-black text-white">
      <Snowfall />


      <header className="border-b border-white/20">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <button
            onClick={() => go("home")}
            className="font-display text-2xl uppercase tracking-widest"
          >
            GDGOENKA HOSTEL
          </button>


          <div className="flex flex-wrap gap-5">
            {tabs.map((item) => (
              <button
                key={item.key}
                onClick={() => go(item.key)}
                className={`text-xs font-bold uppercase tracking-widest transition ${
                  tab === item.key
                    ? "text-white"
                    : "text-white/50 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      </header>


      <main key={tab}>
{tab === "home" && (
  <>
    <Home go={go} />
    <EventCountdown />
  </>
)}
        {tab === "photos" && <Photos />}
        {tab === "videos" && <Videos />}
        {tab === "events" && <Events />}
      </main>


      <footer className="border-t border-white/20 py-10 text-center">
        <p className="text-xs uppercase tracking-widest text-white/50">
          Website created by
        </p>
        <p className="mt-2 font-display text-xl uppercase tracking-widest">
         Goenkan hostel students
        </p>
        <p className="mt-4 text-xs text-white/40">
          © {new Date().getFullYear()} GDGOENKA HOSTEL · All rights reserved
        </p>
      </footer>
    </div>
  );
}


export default App;
