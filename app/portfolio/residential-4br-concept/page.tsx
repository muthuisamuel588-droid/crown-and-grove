import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CTABand from "@/components/CTABand";
import Residential3D from "@/components/Residential3D";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "4-Bedroom Residential Concept | Architecture",
  description:
    "A conceptual four-bedroom bungalow: dimensioned floor plan, interactive 3D massing study and the practical design decisions behind the layout.",
  alternates: { canonical: "/portfolio/residential-4br-concept" },
};

const notes = [
  {
    title: "Clear room zones",
    text: "Sleeping rooms sit apart from the living and dining area, with a short corridor linking the private and shared spaces.",
  },
  {
    title: "Grouped wet areas",
    text: "Two bathrooms and the kitchen share a service wall, keeping plumbing runs shorter and the layout easier to cost.",
  },
  {
    title: "Light and airflow",
    text: "Habitable rooms are placed on outer walls so each can take natural light and ventilation, with a deep front verandah for shade.",
  },
  {
    title: "Concept before paperwork",
    text: "This is a discussion and costing aid. Final structural and architectural drawings by registered professionals are required for approval.",
  },
];

export default function ResidentialConceptPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 py-20 sm:py-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Link href="/portfolio" className="text-sm font-medium text-accent-400 hover:underline">
            ← Back to all work
          </Link>
          <p className="section-label mt-10">Architecture · Concept study</p>
          <h1 className="enter mt-4 max-w-4xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl" style={{ animationDelay: "120ms" }}>
            A practical four-bedroom home, <span className="text-gradient-animated">planned from the inside out.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
            <span className="font-semibold text-white">Where Strategy Meets Creation</span> — translated into a clear conversation between rooms, light, plumbing and cost before any construction paperwork begins.
          </p>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-accent-400">
            Design. Build. Grow.
          </p>
          <p className="mt-6 text-xs text-slate-500">
            Private residential concept · details withheld · conceptual only, not for construction or approval
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">
              Discuss a similar project <span aria-hidden>→</span>
            </Link>
            <a href="#floor-plan" className="btn-outline">
              View the floor plan
            </a>
          </div>
        </div>
      </section>

      <section id="floor-plan" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          label="Dimensioned plan"
          title="The layout, room by room"
          description="A single-storey concept built around a compact footprint: four bedrooms, open living and dining, a kitchen with store, and grouped wet areas."
        />
        <div className="mt-9 rounded-2xl border border-white/10 bg-[#F7F4EC] p-3 shadow-2xl shadow-black/20 sm:p-5">
          <Image
            src="/work/residential-4br-floor-plan.svg"
            alt="Conceptual four-bedroom bungalow floor plan showing room labels, dimensions, doors, windows and a front verandah"
            width={1400}
            height={980}
            unoptimized
            className="h-auto w-full rounded-xl"
            sizes="100vw"
          />
        </div>
        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          Conceptual floor plan. Dimensions are in metres and the scale is indicative. Not for construction or approval.
        </p>
      </section>

      <section className="border-y border-white/10 bg-ink-900/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            label="Interactive model"
            title="See the massing before the paperwork"
            description="Drag the concept model to understand the shell, roof, verandah and site placement. This is a study model, not a set of construction drawings."
          />
          <div className="mt-9">
            <Residential3D />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          label="Design notes"
          title="Simple decisions, made early"
          description="The useful part of a concept stage is catching the expensive mistakes while they are still lines on a page."
        />
        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {notes.map((note, i) => (
            <div key={note.title} className="card-surface rounded-2xl p-6">
              <span className="text-xs font-bold tracking-wider text-accent-400">0{i + 1}</span>
              <h3 className="mt-4 text-base font-bold text-white">{note.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{note.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-slate-500">
          This concept was prepared as an early-stage design aid. It does not replace surveys, structural engineering, county approval or drawings signed by registered professionals.
        </p>
      </section>

      <CTABand title="Need a concept you can actually discuss?" />
    </>
  );
}
