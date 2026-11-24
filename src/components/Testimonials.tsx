import { useState } from "react";

const videoTestimonials = [
  {
    name: "Anna Woodley",
    role: "Entice Digital Marketing",
    videoUrl:
      "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447c12f95ed6eaf8d2b.mp4",
    poster:
      "https://vibe.filesafe.space/1795475546740319208/assets/51bbe119-fead-4eae-95c8-24486d07d9ed.png",
  },
  {
    name: "Anna Woodley",
    role: "Entice Digital Marketing",
    videoUrl:
      "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447e3855359b172cb08.mp4",
    poster:
      "https://vibe.filesafe.space/1795475546740319208/assets/51bbe119-fead-4eae-95c8-24486d07d9ed.png",
  },
  {
    name: "Marnie Ndour",
    role: "SpaDigitals",
    videoUrl:
      "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447789b902a06ab2882.mp4",
    poster:
      "https://vibe.filesafe.space/1795475546740319208/assets/7d26a2f9-66d0-497c-9757-5300854f500e.png",
  },
  {
    name: "Marnie Ndour",
    role: "SpaDigitals",
    videoUrl:
      "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447c12f95f200af8d2a.mp4",
    poster:
      "https://vibe.filesafe.space/1795475546740319208/assets/7d26a2f9-66d0-497c-9757-5300854f500e.png",
  },
  {
    name: "Marnie Ndour",
    role: "SpaDigitals",
    videoUrl:
      "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/668784478f5b1285d7fb6840.mp4",
    poster:
      "https://vibe.filesafe.space/1795475546740319208/assets/7d26a2f9-66d0-497c-9757-5300854f500e.png",
  },
  {
    name: "Reisha Terene",
    role: "Client",
    videoUrl:
      "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447c12f954816af8d2d.mp4",
    poster:
      "https://vibe.filesafe.space/1795475546740319208/assets/daca56cc-b44e-4b99-aa54-835ed338edbe.png",
  },
  {
    name: "Santosh",
    role: "Client",
    videoUrl:
      "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447a3b05e73b2a129ef.mp4",
    poster:
      "https://vibe.filesafe.space/1795475546740319208/assets/4d08efcb-22f3-40a7-88ed-b679802cb125.png",
  },
  {
    name: "Milo",
    role: "Mi Co. Design & Drafting",
    videoUrl:
      "https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/69f2a590d6968461205293ca.mp4",
    poster:
      "https://files.leadconnectorhq.com/file/6a0644c062d9983719ffef2e/milo-from-mi-co-testimonial-thumbnail-image.png",
  },
];

const imageTestimonialUrl =
  "https://vibe.filesafe.space/1795475546740319208/assets/391b55b7-e729-46a6-9221-52c5e626d6f3.png";

const textTestimonials = [
  {
    q: "They immediately stepped in and delivered a key marketing document within an extremely tight timeframe — a very high professional standard, aligned perfectly with my branding.",
    n: "Ann-Maree",
    r: "SelectWise Property Group",
  },
  {
    q: "Very informative and knowledgeable. The team made the whole process simple and clear from day one.",
    n: "Lainie",
    r: "Client",
  },
  {
    q: "Thanks to the team's willingness to listen without judgement and simple, grounded strategies, I'm in a completely different place today.",
    n: "Reisha Terene",
    r: "Client",
  },
  {
    q: "Beautiful little taste of the quality heartfelt work. Even in a short time I was helped gain clarity and perspective and felt so heard. Very grateful for such an experience.",
    n: "Cheyne Kilburn",
    r: "★ 5 Stars",
  },
];

export function Testimonials() {
  const [activeVideo, setActiveVideo] = useState<{
    url: string;
    name: string;
    role: string;
  } | null>(null);

  return (
    <section className="bg-card py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-center text-3xl font-extrabold md:text-4xl">
          Real clients. Real results.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted-foreground">
          Don't take our word for it — hear directly from the businesses we've helped grow with
          Growth Monster.
        </p>

        {/* Video testimonials */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videoTestimonials.map((v, i) => (
            <button
              key={`${v.name}-${i}`}
              onClick={() => setActiveVideo({ url: v.videoUrl, name: v.name, role: v.role })}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background text-left shadow-sm transition-transform hover:scale-[1.02]"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-ink">
                <img
                  src={v.poster}
                  alt={`${v.name} — ${v.role} video testimonial`}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-ink/30 transition-colors group-hover:bg-ink/20">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover:scale-110">
                    <svg className="ml-0.5 h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </div>
              </div>
              <div className="p-4">
                <div className="font-bold text-foreground">{v.name}</div>
                <div className="text-sm text-muted-foreground">{v.role}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Image testimonial */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-background p-4 shadow-sm">
          <img
            src={imageTestimonialUrl}
            alt="Anna Woodley — Entice Digital Marketing testimonial"
            loading="lazy"
            className="mx-auto w-full max-w-2xl rounded-lg object-contain"
          />
        </div>

        {/* Text testimonials */}
        <h3 className="mt-16 text-center text-2xl font-extrabold md:text-3xl">What clients say</h3>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {textTestimonials.map((t) => (
            <figure
              key={t.n}
              className="flex flex-col rounded-2xl border border-border bg-background p-6 shadow-sm"
            >
              <div className="text-primary" aria-hidden>
                ★★★★★
              </div>
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                "{t.q}"
              </blockquote>
              <figcaption className="mt-4">
                <div className="font-bold text-foreground">{t.n}</div>
                <div className="text-sm text-muted-foreground">{t.r}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Video lightbox */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
        >
          <div className="relative w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-lg text-white transition-colors hover:bg-white/40"
              aria-label="Close video"
            >
              ✕
            </button>
            <video
              src={activeVideo.url}
              controls
              autoPlay
              playsInline
              className="w-full rounded-2xl bg-black shadow-2xl"
            />
            <div className="mt-4 text-center text-white">
              <span className="font-bold">{activeVideo.name}</span>
              <span className="text-white/70"> — {activeVideo.role}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
