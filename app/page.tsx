const featuredItems = [
  {
    "name": "Core Offering",
    "tag": "Featured",
    "description": "A concise presentation of the main value proposition."
  },
  {
    "name": "Customer Experience",
    "tag": "Trusted",
    "description": "Highlights what users can expect from the business."
  },
  {
    "name": "Next Step",
    "tag": "Action",
    "description": "Guides visitors toward contacting or purchasing."
  }
]

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <section className="relative isolate px-6 pb-20 pt-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.14),transparent_30%),radial-gradient(circle_at_bottom_right,var(--primary),transparent_32%)] opacity-70" />
        <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/60">Built from your WhatsApp prompt</p>
            <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.02] sm:text-7xl">A modern website for a fitness trainer</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">This generated site turns your prompt into a clean landing page with a strong hero, featured offerings, and contact details.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#signature" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-white/90">See the highlights</a>
              <a href="#contact" className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/90 transition hover:border-white/50">Contact us</a>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur-md sm:col-span-2">
              <p className="text-sm uppercase tracking-[0.24em] text-white/55">Hero (Headline: 'Unlock Your Full Potential', Subheadline, CTA: 'Start Your Journey', Background video/image of training)</p>
              <p className="mt-4 text-3xl font-semibold">Ready to launch</p>
              <p className="mt-3 max-w-md text-sm leading-7 text-white/65">a fitness trainer is presented with a confident digital presence shaped directly from the original prompt.</p>
            </div>
            {featuredItems.slice(0, 2).map((item) => (
              <article key={item.name} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.22em] text-white/45">{item.tag}</p>
                <h3 className="mt-3 text-2xl font-semibold">{item.name}</h3>
                <p className="mt-3 text-sm leading-7 text-white/70">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="signature" className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-5 lg:grid-cols-3">
          {featuredItems.map((item) => (
            <article key={item.name} className="rounded-[2rem] bg-white p-7 text-slate-900 shadow-2xl shadow-black/20">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[color:var(--primary)]">{item.tag}</p>
              <h3 className="mt-4 text-2xl font-semibold">{item.name}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-white/50">About Snippet (Short intro to Rahul, his philosophy)</p>
            <h2 className="mt-3 text-3xl font-semibold">A clearer presence online</h2>
            <p className="mt-4 max-w-2xl text-sm leading-8 text-white/72">a fitness trainer is presented with a confident digital presence shaped directly from the original prompt.</p>
          </div>
          <div id="contact" className="rounded-[1.5rem] bg-white p-6 text-slate-900">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--primary)]">Program Highlights (3-4 key program cards with brief description and 'Learn More' CTA)</p>
            <div className="mt-5 grid gap-3 text-sm text-slate-600">
              <p>Use this section for location, hours, contact, or booking details.</p>
              <p>Hours available on request</p>
              <p>Email: hello@a-fitness-trainer.com</p>
              <p>Phone: +1 (555) 123-4567</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
