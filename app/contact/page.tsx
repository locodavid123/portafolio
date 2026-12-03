import type { Metadata } from "next";
import { profile } from "@/app/data";
import { ScaleIn, SlideUp } from "@/app/components/MotionPrimitives";
import ContactForm from "./ContactForm";
import ContactSidebar from "./ContactSidebar";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Ponte en contacto con ${profile.name} para colaboraciones, desarrollo web, APIs o consultoría técnica.`,
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ servicio?: string }>;
}) {
  const { servicio } = await searchParams;
  const cleanService = typeof servicio === "string" ? servicio.trim().slice(0, 120) : "";
  const initialSubject = cleanService ? `Consulta sobre: ${cleanService}` : "";

  return (
    <main className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <ScaleIn immediate duration={0.55}>
        <section className="bento-card mb-12 p-9 sm:p-12">
          <span className="font-mono text-[11px] font-medium tracking-widest text-cyan-400/90 uppercase">
            Contacto
          </span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Ponte en Contacto
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            ¿Tienes una pregunta, una propuesta o un proyecto en mente? Cuéntame
            los detalles y te responderé lo antes posible.
          </p>
        </section>
      </ScaleIn>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <SlideUp immediate delay={0.08} duration={0.55} className="lg:col-span-7">
          <div className="bento-card p-8 sm:p-10">
            <ContactForm initialSubject={initialSubject} />
          </div>
        </SlideUp>

        <SlideUp immediate delay={0.14} duration={0.55} className="lg:col-span-5">
          <ContactSidebar />
        </SlideUp>
      </div>
    </main>
  );
}
