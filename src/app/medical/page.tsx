import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Medical & Biotech Motion | Luan Carvalho — Hover Studio",
  description:
    "Senior 2D/3D motion design for biotech, pharma, and medtech teams. Commercial animation craft paired with medical-science literacy.",
  alternates: { canonical: "/medical" },
};

const samples = [
  {
    client: "Density",
    title: "Product storytelling & 3D graphics",
    detail: "A commercial example of turning a technical product story into clear motion.",
    image: "/images/density.jpg",
    url: "https://vimeo.com/795467853",
  },
  {
    client: "Pringles",
    title: "2D/3D hybrid animation",
    detail: "A short example of 3D look development, pacing, and polished delivery.",
    image: "/images/pringles.jpg",
    url: "https://vimeo.com/687654288",
  },
];

export default function MedicalPage() {
  return (
    <main className="min-h-screen bg-[#242324] text-[#E7E7E3]">
      <div className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-12">
        <header className="flex items-center justify-between gap-6 border-b border-white/15 pb-6">
          <a href="/" className="font-display text-xl tracking-tight">Luan Carvalho <span className="text-[#A6A5A3]">/ Hover Studio</span></a>
          <a href="mailto:luan@luanmcarvalho.com?subject=Medical%20animation%20inquiry" className="text-sm underline underline-offset-4 hover:text-white">Discuss a project</a>
        </header>

        <section className="max-w-4xl py-20 sm:py-28">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#A6A5A3]">Medical / Biotech / MedTech</p>
          <h1 className="font-display text-5xl leading-[1.05] tracking-tight sm:text-7xl">Scientific ideas, built to move.</h1>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-[#D4D3CF] sm:text-xl">
            I&apos;m a senior 2D/3D motion designer and creative director with 7+ years in commercial production. I also study medicine, so I can work directly from clinical references, anatomy, and mechanism-of-action materials while collaborating with your scientific team.
          </p>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#A6A5A3]">
            Available for animation, look development, compositing, and senior freelance support. Your medical and regulatory experts retain final review of scientific content.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="mailto:luan@luanmcarvalho.com?subject=Medical%20animation%20inquiry" className="bg-[#E7E7E3] px-6 py-3 text-sm font-medium text-[#242324] hover:bg-white">Tell me about your project →</a>
            <a href="https://vimeo.com/1255321598" target="_blank" rel="noopener noreferrer" className="border border-white/30 px-6 py-3 text-sm hover:border-white">Watch the 40s reel ↗</a>
          </div>
        </section>

        <section className="border-t border-white/15 py-16">
          <div className="mb-9 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A6A5A3]">Selected craft samples</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">2D/3D work you can assess quickly.</h2>
            <p className="mt-4 text-[#A6A5A3]">These are commercial projects demonstrating the visual craft and production approach I bring to scientific briefs.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {samples.map((sample) => (
              <a key={sample.client} href={sample.url} target="_blank" rel="noopener noreferrer" className="group overflow-hidden border border-white/15 hover:border-white/50">
                <div className="relative aspect-video overflow-hidden">
                  <Image src={sample.image} alt={sample.client + " animation still"} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-[#A6A5A3]">{sample.client}</p>
                  <h3 className="mt-2 font-display text-2xl">{sample.title} ↗</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A6A5A3]">{sample.detail}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="grid gap-10 border-t border-white/15 py-16 md:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A6A5A3]">How I work</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">From reference to final motion.</h2>
          </div>
          <ol className="space-y-5 text-[#D4D3CF]">
            <li><span className="mr-4 text-[#A6A5A3]">01</span> Read the brief and clinical or MoA references.</li>
            <li><span className="mr-4 text-[#A6A5A3]">02</span> Align visual direction with your scientific reviewers.</li>
            <li><span className="mr-4 text-[#A6A5A3]">03</span> Produce 2D/3D animation, compositing, and delivery.</li>
          </ol>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-10 text-sm text-[#A6A5A3]">
          <span>Belém, Brazil · UTC-3 · Working worldwide</span>
          <a href="mailto:luan@luanmcarvalho.com" className="text-[#E7E7E3] underline underline-offset-4">luan@luanmcarvalho.com</a>
        </footer>
      </div>
    </main>
  );
}
