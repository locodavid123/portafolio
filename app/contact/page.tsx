import type { Metadata } from "next";
import { profile } from "@/app/data";
import ContactForm from "./ContactForm";
import ContactSidebar from "./ContactSidebar";

export const metadata: Metadata = {
  title: `Contacto | ${profile.name}`,
  description:
    "Ponte en contacto para colaboraciones, desarrollo web, APIs o consultoría técnica.",
};

export default function ContactPage() {
  return (
    <main className="container mx-auto px-4 py-12 sm:px-6 sm:py-16">
      <section className="bento-card mb-10 rounded-3xl p-7 sm:p-10">
        <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
          Contacto
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
          Ponte en Contacto
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          ¿Tienes una pregunta, una propuesta o un proyecto en mente? Cuéntame
          los detalles y te responderé lo antes posible.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="bento-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <ContactForm />
        </div>

        <div className="lg:col-span-5">
          <ContactSidebar />
        </div>
      </div>
    </main>
  );
}
