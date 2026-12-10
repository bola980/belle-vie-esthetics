import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import TreatmentMenu from "@/components/TreatmentMenu";
import FocusBand from "@/components/FocusBand";
import ClientNotes from "@/components/ClientNotes";
import VisitFooter from "@/components/VisitFooter";

export default function Home() {
  return (
    <div className="min-h-svh bg-travertine text-ink">
      <Header />
      <main>
        <Hero />
        <Manifesto />
        <TreatmentMenu />
        <FocusBand />
        <ClientNotes />
      </main>
      <VisitFooter />
    </div>
  );
}
